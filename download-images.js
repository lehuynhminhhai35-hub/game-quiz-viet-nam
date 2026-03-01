/**
 * download-images.js
 * Downloads real images from Wikipedia/Wikimedia Commons for each quiz question.
 * Images are freely licensed (CC/public domain) — suitable for educational use.
 *
 * Usage: node tools/download-images.js
 */
const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

// Map: filename → Wikipedia article title
const IMAGE_MAP = [
    // ── NORTH: Hà Nội ──
    { file: 'ha-noi-1', article: 'Hoan_Kiem_Lake' },
    { file: 'ha-noi-2', article: 'Pho' },
    { file: 'ha-noi-3', article: 'Temple_of_Literature,_Hanoi' },
    // ── Lào Cai ──
    { file: 'lao-cai-1', article: 'Fansipan' },
    { file: 'lao-cai-2', article: 'Sa_Pa' },
    { file: 'lao-cai-3', article: 'Mu_Cang_Chai' },
    // ── Quảng Ninh ──
    { file: 'quang-ninh-1', article: 'Ha_Long_Bay' },
    { file: 'quang-ninh-2', article: 'Ha_Long_Bay' },
    { file: 'quang-ninh-3', article: 'Quang_Ninh_province' },
    // ── Điện Biên ──
    { file: 'dien-bien-1', article: 'Battle_of_Dien_Bien_Phu' },
    { file: 'dien-bien-2', article: 'Vo_Nguyen_Giap' },
    { file: 'dien-bien-3', article: 'Dien_Bien_Phu' },
    // ── Tuyên Quang ──
    { file: 'tuyen-quang-1', article: 'Tuyen_Quang_province' },
    { file: 'tuyen-quang-2', article: 'Dong_Van_Karst_Plateau_Geopark' },
    { file: 'tuyen-quang-3', article: 'Tuyen_Quang' },
    // ── CENTRAL: Huế ──
    { file: 'hue-1', article: 'Imperial_City,_Hue' },
    { file: 'hue-2', article: 'Bun_bo_Hue' },
    { file: 'hue-3', article: 'Hue' },
    // ── Đà Nẵng ──
    { file: 'da-nang-1', article: 'Dragon_Bridge_(Da_Nang)' },
    { file: 'da-nang-2', article: 'Hoi_An' },
    { file: 'da-nang-3', article: 'Mi_Quang' },
    // ── Khánh Hòa ──
    { file: 'khanh-hoa-1', article: 'Nha_Trang' },
    { file: 'khanh-hoa-2', article: 'Po_Nagar' },
    { file: 'khanh-hoa-3', article: 'Khanh_Hoa_province' },
    // ── Đắk Lắk ──
    { file: 'dak-lak-1', article: 'Buon_Ma_Thuot' },
    { file: 'dak-lak-2', article: 'Dak_Lak_province' },
    { file: 'dak-lak-3', article: 'Gong_culture_in_the_Central_Highlands_of_Vietnam' },
    // ── Quảng Trị ──
    { file: 'quang-tri-1', article: 'Hien_Luong_Bridge' },
    { file: 'quang-tri-2', article: 'Son_Doong_cave' },
    { file: 'quang-tri-3', article: 'Quang_Tri' },
    // ── SOUTH: TP.HCM ──
    { file: 'tp-hcm-1', article: 'Ho_Chi_Minh_City' },
    { file: 'tp-hcm-2', article: 'Hu_tieu' },
    { file: 'tp-hcm-3', article: 'Ben_Thanh_Market' },
    // ── Cần Thơ ──
    { file: 'can-tho-1', article: 'Can_Tho' },
    { file: 'can-tho-2', article: 'Can_Tho' },
    { file: 'can-tho-3', article: 'Banh_xeo' },
    // ── An Giang ──
    { file: 'an-giang-1', article: 'Ba_Chua_Xu' },
    { file: 'an-giang-2', article: 'Phu_Quoc' },
    { file: 'an-giang-3', article: 'An_Giang_province' },
    // ── Đồng Tháp ──
    { file: 'dong-thap-1', article: 'Tram_Chim_National_Park' },
    { file: 'dong-thap-2', article: 'Sa_Dec' },
    { file: 'dong-thap-3', article: 'Dong_Thap_province' },
    // ── Đồng Nai ──
    { file: 'dong-nai-1', article: 'Cat_Tien_National_Park' },
    { file: 'dong-nai-2', article: 'Dong_Nai_River' },
    { file: 'dong-nai-3', article: 'Dong_Nai_province' },
];

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ─── Download helper with retry ───
function download(url, retries = 3) {
    return new Promise((resolve, reject) => {
        const proto = url.startsWith('https') ? https : http;
        const req = proto.get(url, {
            headers: { 'User-Agent': 'VietnamQuizGame/1.0 (Educational project; contact: student@school.edu)' },
            timeout: 30000
        }, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return download(res.headers.location, retries).then(resolve).catch(reject);
            }
            if (res.statusCode === 429 && retries > 0) {
                // Rate limited — wait and retry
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

// ─── Get image URL from Wikipedia REST API ───
async function getWikiImageUrl(article) {
    const apiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article)}`;
    const data = await download(apiUrl);
    const json = JSON.parse(data.toString('utf8'));

    // Prefer originalimage for quality, but use thumbnail if original is SVG
    let url = null;
    if (json.originalimage && json.originalimage.source) {
        url = json.originalimage.source;
        // If it's SVG, fall back to thumbnail (which is rasterized)
        if (url.endsWith('.svg')) {
            url = json.thumbnail ? json.thumbnail.source : null;
        }
    } else if (json.thumbnail && json.thumbnail.source) {
        url = json.thumbnail.source;
    }

    // Resize thumbnail to 800px width if it's a Wikimedia thumb URL
    if (url && url.includes('/thumb/')) {
        url = url.replace(/\/\d+px-/, '/800px-');
    }

    return url;
}

// ─── Main ───
async function main() {
    // Check which files already exist
    const existing = new Set();
    for (const f of fs.readdirSync(OUT_DIR)) {
        const base = f.replace(/\.(jpg|jpeg|png|webp)$/i, '');
        existing.add(base);
    }

    // Filter to only download missing images
    const toDownload = IMAGE_MAP.filter(item => !existing.has(item.file));

    if (toDownload.length === 0) {
        console.log('All images already downloaded!');
        return;
    }

    console.log(`Downloading ${toDownload.length} images (${IMAGE_MAP.length - toDownload.length} already exist)...\n`);

    const results = {};
    let success = 0, failed = 0;

    for (let i = 0; i < toDownload.length; i++) {
        const item = toDownload[i];
        process.stdout.write(`[${i + 1}/${toDownload.length}] ${item.file}... `);

        try {
            const imgUrl = await getWikiImageUrl(item.article);
            if (!imgUrl) {
                console.log('NO IMAGE');
                failed++;
                await sleep(500);
                continue;
            }

            const imgData = await download(imgUrl);

            // Determine extension from content or URL
            let ext = '.jpg';
            if (imgUrl.toLowerCase().includes('.png')) ext = '.png';

            const outFile = path.join(OUT_DIR, item.file + ext);
            fs.writeFileSync(outFile, imgData);
            console.log(`OK (${(imgData.length / 1024).toFixed(0)} KB)`);
            results[item.file] = `images/${item.file}${ext}`;
            success++;
        } catch (err) {
            console.log(`FAILED: ${err.message}`);
            failed++;
        }

        // 1.5s delay between requests to avoid rate limiting
        await sleep(1500);
    }

    // Also record existing files
    for (const item of IMAGE_MAP) {
        if (existing.has(item.file) && !results[item.file]) {
            // Find the actual file
            for (const ext of ['.jpg', '.png', '.jpeg']) {
                if (fs.existsSync(path.join(OUT_DIR, item.file + ext))) {
                    results[item.file] = `images/${item.file}${ext}`;
                    break;
                }
            }
        }
    }

    console.log(`\n=== Done: ${success} new, ${failed} failed, ${IMAGE_MAP.length - toDownload.length} existing ===`);

    const resultsFile = path.join(OUT_DIR, '_image-map.json');
    fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
    console.log(`Image map: ${resultsFile}`);
}

main().catch(err => {
    console.error('Fatal:', err);
    process.exit(1);
});
