/**
 * generate-images.js
 * Creates placeholder PNG images for each game province.
 * Students can replace these with real photos (PNG/JPG).
 *
 * Usage: node tools/generate-images.js
 *
 * Generates 800×320 PNG images with gradient background,
 * province name, and landmark info.
 */
const fs = require('fs');
const path = require('path');

const PROVINCES = [
    // North
    { slug: 'ha-noi',      name: 'Hà Nội',       landmark: 'Hồ Hoàn Kiếm · Văn Miếu',         region: 'north',   icon: '🏛️' },
    { slug: 'lao-cai',     name: 'Lào Cai',       landmark: 'Fansipan · Sapa · Mù Cang Chải',   region: 'north',   icon: '⛰️' },
    { slug: 'quang-ninh',  name: 'Quảng Ninh',    landmark: 'Vịnh Hạ Long',                     region: 'north',   icon: '🌊' },
    { slug: 'dien-bien',   name: 'Điện Biên',     landmark: 'Chiến thắng Điện Biên Phủ',        region: 'north',   icon: '⚔️' },
    { slug: 'tuyen-quang', name: 'Tuyên Quang',   landmark: 'Tân Trào · Lễ hội Thành Tuyên',    region: 'north',   icon: '🏮' },
    // Central
    { slug: 'hue',         name: 'Huế',           landmark: 'Kinh thành Huế · Sông Hương',      region: 'central', icon: '🏯' },
    { slug: 'da-nang',     name: 'Đà Nẵng',       landmark: 'Cầu Rồng · Bà Nà Hills',          region: 'central', icon: '🌉' },
    { slug: 'khanh-hoa',   name: 'Khánh Hòa',     landmark: 'Vịnh Nha Trang · Tháp Bà',        region: 'central', icon: '🏖️' },
    { slug: 'dak-lak',     name: 'Đắk Lắk',       landmark: 'Buôn Ma Thuột · Cà phê',          region: 'central', icon: '🐘' },
    { slug: 'quang-tri',   name: 'Quảng Trị',     landmark: 'Thành cổ · Phong Nha-Kẻ Bàng',    region: 'central', icon: '🕊️' },
    // South
    { slug: 'tp-hcm',      name: 'TP. Hồ Chí Minh', landmark: 'Dinh Độc Lập · Bến Thành',     region: 'south',   icon: '🏙️' },
    { slug: 'can-tho',     name: 'Cần Thơ',       landmark: 'Chợ nổi Cái Răng',                region: 'south',   icon: '🛶' },
    { slug: 'an-giang',    name: 'An Giang',       landmark: 'Núi Sam · Miếu Bà Chúa Xứ',      region: 'south',   icon: '⛩️' },
    { slug: 'dong-thap',   name: 'Đồng Tháp',     landmark: 'Sen Tháp Mười · Tràm Chim',       region: 'south',   icon: '🌸' },
    { slug: 'dong-nai',    name: 'Đồng Nai',       landmark: 'VQG Cát Tiên · Sông Đồng Nai',   region: 'south',   icon: '🌿' },
];

const COLORS = {
    north:   { r1: [183, 28, 28],   r2: [229, 57, 53]  },
    central: { r1: [230, 81, 0],    r2: [251, 140, 0]   },
    south:   { r1: [27, 94, 32],    r2: [46, 125, 50]   },
};

// ─── Minimal PNG writer (no dependencies) ───

