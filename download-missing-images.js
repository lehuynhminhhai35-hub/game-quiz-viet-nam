/**
 * Download missing images (Q4 & Q5) from Wikipedia/Wikimedia Commons
 * Usage: node tools/download-missing-images.js
 */
const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function download(url, retries = 3) {
    return new Promise((resolve, reject) => {
        const proto = url.startsWith('https') ? https : http;
        const req = proto.get(url, {
            headers: { 'User-Agent': 'VietnamQuizGame/1.0 (Educational project)' },
            timeout: 30000
        }, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return download(res.headers.location, retries).then(resolve).catch(reject);
            }
            if (res.statusCode === 429 && retries > 0) {
                const wait = parseInt(res.headers['retry-after'] || '3') * 1000;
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
    if (json.originalimage && json.originalimage.source) {
        url = json.originalimage.source;
        if (url.endsWith('.svg')) {
            url = json.thumbnail ? json.thumbnail.source : null;
        }
    } else if (json.thumbnail && json.thumbnail.source) {
        url = json.thumbnail.source;
    }
    if (url && url.includes('/thumb/')) {
        url = url.replace(/\/\d+px-/, '/800px-');
    }
    return url;
}

// 68 missing images — Q4 & Q5 for all 34 provinces
const IMAGE_MAP = [
    // ===== NORTH (15 provinces) =====
    { file: 'ha-noi-4', article: 'Old_Quarter_(Hanoi)' },
    { file: 'ha-noi-5', article: 'Dong_Da_District' },
    { file: 'lao-cai-4', article: 'Mu_Cang_Chai' },
    { file: 'lao-cai-5', article: 'Hmong_people' },
    { file: 'quang-ninh-4', article: 'Ha_Long_Bay' },
    { file: 'quang-ninh-5', article: 'Yen_Tu' },
    { file: 'dien-bien-4', article: 'Battle_of_Dien_Bien_Phu' },
    { file: 'dien-bien-5', article: 'Bauhinia_variegata' },
    { file: 'tuyen-quang-4', article: 'Tuyen_Quang' },
    { file: 'tuyen-quang-5', article: 'Tan_Trao' },
    { file: 'cao-bang-4', article: 'Ban_Gioc%E2%80%93Detian_Falls' },
    { file: 'cao-bang-5', article: 'P%C3%A1c_B%C3%B3' },
    { file: 'lang-son-4', article: 'Lang_Son' },
    { file: 'lang-son-5', article: 'Lang_Son' },
    { file: 'lai-chau-4', article: 'O_Quy_Ho_Pass' },
    { file: 'lai-chau-5', article: 'Lai_Chau_Province' },
    { file: 'son-la-4', article: 'M%E1%BB%99c_Ch%C3%A2u' },
    { file: 'son-la-5', article: 'M%E1%BB%99c_Ch%C3%A2u' },
    { file: 'thai-nguyen-4', article: 'Thai_Nguyen' },
    { file: 'thai-nguyen-5', article: 'Nui_Coc_Lake' },
    { file: 'phu-tho-4', article: 'Hung_Kings%27_Temple' },
    { file: 'phu-tho-5', article: 'H%C3%A1t_x%C3%B2an' },
    { file: 'bac-ninh-4', article: 'Quan_h%E1%BB%8D' },
    { file: 'bac-ninh-5', article: 'B%C3%BAt_Th%C3%A1p_pagoda' },
    { file: 'hung-yen-4', article: 'Longan' },
    { file: 'hung-yen-5', article: 'Hung_Yen' },
    { file: 'hai-phong-4', article: 'Hai_Phong' },
    { file: 'hai-phong-5', article: 'C%C3%A1t_B%C3%A0' },
    { file: 'ninh-binh-4', article: 'Trang_An' },
    { file: 'ninh-binh-5', article: 'Hoa_L%C6%B0' },

    // ===== CENTRAL (11 provinces) =====
    { file: 'hue-4', article: 'Imperial_City,_Hu%E1%BA%BF' },
    { file: 'hue-5', article: 'B%C3%BAn_b%C3%B2_Hu%E1%BA%BF' },
    { file: 'da-nang-4', article: 'Golden_Bridge_(Vietnam)' },
    { file: 'da-nang-5', article: 'Marble_Mountains_(Vietnam)' },
    { file: 'khanh-hoa-4', article: 'Nha_Trang' },
    { file: 'khanh-hoa-5', article: 'Po_Nagar' },
    { file: 'dak-lak-4', article: 'Space_of_Gong_Culture' },
    { file: 'dak-lak-5', article: 'Buon_Ma_Thuot' },
    { file: 'quang-tri-4', article: 'Battle_of_Quang_Tri_(1972)' },
    { file: 'quang-tri-5', article: 'Hi%E1%BB%81n_L%C6%B0%C6%A1ng_Bridge' },
    { file: 'thanh-hoa-4', article: 'Citadel_of_the_H%E1%BB%93_dynasty' },
    { file: 'thanh-hoa-5', article: 'Thanh_H%C3%B3a' },
    { file: 'nghe-an-4', article: 'Ho_Chi_Minh' },
    { file: 'nghe-an-5', article: 'P%C3%B9_M%C3%A1t_National_Park' },
    { file: 'ha-tinh-4', article: 'Nguy%E1%BB%85n_Du' },
    { file: 'ha-tinh-5', article: 'Ha_Tinh_Province' },
    { file: 'quang-ngai-4', article: 'L%C3%BD_S%C6%A1n_Island' },
    { file: 'quang-ngai-5', article: 'Hoang_Sa' },
    { file: 'gia-lai-4', article: 'Pleiku' },
    { file: 'gia-lai-5', article: 'Gia_Lai_Province' },
    { file: 'lam-dong-4', article: 'Da_Lat' },
    { file: 'lam-dong-5', article: 'Da_Lat' },

    // ===== SOUTH (8 provinces) =====
    { file: 'tp-hcm-4', article: 'Independence_Palace' },
    { file: 'tp-hcm-5', article: 'Ben_Thanh_Market' },
    { file: 'can-tho-4', article: 'C%C3%A1i_R%C4%83ng_floating_market' },
    { file: 'can-tho-5', article: 'Can_Tho' },
    { file: 'an-giang-4', article: 'Ba_Chua_Xu' },
    { file: 'an-giang-5', article: 'Tr%C3%A0_S%C6%B0_Bird_Sanctuary' },
    { file: 'dong-thap-4', article: 'Nelumbo_nucifera' },
    { file: 'dong-thap-5', article: '%C3%93c_Eo' },
    { file: 'dong-nai-4', article: 'Bien_Hoa' },
    { file: 'dong-nai-5', article: 'Cat_Tien_National_Park' },
    { file: 'tay-ninh-4', article: 'Cao_Dai_Holy_See' },
    { file: 'tay-ninh-5', article: 'B%C3%A0_%C4%90en_mountain' },
    { file: 'vinh-long-4', article: 'Vinh_Long' },
    { file: 'vinh-long-5', article: 'Vinh_Long_Province' },
    { file: 'ca-mau-4', article: 'C%C3%A0_Mau' },
    { file: 'ca-mau-5', article: 'U_Minh_mangrove_forest' },
];

async function main() {
    const existing = new Set();
    for (const f of fs.readdirSync(OUT_DIR)) {
        existing.add(f.replace(/\.(jpg|jpeg|png|webp)$/i, ''));
    }

    const toDownload = IMAGE_MAP.filter(item => !existing.has(item.file));

    if (toDownload.length === 0) {
        console.log('All 68 images already exist!');
        return;
    }

    console.log(`Downloading ${toDownload.length} images (${IMAGE_MAP.length - toDownload.length} already exist)...\n`);

    let success = 0, failed = 0;
    const failedList = [];

    for (let i = 0; i < toDownload.length; i++) {
        const item = toDownload[i];
        process.stdout.write(`[${i + 1}/${toDownload.length}] ${item.file}... `);

        try {
            const imgUrl = await getWikiImageUrl(item.article);
            if (!imgUrl) {
                console.log('NO IMAGE FOUND');
                failed++;
                failedList.push(item.file);
                await sleep(500);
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

        await sleep(1200);
    }

    console.log(`\n=== Done: ${success} downloaded, ${failed} failed ===`);
    if (failedList.length > 0) {
        console.log('Failed:', failedList.join(', '));
    }
}

main().catch(err => {
    console.error('Fatal:', err);
    process.exit(1);
});
