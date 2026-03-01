const fs = require('fs');
const path = require('path');
const dataStr = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
eval(dataStr.replace(/^const /gm, 'var '));

var missing = [];
var ok = 0;
for (var region of ['north', 'central', 'south']) {
    for (var prov of DATA[region].provinces) {
        var pFile = path.join(__dirname, '..', prov.image);
        if (!fs.existsSync(pFile)) missing.push('PROV: ' + prov.image);
        else ok++;
        for (var q of prov.questions) {
            if (!q.image) { missing.push('NO IMAGE: ' + prov.slug); continue; }
            var qFile = path.join(__dirname, '..', q.image);
            if (!fs.existsSync(qFile)) missing.push('Q: ' + q.image);
            else ok++;
        }
    }
}
console.log('OK:', ok, '| Missing:', missing.length);
if (missing.length) missing.forEach(m => console.log('  -', m));
else console.log('All images present!');
