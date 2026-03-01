/**
 * Update data.js: set image paths for Q4 & Q5 based on actually downloaded files
 * Usage: node tools/update-image-paths.js
 */
var fs = require('fs');
var path = require('path');

var dataFile = path.join(__dirname, '..', 'js', 'data.js');
var imagesDir = path.join(__dirname, '..', 'images');

// Read data.js
var content = fs.readFileSync(dataFile, 'utf8');

// Parse DATA to get slug info
var tmpContent = content.replace(/\b(const|let)\b/g, 'var');
var vm = require('vm');
var sandbox = {};
vm.runInNewContext(tmpContent, sandbox);
var DATA = sandbox.DATA;

// Scan images directory for available files
var imageFiles = {};
fs.readdirSync(imagesDir).forEach(function(f) {
    var match = f.match(/^(.+)\.(jpg|jpeg|png|webp)$/i);
    if (match) {
        imageFiles[match[1]] = 'images/' + f;
    }
});

var updates = 0;
var regions = Object.keys(DATA);
regions.forEach(function(r) {
    DATA[r].provinces.forEach(function(prov) {
        prov.questions.forEach(function(q, qi) {
            var expectedKey = prov.slug + '-' + (qi + 1);
            if ((!q.image || q.image === '') && imageFiles[expectedKey]) {
                // Find and replace in the source
                // We need to find the question in the file and update its image field
                updates++;
                console.log('  [UPDATE] ' + expectedKey + ' -> ' + imageFiles[expectedKey]);
            }
        });
    });
});

if (updates === 0) {
    console.log('No updates needed - all questions with available images already have paths set.');
    process.exit(0);
}

console.log('\nUpdating ' + updates + ' image paths in data.js...');

// Strategy: find each question block with image: '' and replace with actual path
// We'll look for patterns like: slug + question text + image: ''
regions.forEach(function(r) {
    DATA[r].provinces.forEach(function(prov) {
        prov.questions.forEach(function(q, qi) {
            var expectedKey = prov.slug + '-' + (qi + 1);
            if ((!q.image || q.image === '') && imageFiles[expectedKey]) {
                var imgPath = imageFiles[expectedKey];
                // Find the question text in data.js, then find the nearest image: '' after it
                var qEscaped = q.q.substring(0, 40).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                var regex = new RegExp("(q:\\s*'" + qEscaped + "[^']*'[^}]*?image:\\s*)'()'", 'm');
                var match = content.match(regex);
                if (match) {
                    content = content.replace(match[0], match[1] + "'" + imgPath + "'");
                } else {
                    // Simpler approach: find the question and look for image: '' nearby
                    var qIdx = content.indexOf(q.q.substring(0, 40));
                    if (qIdx !== -1) {
                        // Find the next image: '' after this question
                        var searchFrom = qIdx;
                        var emptyImg = "image: ''";
                        var imgIdx = content.indexOf(emptyImg, searchFrom);
                        // Make sure it's within the same question block (within ~500 chars)
                        if (imgIdx !== -1 && imgIdx - qIdx < 500) {
                            content = content.substring(0, imgIdx) + "image: '" + imgPath + "'" + content.substring(imgIdx + emptyImg.length);
                            console.log('  [OK] ' + expectedKey);
                        } else {
                            console.log('  [SKIP] ' + expectedKey + ' - could not find image field');
                        }
                    } else {
                        console.log('  [SKIP] ' + expectedKey + ' - question text not found');
                    }
                }
            }
        });
    });
});

fs.writeFileSync(dataFile, content, 'utf8');
console.log('\nDone! data.js updated.');
