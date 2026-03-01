/**
 * merge-provinces.js - Merges 19 new provinces into data.js
 * Updates PROVINCE_MAP gameIdx values and appends province data
 *
 * Usage: node tools/merge-provinces.js
 */
const fs = require('fs');
const path = require('path');

// Load NEW_PROVINCES without triggering main() - read and eval
var addSrc = fs.readFileSync(path.join(__dirname, 'add-provinces.js'), 'utf8');
// Extract just the NEW_PROVINCES object - cut before download helpers
var cutIdx = addSrc.indexOf('// ─── Download helpers');
var provSrc = addSrc.substring(0, cutIdx);
// Add closing
provSrc += '\nmodule.exports = { NEW_PROVINCES };\n';
// Write temp file, require it
var tmpPath = path.join(__dirname, '_tmp_provs.js');
fs.writeFileSync(tmpPath, provSrc);
var { NEW_PROVINCES } = require('./_tmp_provs');
fs.unlinkSync(tmpPath);

const dataPath = path.join(__dirname, '..', 'js', 'data.js');
var src = fs.readFileSync(dataPath, 'utf8');

// Normalize line endings to LF for regex matching
var hadCRLF = src.includes('\r\n');
if (hadCRLF) src = src.replace(/\r\n/g, '\n');

// ─── 1. Update PROVINCE_MAP gameIdx values ───
var regionSlugs = {
    north: NEW_PROVINCES.north.map(function(p) { return p.slug; }),
    central: NEW_PROVINCES.central.map(function(p) { return p.slug; }),
    south: NEW_PROVINCES.south.map(function(p) { return p.slug; })
};

Object.keys(regionSlugs).forEach(function(region) {
    regionSlugs[region].forEach(function(slug, i) {
        var re = new RegExp("'" + slug + "'(\\s*:\\s*\\{[^}]*gameIdx:\\s*)null");
        src = src.replace(re, "'" + slug + "'$1" + (i + 5));
    });
});

// ─── 2. Generate province entries for each region ───
function formatProvince(prov) {
    var lines = [];
    lines.push('            {');
    lines.push("                name: '" + prov.name.replace(/'/g, "\\'") + "',");
    lines.push("                slug: '" + prov.slug + "',");
    lines.push("                image: '" + prov.questions[0].image + "',");
    lines.push("                icon: '" + prov.icon + "',");
    lines.push("                landmark: '" + prov.landmark.replace(/'/g, "\\'") + "',");
    lines.push('                questions: [');
    prov.questions.forEach(function(q, qi) {
        lines.push('                    {');
        lines.push("                        q: '" + q.q.replace(/'/g, "\\'") + "',");
        lines.push("                        image: '" + q.image + "',");
        var optsStr = q.opts.map(function(o) { return "'" + o.replace(/'/g, "\\'") + "'"; }).join(', ');
        lines.push("                        opts: [" + optsStr + "],");
        lines.push("                        ans: " + q.ans + ",");
        lines.push("                        explain: '" + q.explain.replace(/'/g, "\\'") + "'");
        lines.push('                    }' + (qi < prov.questions.length - 1 ? ',' : ''));
    });
    lines.push('                ]');
    lines.push('            }');
    return lines.join('\n');
}

// ─── 3. Insert provinces into DATA regions ───
function insertProvinces(source, regionName, newProvs) {
    var formatted = newProvs.map(formatProvince).join(',\n');

    if (regionName === 'north') {
        source = source.replace(
            /(\n        \]\n    \},\n    central:)/,
            ',\n' + formatted + '$1'
        );
    } else if (regionName === 'central') {
        source = source.replace(
            /(\n        \]\n    \},\n    south:)/,
            ',\n' + formatted + '$1'
        );
    } else if (regionName === 'south') {
        source = source.replace(
            /(\n        \]\n    \}\n\};)/,
            ',\n' + formatted + '$1'
        );
    }
    return source;
}

src = insertProvinces(src, 'north', NEW_PROVINCES.north);
src = insertProvinces(src, 'central', NEW_PROVINCES.central);
src = insertProvinces(src, 'south', NEW_PROVINCES.south);

// Restore CRLF if original had it
if (hadCRLF) src = src.replace(/\n/g, '\r\n');

fs.writeFileSync(dataPath, src, 'utf8');

// ─── 4. Verify ───
var verify = fs.readFileSync(dataPath, 'utf8');
var nullCount = (verify.match(/gameIdx:\s*null/g) || []).length;
var totalQuestions = (verify.match(/q: '/g) || []).length;
var totalProvinces = 0;
for (var region of ['north', 'central', 'south']) {
    totalProvinces += NEW_PROVINCES[region].length;
}
console.log('Merged ' + totalProvinces + ' new provinces into data.js');
console.log('Updated PROVINCE_MAP with new gameIdx values');
console.log('Remaining null gameIdx entries: ' + nullCount);
console.log('Total questions in data.js: ' + totalQuestions);
console.log('Expected: 102 (34 provinces × 3 questions)');
