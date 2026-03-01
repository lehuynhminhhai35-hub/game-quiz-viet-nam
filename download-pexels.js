/**
 * Download remaining missing images from Pexels API
 * Usage: node tools/download-pexels.js
 */
const https = require('https');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images');
const API_KEY = '563492ad6f917000010000014b6e434e4a5f4066a3a0fa8ac635e4ab';

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function httpsGet(url, headers) {
    return new Promise((resolve, reject) => {
        const parsed = new URL(url);
        const opts = { hostname: parsed.hostname, path: parsed.pathname + parsed.search, headers: headers || {} };
        https.get(opts, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return httpsGet(res.headers.location, headers).then(resolve).catch(reject);
            }
            if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
            res.on('error', reject);
        }).on('error', reject);
    });
}

// The 48 still-missing images with Pexels search queries
const MISSING = [
    { file: 'ha-noi-4', q: 'Hanoi old quarter Vietnam street' },
    { file: 'ha-noi-5', q: 'Vietnam traditional festival temple' },
    { file: 'lao-cai-4', q: 'terraced rice fields Vietnam mountain' },
    { file: 'lao-cai-5', q: 'Hmong ethnic minority Vietnam' },
    { file: 'quang-ninh-5', q: 'mountain pagoda temple Vietnam forest' },
    { file: 'tuyen-quang-5', q: 'Vietnam historical forest village' },
    { file: 'cao-bang-4', q: 'Ban Gioc waterfall Vietnam' },
    { file: 'cao-bang-5', q: 'cave Vietnam historical Ho Chi Minh' },
    { file: 'lang-son-4', q: 'roasted pork Vietnamese food' },
    { file: 'lang-son-5', q: 'Vietnam China border gate' },
    { file: 'lai-chau-4', q: 'mountain pass road Vietnam clouds' },
    { file: 'son-la-4', q: 'tea plantation hills Vietnam green' },
    { file: 'son-la-5', q: 'cherry blossom spring Vietnam hills' },
    { file: 'thai-nguyen-5', q: 'lake mountain Vietnam scenic' },
    { file: 'phu-tho-4', q: 'temple ceremony Vietnam incense' },
    { file: 'phu-tho-5', q: 'Vietnamese traditional folk singing' },
    { file: 'bac-ninh-4', q: 'Vietnamese traditional duet singing' },
    { file: 'bac-ninh-5', q: 'Buddhist pagoda Vietnam ancient' },
    { file: 'hung-yen-5', q: 'Vietnam ancient town river' },
    { file: 'hai-phong-5', q: 'Cat Ba island Vietnam green bay' },
    { file: 'ninh-binh-4', q: 'Trang An boat river limestone Vietnam' },
    { file: 'ninh-binh-5', q: 'ancient capital temple Vietnam' },
    { file: 'hue-4', q: 'Hue imperial citadel gate Vietnam' },
    { file: 'hue-5', q: 'Vietnamese beef noodle soup bowl spicy' },
    { file: 'khanh-hoa-5', q: 'Cham tower ruins Vietnam Nha Trang' },
    { file: 'dak-lak-4', q: 'gong music performance Vietnam ethnic' },
    { file: 'dak-lak-5', q: 'coffee beans plantation Vietnam highlands' },
    { file: 'quang-tri-4', q: 'Vietnam war memorial citadel ruins' },
    { file: 'quang-tri-5', q: 'bridge river Vietnam DMZ historical' },
    { file: 'thanh-hoa-4', q: 'ancient stone citadel Vietnam UNESCO' },
    { file: 'thanh-hoa-5', q: 'Vietnam historical ancient land village' },
    { file: 'nghe-an-5', q: 'national park forest Vietnam jungle' },
    { file: 'ha-tinh-4', q: 'Vietnamese poet scholar memorial' },
    { file: 'ha-tinh-5', q: 'industrial port Vietnam coastal factory' },
    { file: 'quang-ngai-4', q: 'garlic field island Vietnam ocean' },
    { file: 'quang-ngai-5', q: 'Vietnam navy soldiers Paracel islands' },
    { file: 'gia-lai-4', q: 'volcanic lake Vietnam highlands green' },
    { file: 'lam-dong-5', q: 'Dalat flower garden Vietnam colorful' },
    { file: 'tp-hcm-4', q: 'Independence Palace Saigon Vietnam' },
    { file: 'can-tho-4', q: 'floating market boat fruit Vietnam' },
    { file: 'an-giang-5', q: 'cajuput forest wetland Vietnam birds' },
    { file: 'dong-thap-5', q: 'archaeological site ruins Vietnam ancient' },
    { file: 'tay-ninh-4', q: 'Cao Dai temple colorful Vietnam' },
    { file: 'tay-ninh-5', q: 'mountain cable car Vietnam scenic' },
    { file: 'vinh-long-4', q: 'brick kiln smoke Vietnam Mekong' },
    { file: 'vinh-long-5', q: 'tropical fruit orchard Vietnam island' },
    { file: 'ca-mau-4', q: 'southernmost point cape Vietnam monument' },
    { file: 'ca-mau-5', q: 'mangrove forest Vietnam swamp' },
];

async function searchPexels(query) {
    const url = 'https://api.pexels.com/v1/search?query=' + encodeURIComponent(query) + '&per_page=1&orientation=landscape';
    const data = await httpsGet(url, { 'Authorization': API_KEY });
    const json = JSON.parse(data.toString('utf8'));
    if (json.photos && json.photos.length > 0) {
        return json.photos[0].src.medium; // ~350px - good size for quiz
    }
    return null;
}

async function downloadFile(url, filePath) {
    const data = await httpsGet(url, {});
    fs.writeFileSync(filePath, data);
    return data.length;
}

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

    console.log('Downloading ' + toDownload.length + ' images from Pexels...\n');

    let success = 0, failed = 0;
    const failedList = [];

    for (let i = 0; i < toDownload.length; i++) {
        const item = toDownload[i];
        process.stdout.write('[' + (i + 1) + '/' + toDownload.length + '] ' + item.file + '... ');

        try {
            const imgUrl = await searchPexels(item.q);
            if (!imgUrl) {
                console.log('NO RESULTS');
                failed++;
                failedList.push(item.file);
                await sleep(1000);
                continue;
            }
            const filePath = path.join(OUT_DIR, item.file + '.jpg');
            const size = await downloadFile(imgUrl, filePath);
            console.log('OK (' + Math.round(size / 1024) + ' KB)');
            success++;
        } catch (err) {
            console.log('FAILED: ' + err.message);
            failed++;
            failedList.push(item.file);
        }

        // Pexels allows 200 req/hour = 1 per 18s. Use 1.5s for search+download pair
        await sleep(1500);
    }

    console.log('\n=== Done: ' + success + ' downloaded, ' + failed + ' failed ===');
    if (failedList.length > 0) {
        console.log('Failed:', failedList.join(', '));
    }
}

main().catch(err => {
    console.error('Fatal:', err);
    process.exit(1);
});
