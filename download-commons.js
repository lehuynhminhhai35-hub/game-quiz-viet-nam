/**
 * Download remaining missing images from Wikimedia Commons Search API
 * Uses a different endpoint than Wikipedia REST API to avoid rate limits
 * Usage: node tools/download-commons.js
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
        '&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json';
    const data = await httpsGet(apiUrl);
    const json = JSON.parse(data.toString('utf8'));
    if (json.query && json.query.pages) {
        const pages = Object.values(json.query.pages);
        if (pages.length > 0 && pages[0].imageinfo && pages[0].imageinfo.length > 0) {
            // Prefer thumburl (resized), fallback to url
            return pages[0].imageinfo[0].thumburl || pages[0].imageinfo[0].url;
        }
    }
    return null;
}

// 48 still-missing images
const MISSING = [
    { file: 'ha-noi-4', q: 'Hanoi Old Quarter 36 streets' },
    { file: 'ha-noi-5', q: 'Dong Da Hanoi festival' },
    { file: 'lao-cai-4', q: 'Mu Cang Chai terraced rice fields' },
    { file: 'lao-cai-5', q: 'Hmong people Sapa Vietnam' },
    { file: 'quang-ninh-5', q: 'Yen Tu mountain pagoda Vietnam' },
    { file: 'tuyen-quang-5', q: 'Tan Trao Tuyen Quang revolution' },
    { file: 'cao-bang-4', q: 'Ban Gioc waterfall Cao Bang' },
    { file: 'cao-bang-5', q: 'Pac Bo cave Cao Bang' },
    { file: 'lang-son-4', q: 'Lang Son cuisine roast pig' },
    { file: 'lang-son-5', q: 'Huu Nghi border gate Lang Son' },
    { file: 'lai-chau-4', q: 'O Quy Ho pass Lai Chau' },
    { file: 'son-la-4', q: 'Moc Chau tea hills Son La' },
    { file: 'son-la-5', q: 'Moc Chau plum blossom spring' },
    { file: 'thai-nguyen-5', q: 'Nui Coc lake Thai Nguyen' },
    { file: 'phu-tho-4', q: 'Hung King temple festival' },
    { file: 'phu-tho-5', q: 'Hat Xoan Phu Tho singing' },
    { file: 'bac-ninh-4', q: 'Quan Ho Bac Ninh folk song' },
    { file: 'bac-ninh-5', q: 'But Thap pagoda Bac Ninh' },
    { file: 'hung-yen-5', q: 'Pho Hien Hung Yen ancient' },
    { file: 'hai-phong-5', q: 'Cat Ba island Hai Phong' },
    { file: 'ninh-binh-4', q: 'Trang An Ninh Binh boat' },
    { file: 'ninh-binh-5', q: 'Hoa Lu ancient capital Ninh Binh' },
    { file: 'hue-4', q: 'Imperial City Hue Vietnam citadel' },
    { file: 'hue-5', q: 'Bun Bo Hue noodle soup' },
    { file: 'khanh-hoa-5', q: 'Ponagar Cham tower Nha Trang' },
    { file: 'dak-lak-4', q: 'gong festival Central Highlands Vietnam' },
    { file: 'dak-lak-5', q: 'coffee plantation Buon Ma Thuot' },
    { file: 'quang-tri-4', q: 'Quang Tri citadel battle 1972' },
    { file: 'quang-tri-5', q: 'Hien Luong bridge Ben Hai DMZ' },
    { file: 'thanh-hoa-4', q: 'Ho dynasty citadel Thanh Hoa stone wall' },
    { file: 'thanh-hoa-5', q: 'Lam Kinh Thanh Hoa Le dynasty' },
    { file: 'nghe-an-5', q: 'Pu Mat national park Nghe An' },
    { file: 'ha-tinh-4', q: 'Nguyen Du poet Vietnam' },
    { file: 'ha-tinh-5', q: 'Vung Ang Ha Tinh port' },
    { file: 'quang-ngai-4', q: 'Ly Son island garlic Quang Ngai' },
    { file: 'quang-ngai-5', q: 'Hoang Sa Vietnam Paracel soldiers' },
    { file: 'gia-lai-4', q: 'Bien Ho lake T Nung Pleiku Gia Lai' },
    { file: 'lam-dong-5', q: 'Da Lat city flowers garden' },
    { file: 'tp-hcm-4', q: 'Independence Palace Reunification Saigon' },
    { file: 'can-tho-4', q: 'Cai Rang floating market Can Tho' },
    { file: 'an-giang-5', q: 'Tra Su forest An Giang bird' },
    { file: 'dong-thap-5', q: 'Oc Eo Funan archaeological Dong Thap' },
    { file: 'tay-ninh-4', q: 'Cao Dai Holy See temple Tay Ninh' },
    { file: 'tay-ninh-5', q: 'Ba Den mountain Tay Ninh' },
    { file: 'vinh-long-4', q: 'brick kiln Vinh Long Mekong Delta' },
    { file: 'vinh-long-5', q: 'An Binh island Vinh Long orchard' },
    { file: 'ca-mau-4', q: 'Ca Mau cape GPS 0001' },
    { file: 'ca-mau-5', q: 'U Minh forest Ca Mau mangrove' },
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

    console.log('Downloading ' + toDownload.length + ' images from Wikimedia Commons...\n');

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
                await sleep(3000);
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

        // 4 second delay between requests to avoid rate limiting
        await sleep(4000);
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
