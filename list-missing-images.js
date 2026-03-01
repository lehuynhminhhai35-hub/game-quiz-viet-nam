var fs = require('fs');
var c = fs.readFileSync(__dirname + '/../js/data.js', 'utf8');
c = c.replace(/\b(const|let)\b/g, 'var');
var vm = require('vm');
var s = {};
vm.runInNewContext(c, s);

var missing = [];
var regions = Object.keys(s.DATA);
regions.forEach(function(r) {
    s.DATA[r].provinces.forEach(function(p, pi) {
        p.questions.forEach(function(q, qi) {
            if (!q.image || q.image === '') {
                missing.push({
                    slug: p.slug,
                    name: p.name,
                    qIdx: qi + 1,
                    question: q.q,
                    file: 'images/' + p.slug + '-' + (qi + 1) + '.jpg'
                });
            }
        });
    });
});

console.log('Missing images: ' + missing.length);
missing.forEach(function(m) {
    console.log(m.file + ' | ' + m.name + ' Q' + m.qIdx + ' | ' + m.question.substring(0, 60));
});
