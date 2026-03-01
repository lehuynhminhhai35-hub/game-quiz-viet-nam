/**
 * Final round: Download last 8 missing images with broader search queries
 */
const https = require('https');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function httpsGet(url) {
    return new Promise((resolve, reject) => {
        const parsed = new URL(url);
        const opts = {
            hostname: parsed.hostname,
            path: parsed.pathname + parsed.search,
            headers: { 'User-Agent': 'VietnamQuizBot/1.0 (educational quiz; mailto:student@school.edu)' },
            timeout: 30000
        };
        const req = https.get(opts, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return httpsGet(res.headers.location).then(resolve).catch(reject);
            }
            if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
            res.on('error', reject);
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    });
}

async function searchCommonsImage(query) {
    const apiUrl = 'https://commons.wikimedia.org/w/api.php?action=query' +
        '&generator=search&gsrnamespace=6&gsrsearch=' + encodeURIComponent(query) +
        '&gsrlimit=3&prop=imageinfo&iiprop=url|mime&iiurlwidth=800&format=json';
    const data = await httpsGet(apiUrl);
    const json = JSON.parse(data.toString('utf8'));
    if (json.query && json.query.pages) {
        const pages = Object.values(json.query.pages);
        // Pick first page that has a JPEG/PNG image
        for (const page of pages) {
            if (page.imageinfo && page.imageinfo.length > 0) {
                const info = page.imageinfo[0];
                if (info.mime && (info.mime.includes('jpeg') || info.mime.includes('png'))) {
                    return info.thumburl || info.url;
                }
            }
        }
        // Fallback: any image
        if (pages.length > 0 && pages[0].imageinfo && pages[0].imageinfo.length > 0) {
            return pages[0].imageinfo[0].thumburl || pages[0].imageinfo[0].url;
        }
    }
    return null;
}

const MISSING = [
    { file: 'son-la-5', q: 'Moc Chau plateau Vietnam' },
    { file: 'phu-tho-5', q: 'Xoan singing Vietnam UNESCO heritage' },
    { file: 'dak-lak-5', q: 'Vietnam coffee bean arabica robusta' },
    { file: 'quang-ngai-4', q: 'Ly Son island Vietnam' },
    { file: 'gia-lai-4', q: 'Pleiku lake Vietnam' },
    { file: 'dong-thap-5', q: 'Oc Eo culture Vietnam archaeology' },
    { file: 'vinh-long-5', q: 'Mekong Delta island Vietnam fruit' },
    { file: 'ca-mau-4', q: 'Ca Mau Vietnam southernmost' },
];

async function main() {
    const existing = new Set();
    for (const f of fs.readdirSync(OUT_DIR)) {
        existing.add(f.replace(/\.(jpg|jpeg|png|webp)$/i, ''));
    }

    const toDownload = MISSING.filter(m => !existing.has(m.file));
    if (toDownload.length === 0) {
        console.log('All images already exist!');
        return;
    }

    console.log('Final round: Downloading ' + toDownload.length + ' images...\n');

    let success = 0, failed = 0;
    const failedList = [];

    for (let i = 0; i < toDownload.length; i++) {
        const item = toDownload[i];
        process.stdout.write('[' + (i + 1) + '/' + toDownload.length + '] ' + item.file + '... ');

        try {
            const imgUrl = await searchCommonsImage(item.q);
            if (!imgUrl) {
                console.log('NO RESULTS');
                failed++;
                failedList.push(item.file);
                await sleep(4000);
                continue;
            }

            const imgData = await httpsGet(imgUrl);
            let ext = '.jpg';
            if (imgUrl.toLowerCase().includes('.png')) ext = '.png';

            const filePath = path.join(OUT_DIR, item.file + ext);
            fs.writeFileSync(filePath, imgData);
            console.log('OK (' + Math.round(imgData.length / 1024) + ' KB)');
            success++;
        } catch (err) {
            console.log('FAILED: ' + err.message);
            failed++;
            failedList.push(item.file);
        }

        await sleep(5000);
    }

    console.log('\n=== Done: ' + success + ' downloaded, ' + failed + ' failed ===');
    if (failedList.length > 0) {
        console.log('Still failed:', failedList.join(', '));
    }
}

main().catch(err => {
    console.error('Fatal:', err);
    process.exit(1);
});
