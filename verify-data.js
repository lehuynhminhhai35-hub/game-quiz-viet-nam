var fs = require('fs');
var content = fs.readFileSync(__dirname + '/../js/data.js', 'utf8');

// Replace const/let with var so they leak to sandbox global
content = content.replace(/\b(const|let)\b/g, 'var');

var vm = require('vm');
var sandbox = {};
vm.runInNewContext(content, sandbox);

var DATA = sandbox.DATA;
if (!DATA) {
    console.log('ERROR: Could not find DATA object');
    process.exit(1);
}

var regions = Object.keys(DATA);
var totalProvinces = 0;
var totalQuestions = 0;
var issues = [];

regions.forEach(function(region) {
    var provinces = DATA[region].provinces;
    provinces.forEach(function(prov) {
        totalProvinces++;
        var qCount = prov.questions.length;
        totalQuestions += qCount;
        if (qCount !== 5) {
            issues.push(prov.name + ' (' + region + '): ' + qCount + ' questions');
        }
    });
});

console.log('Regions:', regions.join(', '));
console.log('Total provinces:', totalProvinces);
console.log('Total questions:', totalQuestions);

if (issues.length === 0) {
    console.log('\nAll provinces have exactly 5 questions!');
} else {
    console.log('\nIssues found:');
    issues.forEach(function(i) { console.log('  - ' + i); });
}