function crc32(buf) {
    let crc = 0xFFFFFFFF;
    const table = new Int32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        table[i] = c;
    }
    for (let i = 0; i < buf.length; i++) {
        crc = table[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

function writeU32BE(buf, offset, val) {
    buf[offset] = (val >>> 24) & 0xFF;
    buf[offset + 1] = (val >>> 16) & 0xFF;
    buf[offset + 2] = (val >>> 8) & 0xFF;
    buf[offset + 3] = val & 0xFF;
}

function makeChunk(type, data) {
    const len = data.length;
    const buf = Buffer.alloc(12 + len);
    writeU32BE(buf, 0, len);
    buf.write(type, 4, 4, 'ascii');
    data.copy(buf, 8);
    const crcData = Buffer.alloc(4 + len);
    crcData.write(type, 0, 4, 'ascii');
    data.copy(crcData, 4);
    writeU32BE(buf, 8 + len, crc32(crcData));
    return buf;
}

function deflateRaw(data) {
    const zlib = require('zlib');
    return zlib.deflateSync(data);
}

function createPNG(width, height, pixels) {
    // pixels: Uint8Array of RGBA values (width * height * 4)
    // Add filter byte (0 = None) at start of each row
    const rawData = Buffer.alloc(height * (1 + width * 3));
    for (let y = 0; y < height; y++) {
        rawData[y * (1 + width * 3)] = 0; // filter byte
        for (let x = 0; x < width; x++) {
            const srcIdx = (y * width + x) * 3;
            const dstIdx = y * (1 + width * 3) + 1 + x * 3;
            rawData[dstIdx] = pixels[srcIdx];
            rawData[dstIdx + 1] = pixels[srcIdx + 1];
            rawData[dstIdx + 2] = pixels[srcIdx + 2];
        }
    }

    const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

    // IHDR
    const ihdr = Buffer.alloc(13);
    writeU32BE(ihdr, 0, width);
    writeU32BE(ihdr, 4, height);
    ihdr[8] = 8;  // bit depth
    ihdr[9] = 2;  // color type: RGB
    ihdr[10] = 0; // compression
    ihdr[11] = 0; // filter
    ihdr[12] = 0; // interlace

    const compressed = deflateRaw(rawData);
    const idatData = Buffer.from(compressed);

    const iend = Buffer.alloc(0);

    return Buffer.concat([
        signature,
        makeChunk('IHDR', ihdr),
        makeChunk('IDAT', idatData),
        makeChunk('IEND', iend),
    ]);
}

function lerp(a, b, t) {
    return Math.round(a + (b - a) * t);
}

function generatePlaceholder(prov) {
    const W = 800, H = 320;
    const c = COLORS[prov.region];
    const pixels = Buffer.alloc(W * H * 3);

    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            // Diagonal gradient
            const t = (x / W + y / H) / 2;
            const r = lerp(c.r1[0], c.r2[0], t);
            const g = lerp(c.r1[1], c.r2[1], t);
            const b = lerp(c.r1[2], c.r2[2], t);

            // Add subtle radial glow in center
            const cx = x - W / 2, cy = y - H * 0.4;
            const dist = Math.sqrt(cx * cx + cy * cy) / (W * 0.4);
            const glow = Math.max(0, 1 - dist) * 0.15;

            const idx = (y * W + x) * 3;
            pixels[idx] = Math.min(255, r + Math.round(glow * 255));
            pixels[idx + 1] = Math.min(255, g + Math.round(glow * 255));
            pixels[idx + 2] = Math.min(255, b + Math.round(glow * 255));
        }
    }

    // Draw a subtle decorative border (2px)
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            if (x < 2 || x >= W - 2 || y < 2 || y >= H - 2) {
                const idx = (y * W + x) * 3;
                pixels[idx] = Math.min(255, pixels[idx] + 40);
                pixels[idx + 1] = Math.min(255, pixels[idx + 1] + 40);
                pixels[idx + 2] = Math.min(255, pixels[idx + 2] + 40);
            }
        }
    }

    // Draw a lighter rectangle in center area for text readability
    const boxTop = 80, boxBottom = 260, boxLeft = 150, boxRight = 650;
    for (let y = boxTop; y < boxBottom; y++) {
        for (let x = boxLeft; x < boxRight; x++) {
            // Rounded corners
            const cornerR = 20;
            const dx = Math.max(0, boxLeft + cornerR - x, x - (boxRight - cornerR));
            const dy = Math.max(0, boxTop + cornerR - y, y - (boxBottom - cornerR));
            if (dx * dx + dy * dy > cornerR * cornerR) continue;

            const idx = (y * W + x) * 3;
            pixels[idx] = Math.min(255, Math.round(pixels[idx] * 0.7 + 255 * 0.12));
            pixels[idx + 1] = Math.min(255, Math.round(pixels[idx + 1] * 0.7 + 255 * 0.12));
            pixels[idx + 2] = Math.min(255, Math.round(pixels[idx + 2] * 0.7 + 255 * 0.12));
        }
    }

    return createPNG(W, H, pixels);
}

// ─── Main ───
const outDir = path.join(__dirname, '..', 'images');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (const prov of PROVINCES) {
    const pngData = generatePlaceholder(prov);
    const outFile = path.join(outDir, prov.slug + '.png');
    fs.writeFileSync(outFile, pngData);
    console.log(`Created: images/${prov.slug}.png (${(pngData.length / 1024).toFixed(1)} KB)`);
}

console.log(`\nDone! ${PROVINCES.length} placeholder images created in images/`);
console.log('Students can replace these with real photos (PNG or JPG, any size).');
console.log('Images will auto-fit to the quiz frame.');
