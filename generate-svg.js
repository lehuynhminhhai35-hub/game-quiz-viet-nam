/**
 * generate-svg.js
 * Downloads GADM level-1 GeoJSON for Vietnam (63 old provinces),
 * merges them into the new 34 provinces (2025 reform),
 * simplifies with Douglas-Peucker, projects to SVG,
 * and outputs <path> elements for index.html.
 *
 * Usage:  node tools/generate-svg.js
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// ─── Merge mapping: new province → [old GADM NAME_1 values] ───
// GADM uses Vietnamese diacritics without spaces
const MERGE_MAP = {
  // NORTH (15)
  'ha-noi':      { nameVi: 'Hà Nội',       region: 'north', old: ['HàNội'] },
  'cao-bang':    { nameVi: 'Cao Bằng',      region: 'north', old: ['CaoBằng'] },
  'lang-son':    { nameVi: 'Lạng Sơn',      region: 'north', old: ['LạngSơn'] },
  'quang-ninh':  { nameVi: 'Quảng Ninh',    region: 'north', old: ['QuảngNinh'] },
  'lai-chau':    { nameVi: 'Lai Châu',      region: 'north', old: ['LaiChâu'] },
  'dien-bien':   { nameVi: 'Điện Biên',     region: 'north', old: ['ĐiệnBiên'] },
  'son-la':      { nameVi: 'Sơn La',        region: 'north', old: ['SơnLa'] },
  'tuyen-quang': { nameVi: 'Tuyên Quang',   region: 'north', old: ['TuyênQuang', 'HàGiang'] },
  'lao-cai':     { nameVi: 'Lào Cai',       region: 'north', old: ['LàoCai', 'YênBái'] },
  'thai-nguyen': { nameVi: 'Thái Nguyên',   region: 'north', old: ['TháiNguyên', 'BắcKạn'] },
  'phu-tho':     { nameVi: 'Phú Thọ',       region: 'north', old: ['PhúThọ', 'VĩnhPhúc', 'HoàBình'] },
  'bac-ninh':    { nameVi: 'Bắc Ninh',      region: 'north', old: ['BắcNinh', 'BắcGiang'] },
  'hung-yen':    { nameVi: 'Hưng Yên',      region: 'north', old: ['HưngYên', 'TháiBình'] },
  'hai-phong':   { nameVi: 'Hải Phòng',     region: 'north', old: ['HảiPhòng', 'HảiDương'] },
  'ninh-binh':   { nameVi: 'Ninh Bình',     region: 'north', old: ['NinhBình', 'NamĐịnh', 'HàNam'] },

  // CENTRAL (11)
  'thanh-hoa':   { nameVi: 'Thanh Hóa',     region: 'central', old: ['ThanhHóa'] },
  'nghe-an':     { nameVi: 'Nghệ An',       region: 'central', old: ['NghệAn'] },
  'ha-tinh':     { nameVi: 'Hà Tĩnh',       region: 'central', old: ['HàTĩnh'] },
  'hue':         { nameVi: 'Huế',            region: 'central', old: ['ThừaThiênHuế'] },
  'quang-tri':   { nameVi: 'Quảng Trị',     region: 'central', old: ['QuảngBình', 'QuảngTrị'] },
  'da-nang':     { nameVi: 'Đà Nẵng',       region: 'central', old: ['ĐàNẵng', 'QuảngNam'] },
  'quang-ngai':  { nameVi: 'Quảng Ngãi',    region: 'central', old: ['QuảngNgãi', 'KonTum'] },
  'gia-lai':     { nameVi: 'Gia Lai',        region: 'central', old: ['GiaLai', 'BìnhĐịnh'] },
  'dak-lak':     { nameVi: 'Đắk Lắk',       region: 'central', old: ['ĐắkLắk', 'PhúYên'] },
  'khanh-hoa':   { nameVi: 'Khánh Hòa',     region: 'central', old: ['KhánhHòa', 'NinhThuận'] },
  'lam-dong':    { nameVi: 'Lâm Đồng',      region: 'central', old: ['LâmĐồng', 'ĐắkNông', 'BìnhThuận'] },

  // SOUTH (8)
  'tp-hcm':      { nameVi: 'TP. Hồ Chí Minh', region: 'south', old: ['HồChíMinh', 'BìnhDương', 'BàRịa-VũngTàu'] },
  'dong-nai':    { nameVi: 'Đồng Nai',      region: 'south', old: ['ĐồngNai', 'BìnhPhước'] },
  'tay-ninh':    { nameVi: 'Tây Ninh',       region: 'south', old: ['TâyNinh', 'LongAn'] },
  'can-tho':     { nameVi: 'Cần Thơ',        region: 'south', old: ['CầnThơ', 'SócTrăng', 'HậuGiang'] },
  'vinh-long':   { nameVi: 'Vĩnh Long',      region: 'south', old: ['BếnTre', 'VĩnhLong', 'TràVinh'] },
  'dong-thap':   { nameVi: 'Đồng Tháp',     region: 'south', old: ['ĐồngTháp', 'TiềnGiang'] },
  'ca-mau':      { nameVi: 'Cà Mau',         region: 'south', old: ['CàMau', 'BạcLiêu'] },
  'an-giang':    { nameVi: 'An Giang',        region: 'south', old: ['AnGiang', 'KiênGiang'] },
};

// Game province indices (which of the 34 have quiz data)
const GAME_PROVINCES = {
  'ha-noi': { region: 'north', idx: 0 },
  'lao-cai': { region: 'north', idx: 1 },
  'quang-ninh': { region: 'north', idx: 2 },
  'dien-bien': { region: 'north', idx: 3 },
  'tuyen-quang': { region: 'north', idx: 4 },
  'hue': { region: 'central', idx: 0 },
  'da-nang': { region: 'central', idx: 1 },
  'khanh-hoa': { region: 'central', idx: 2 },
  'dak-lak': { region: 'central', idx: 3 },
  'quang-tri': { region: 'central', idx: 4 },
  'tp-hcm': { region: 'south', idx: 0 },
  'can-tho': { region: 'south', idx: 1 },
  'an-giang': { region: 'south', idx: 2 },
  'dong-thap': { region: 'south', idx: 3 },
  'dong-nai': { region: 'south', idx: 4 },
};

// ─── Douglas-Peucker simplification ───
function sqDist(p1, p2) {
  const dx = p1[0] - p2[0], dy = p1[1] - p2[1];
  return dx * dx + dy * dy;
}
function sqDistToSegment(p, a, b) {
  let x = a[0], y = a[1], dx = b[0] - x, dy = b[1] - y;
  if (dx !== 0 || dy !== 0) {
    const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) { x = b[0]; y = b[1]; }
    else if (t > 0) { x += dx * t; y += dy * t; }
  }
  const px = p[0] - x, py = p[1] - y;
  return px * px + py * py;
}
function simplifyDP(points, epsilon) {
  if (points.length <= 2) return points;
  let maxDist = 0, maxIdx = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = sqDistToSegment(points[i], points[0], points[points.length - 1]);
    if (d > maxDist) { maxDist = d; maxIdx = i; }
  }
  if (maxDist > epsilon * epsilon) {
    const left = simplifyDP(points.slice(0, maxIdx + 1), epsilon);
    const right = simplifyDP(points.slice(maxIdx), epsilon);
    return left.slice(0, -1).concat(right);
  }
  return [points[0], points[points.length - 1]];
}

// ─── Geo → SVG projection ───
// Vietnam bounds: ~102-110°E, ~8.4-23.4°N
// Map to viewBox 0 0 200 500
const LON_MIN = 102.0, LON_MAX = 110.0;
const LAT_MIN = 8.2, LAT_MAX = 23.5;
function project(lon, lat) {
  const x = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * 200;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 500;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// ─── Convert ring coordinates to SVG path ───
function ringToPath(ring, epsilon) {
  const simplified = simplifyDP(ring, epsilon);
  if (simplified.length < 3) return '';
  const projected = simplified.map(p => project(p[0], p[1]));
  let d = `M${projected[0][0]},${projected[0][1]}`;
  for (let i = 1; i < projected.length; i++) {
    d += ` L${projected[i][0]},${projected[i][1]}`;
  }
  d += ' Z';
  return d;
}

// ─── Download helper ───
function download(url) {
  return new Promise((resolve, reject) => {
    const proto = url.startsWith('https') ? https : http;
    proto.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      res.on('error', reject);
    }).on('error', reject);
  });
}

// ─── Main ───
async function main() {
  const cacheFile = path.join(__dirname, 'gadm41_VNM_1.json');
  let raw;

  if (fs.existsSync(cacheFile)) {
    console.log('Using cached GADM data...');
    raw = fs.readFileSync(cacheFile, 'utf8');
  } else {
    console.log('Downloading GADM level-1 GeoJSON for Vietnam...');
    raw = await download('https://geodata.ucdavis.edu/gadm/gadm4.1/json/gadm41_VNM_1.json');
    fs.writeFileSync(cacheFile, raw);
    console.log('Saved to', cacheFile);
  }

  const geojson = JSON.parse(raw);
  console.log(`Loaded ${geojson.features.length} features`);

  // Build lookup: GADM NAME_1 → feature
  const featureMap = {};
  for (const f of geojson.features) {
    const name = f.properties.NAME_1;
    featureMap[name] = f;
  }

  // Show all GADM names for debugging
  console.log('GADM province names:', Object.keys(featureMap).sort().join(', '));

  // Check merge mapping
  const allOldNames = new Set();
  for (const [slug, info] of Object.entries(MERGE_MAP)) {
    for (const oldName of info.old) {
      if (!featureMap[oldName]) {
        console.warn(`WARNING: "${oldName}" not found in GADM data (for ${slug})`);
      }
      allOldNames.add(oldName);
    }
  }
  // Check for unmapped GADM provinces
  for (const name of Object.keys(featureMap)) {
    if (!allOldNames.has(name)) {
      console.warn(`WARNING: GADM province "${name}" not mapped to any new province`);
    }
  }

  // Simplification epsilon (in degrees)
  const EPSILON = 0.02;

  // Process each new province
  const regions = { north: [], central: [], south: [] };

  for (const [slug, info] of Object.entries(MERGE_MAP)) {
    let pathD = '';

    for (const oldName of info.old) {
      const feature = featureMap[oldName];
      if (!feature) continue;

      const geom = feature.geometry;
      let polygons;
      if (geom.type === 'Polygon') {
        polygons = [geom.coordinates];
      } else if (geom.type === 'MultiPolygon') {
        polygons = geom.coordinates;
      } else continue;

      for (const polygon of polygons) {
        for (const ring of polygon) {
          const ringPath = ringToPath(ring, EPSILON);
          if (ringPath) pathD += ringPath + ' ';
        }
      }
    }

    pathD = pathD.trim();
    if (!pathD) {
      console.warn(`No path data for ${slug}`);
      continue;
    }

    const isGame = GAME_PROVINCES[slug];
    const classes = isGame ? 'province-shape' : 'province-shape province-no-quiz';
    const gameAttrs = isGame
      ? ` data-prov-idx="${isGame.idx}" role="button" tabindex="0"`
      : '';

    const pathEl = `    <path id="prov-${slug}" class="${classes}" data-region="${info.region}" data-slug="${slug}"${gameAttrs} aria-label="${info.nameVi}" d="${pathD}" />`;

    regions[info.region].push(pathEl);
  }

  // Generate SVG output
  let svg = '';
  svg += '  <!-- Generated by tools/generate-svg.js -->\n';

  for (const [region, paths] of Object.entries(regions)) {
    svg += `  <g id="region-group-${region}" class="region-group" data-region="${region}">\n`;
    svg += paths.join('\n') + '\n';
    svg += `  </g>\n`;
  }

  // Region labels
  svg += `  <!-- Region labels -->\n`;
  svg += `  <text x="75" y="75" class="region-label">Bắc</text>\n`;
  svg += `  <text x="75" y="90" class="region-stat" id="north-stat"></text>\n`;
  svg += `  <text x="155" y="280" class="region-label">Trung</text>\n`;
  svg += `  <text x="155" y="295" class="region-stat" id="central-stat"></text>\n`;
  svg += `  <text x="90" y="410" class="region-label">Nam</text>\n`;
  svg += `  <text x="90" y="425" class="region-stat" id="south-stat"></text>\n`;

  const outFile = path.join(__dirname, 'vietnam-provinces-svg.txt');
  fs.writeFileSync(outFile, svg, 'utf8');
  console.log(`\nSVG output written to: ${outFile}`);
  console.log(`Total provinces: ${Object.keys(MERGE_MAP).length}`);

  // Count path data size
  const totalPathSize = svg.length;
  console.log(`Total SVG size: ${(totalPathSize / 1024).toFixed(1)} KB`);
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
