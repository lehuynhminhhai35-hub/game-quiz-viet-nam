/**
 * Round 2: Download remaining missing images with alternative Wikipedia articles
 * and longer timeouts
 */
const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function download(url, retries = 2) {
    return new Promise((resolve, reject) => {
        const proto = url.startsWith('https') ? https : http;
        const req = proto.get(url, {
            headers: { 'User-Agent': 'VietnamQuizGame/1.0 (Educational project)' },
            timeout: 60000
        }, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return download(res.headers.location, retries).then(resolve).catch(reject);
            }
            if ((res.statusCode === 429 || res.statusCode === 403) && retries > 0) {
                const wait = 5000;
                return sleep(wait).then(() => download(url, retries - 1)).then(resolve).catch(reject);
            }
            if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
            res.on('error', reject);
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    });
}

async function getWikiImageUrl(article) {
    const apiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article)}`;
    const data = await download(apiUrl);
    const json = JSON.parse(data.toString('utf8'));
    let url = null;
    if (json.thumbnail && json.thumbnail.source) {
        url = json.thumbnail.source;
        // Use 800px version for quality
        if (url.includes('/thumb/')) {
            url = url.replace(/\/\d+px-/, '/800px-');
        }
    }
    return url;
}

// Alternative articles for the 48 that failed
const IMAGE_MAP = [
    { file: 'ha-noi-4', article: 'Hanoi' },
    { file: 'ha-noi-5', article: 'L%C3%AA_L%E1%BB%A3i' },
    { file: 'lao-cai-4', article: 'Mu_Cang_Chai' },
    { file: 'lao-cai-5', article: 'Sa_Pa' },
    { file: 'quang-ninh-5', article: 'Yen_Tu' },
    { file: 'tuyen-quang-5', article: 'Tuyen_Quang_Province' },
    { file: 'cao-bang-4', article: 'Ban_Gioc_Falls' },
    { file: 'cao-bang-5', article: 'Cao_Bang_Province' },
    { file: 'lang-son-4', article: 'Lang_Son_Province' },
    { file: 'lang-son-5', article: 'Dong_Dang' },
    { file: 'lai-chau-4', article: 'Fansipan' },
    { file: 'son-la-4', article: 'Son_La_Province' },
    { file: 'son-la-5', article: 'Son_La' },
    { file: 'thai-nguyen-5', article: 'Thai_Nguyen_Province' },
    { file: 'phu-tho-4', article: 'H%C3%B9ng_Kings' },
    { file: 'phu-tho-5', article: 'Phu_Tho_Province' },
    { file: 'bac-ninh-4', article: 'Bac_Ninh_Province' },
    { file: 'bac-ninh-5', article: 'Bac_Ninh' },
    { file: 'hung-yen-5', article: 'Hung_Yen_Province' },
    { file: 'hai-phong-5', article: 'Cat_Ba_Island' },
    { file: 'ninh-binh-4', article: 'Trang_An_Scenic_Landscape_Complex' },
    { file: 'ninh-binh-5', article: 'Ninh_Binh_Province' },
    { file: 'hue-4', article: 'Hu%E1%BA%BF' },
    { file: 'hue-5', article: 'Hu%E1%BA%BF_cuisine' },
    { file: 'khanh-hoa-5', article: 'Khanh_Hoa_Province' },
    { file: 'dak-lak-4', article: 'Dak_Lak_Province' },
    { file: 'dak-lak-5', article: 'Coffee_production_in_Vietnam' },
    { file: 'quang-tri-4', article: 'Quang_Tri_Province' },
    { file: 'quang-tri-5', article: 'Vietnamese_Demilitarized_Zone' },
    { file: 'thanh-hoa-4', article: 'Thanh_Hoa_Province' },
    { file: 'thanh-hoa-5', article: 'Lam_Kinh' },
    { file: 'nghe-an-5', article: 'Nghe_An_Province' },
    { file: 'ha-tinh-4', article: 'Ha_Tinh_Province' },
    { file: 'ha-tinh-5', article: 'Ha_Tinh' },
    { file: 'quang-ngai-4', article: 'Quang_Ngai_Province' },
    { file: 'quang-ngai-5', article: 'Quang_Ngai' },
    { file: 'gia-lai-4', article: 'Gia_Lai_Province' },
    { file: 'lam-dong-5', article: 'Lam_Dong_Province' },
    { file: 'tp-hcm-4', article: 'Reunification_Palace' },
    { file: 'can-tho-4', article: 'Can_Tho' },
    { file: 'an-giang-5', article: 'An_Giang_Province' },
    { file: 'dong-thap-5', article: 'Dong_Thap_Province' },
    { file: 'tay-ninh-4', article: 'Caodaism' },
    { file: 'tay-ninh-5', article: 'Tay_Ninh_Province' },
    { file: 'vinh-long-4', article: 'Vinh_Long_Province' },
    { file: 'vinh-long-5', article: 'Mekong_Delta' },
    { file: 'ca-mau-4', article: 'Ca_Mau_Province' },
    { file: 'ca-mau-5', article: 'Mangrove' },
];

async function main() {
    const existing = new Set();
    for (const f of fs.readdirSync(OUT_DIR)) {
        existing.add(f.replace(/\.(jpg|jpeg|png|webp)$/i, ''));
    }

    const toDownload = IMAGE_MAP.filter(item => !existing.has(item.file));

    if (toDownload.length === 0) {
        console.log('All images already exist!');
        return;
    }

    console.log(`Round 2: Downloading ${toDownload.length} remaining images...\n`);

    let success = 0, failed = 0;
    const failedList = [];

    for (let i = 0; i < toDownload.length; i++) {
        const item = toDownload[i];
        process.stdout.write(`[${i + 1}/${toDownload.length}] ${item.file} (${item.article})... `);

        try {
            const imgUrl = await getWikiImageUrl(item.article);
            if (!imgUrl) {
                console.log('NO IMAGE');
                failed++;
                failedList.push(item.file);
                await sleep(2000);
                continue;
            }

            const imgData = await download(imgUrl);
            let ext = '.jpg';
            if (imgUrl.toLowerCase().includes('.png')) ext = '.png';

            const outFile = path.join(OUT_DIR, item.file + ext);
            fs.writeFileSync(outFile, imgData);
            console.log(`OK (${(imgData.length / 1024).toFixed(0)} KB)`);
            success++;
        } catch (err) {
            console.log(`FAILED: ${err.message}`);
            failed++;
            failedList.push(item.file);
        }

        // Longer delay between requests
        await sleep(2500);
    }

    console.log(`\n=== Round 2 Done: ${success} downloaded, ${failed} failed ===`);
    if (failedList.length > 0) {
        console.log('Still failed:', failedList.join(', '));
    }
}

main().catch(err => {
    console.error('Fatal:', err);
    process.exit(1);
});
