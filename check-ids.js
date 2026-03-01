var fs = require('fs');
var html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
var js = fs.readFileSync(__dirname + '/../js/app.js', 'utf8');

// Extract IDs from HTML
var htmlIds = new Set();
var idRegex = /id=["']([^"']+)["']/g;
var match;
while ((match = idRegex.exec(html)) !== null) {
    htmlIds.add(match[1]);
}

// Extract getElementById calls from JS
var jsIds = new Set();
var getRegex = /getElementById\(["']([^"']+)["']\)/g;
while ((match = getRegex.exec(js)) !== null) {
    jsIds.add(match[1]);
}

// Check for JS references to missing IDs (excluding dynamic IDs like prov-xxx)
var missing = [];
jsIds.forEach(function(id) {
    if (!htmlIds.has(id) && !id.startsWith('prov-') && !id.match(/^(north|central|south)/)) {
        missing.push(id);
    }
});

console.log('HTML IDs:', htmlIds.size);
console.log('JS getElementById refs:', jsIds.size);
if (missing.length > 0) {
    console.log('MISSING IDs in HTML:', missing.join(', '));
} else {
    console.log('All JS ID references exist in HTML!');
}
