var fs = require('fs');
var path = require('path');
var vm = require('vm');

var content = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
content = content.replace(/\b(const|let)\b/g, 'var');
var sandbox = {};
vm.runInNewContext(content, sandbox);

var DATA = sandbox.DATA;
var missing = [];
var total = 0;

Object.keys(DATA).forEach(function(r) {
    DATA[r].provinces.forEach(function(p) {
        p.questions.forEach(function(q, qi) {
            total++;
            if (!q.image || q.image === '') {
                missing.push(p.name + ' Q' + (qi + 1));
            } else {
                // Check file exists
                var filePath = path.join(__dirname, '..', q.image);
                if (!fs.existsSync(filePath)) {
                    missing.push(p.name + ' Q' + (qi + 1) + ' (file missing: ' + q.image + ')');
                }
            }
        });
    });
});

console.log('Total questions:', total);
console.log('Questions with missing/broken images:', missing.length);
if (missing.length > 0) {
    missing.forEach(function(m) { console.log('  - ' + m); });
} else {
    console.log('All questions have valid image paths!');
}
