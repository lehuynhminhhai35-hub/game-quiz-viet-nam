const https = require('https');
const fs = require('fs');
const path = require('path');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function download(url, retries) {
    retries = retries || 3;
    return new Promise(function(resolve, reject) {
        var req = https.get(url, { headers: { 'User-Agent': 'VietnamQuiz/1.0 (Educational)' }, timeout: 15000 }, function(res) {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location)
                return download(res.headers.location, retries).then(resolve).catch(reject);
            if (res.statusCode === 429 && retries > 0) {
                return sleep(5000).then(function() { return download(url, retries - 1); }).then(resolve).catch(reject);
            }
            if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
            var chunks = [];
            res.on('data', function(c) { chunks.push(c); });
            res.on('end', function() { resolve(Buffer.concat(chunks)); });
            res.on('error', reject);
        });
        req.on('error', reject);
        req.on('timeout', function() { req.destroy(); reject(new Error('Timeout')); });
    });
}

async function getWikiImage(article) {
    var data = await download('https://en.wikipedia.org/api/rest_v1/page/summary/' + article);
    var json = JSON.parse(data.toString('utf8'));
    var url = null;
    if (json.originalimage && json.originalimage.source) {
        url = json.originalimage.source;
        if (url.endsWith('.svg')) url = json.thumbnail ? json.thumbnail.source : null;
    } else if (json.thumbnail && json.thumbnail.source) {
        url = json.thumbnail.source;
    }
    if (url && url.includes('/thumb/')) url = url.replace(/\/\d+px-/, '/800px-');
    return url;
}

var ITEMS = [
    { file: 'images/tay-ninh-3.jpg', wikis: ['Tay_Ninh_Holy_See', 'Banh_trang', 'Tay_Ninh_Province'] },
    { file: 'images/vinh-long-1.jpg', wikis: ['Ben_Tre_Province', 'Ben_Tre', 'Coconut_candy'] },
    { file: 'images/vinh-long-3.jpg', wikis: ['Vinh_Long_Province', 'Pomelo', 'Vinh_Long'] },
    { file: 'images/ca-mau-1.jpg', wikis: ['Ca_Mau_Province', 'Ca_Mau', 'Ca_Mau_Cape'] },
    { file: 'images/ca-mau-2.jpg', wikis: ['Bac_Lieu_Province', 'Bac_Lieu', 'Bac_Lieu_City'] },
    { file: 'images/ca-mau-3.jpg', wikis: ['U_Minh_National_Park', 'Mangrove', 'Ca_Mau_Province'] }
];

async function main() {
    var toDownload = ITEMS.filter(function(m) {
        return !fs.existsSync(path.join(__dirname, '..', m.file));
    });
    console.log('Need: ' + toDownload.length + ' images\n');
    for (var i = 0; i < toDownload.length; i++) {
        var item = toDownload[i];
        process.stdout.write(item.file + '... ');
        var ok = false;
        for (var w = 0; w < item.wikis.length; w++) {
            try {
                var url = await getWikiImage(item.wikis[w]);
                if (!url) continue;
                var data = await download(url);
                fs.writeFileSync(path.join(__dirname, '..', item.file), data);
                console.log('OK from ' + item.wikis[w] + ' (' + (data.length/1024).toFixed(0) + 'KB)');
                ok = true; break;
            } catch(e) { /* try next */ }
            await sleep(1000);
        }
        if (!ok) console.log('FAILED');
        await sleep(1500);
    }
}
main().catch(console.error);
