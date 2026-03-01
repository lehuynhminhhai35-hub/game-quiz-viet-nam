/**
 * update-svg-paths.js - Remove province-no-quiz from all SVG paths
 * and add interactive attributes (data-prov-idx, role, tabindex)
 *
 * Usage: node tools/update-svg-paths.js
 */
const fs = require('fs');
const path = require('path');

// Load PROVINCE_MAP from data.js
var dataStr = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
eval(dataStr.replace(/\r\n/g, '\n').replace(/^const /gm, 'var '));

var htmlPath = path.join(__dirname, '..', 'index.html');
var html = fs.readFileSync(htmlPath, 'utf8');

var changes = 0;

// For each province in PROVINCE_MAP that has a gameIdx (not null)
Object.keys(PROVINCE_MAP).forEach(function(slug) {
    var prov = PROVINCE_MAP[slug];
    if (prov.gameIdx === null) return; // skip provinces without quiz data

    // Check if this path has province-no-quiz class
    var pathRegex = new RegExp(
        '(<path\\s+id="prov-' + slug + '"\\s+class="province-shape) province-no-quiz("\\s+data-region="' + prov.region + '"\\s+data-slug="' + slug + '"\\s+aria-label="[^"]*")'
    );

    if (pathRegex.test(html)) {
        // Remove province-no-quiz and add interactive attributes
        html = html.replace(
            pathRegex,
            '$1$2 data-prov-idx="' + prov.gameIdx + '" role="button" tabindex="0"'
        );
        changes++;
        console.log('Updated: ' + slug + ' (idx=' + prov.gameIdx + ')');
    }
});

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('\nTotal paths updated: ' + changes);

// Verify no province-no-quiz remain
var remaining = (html.match(/province-no-quiz/g) || []).length;
console.log('Remaining province-no-quiz: ' + remaining);

// Count total interactive paths
var interactive = (html.match(/data-prov-idx/g) || []).length;
console.log('Total interactive province paths: ' + interactive);
