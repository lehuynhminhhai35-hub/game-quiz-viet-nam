/**
 * retry-images.js - Download missing images with alternative Wikipedia articles
 */
const https = require('https');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function download(url, retries) {
    retries = retries || 3;
    return new Promise(function(resolve, reject) {
        var req = https.get(url, { headers: { 'User-Agent': 'VietnamQuiz/1.0 (Educational)' }, timeout: 15000 }, function(res) {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return download(res.headers.location, retries).then(resolve).catch(reject);
            }
            if (res.statusCode === 429 && retries > 0) {
                var wait = parseInt(res.headers['retry-after'] || '5') * 1000;
                return sleep(wait).then(function() { return download(url, retries - 1); }).then(resolve).catch(reject);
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
    var data = await download('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(article));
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

// Missing images with alternative wiki articles to try
var MISSING = [
    { file: 'images/cao-bang-1.jpg', wikis: ['Cao_Bang_province', 'Ban_Gioc_Falls', 'Cao_B%E1%BA%B1ng'] },
    { file: 'images/lang-son-1.jpg', wikis: ['Lang_Son', 'L%E1%BA%A1ng_S%C6%A1n', 'Lang_Son_province'] },
    { file: 'images/lai-chau-1.jpg', wikis: ['Fansipan', 'Lai_Chau_province', 'Lai_Ch%C3%A2u'] },
    { file: 'images/son-la-1.jpg', wikis: ['M%E1%BB%99c_Ch%C3%A2u', 'Moc_Chau_District', 'Son_La_Province'] },
    { file: 'images/son-la-2.jpg', wikis: ['Son_La', 'S%C6%A1n_La', 'Son_La_Province'] },
    { file: 'images/phu-tho-1.jpg', wikis: ['Hung_Kings%27_Festival', 'H%C3%B9ng_Kings', 'Phu_Tho_Province'] },
    { file: 'images/phu-tho-3.jpg', wikis: ['Ph%C3%BA_Th%E1%BB%8D_Province', 'Phu_Tho', 'Vietnamese_tea'] },
    { file: 'images/bac-ninh-1.jpg', wikis: ['Quan_h%E1%BB%8D', 'Bac_Ninh_Province', 'B%E1%BA%AFc_Ninh'] },
    { file: 'images/ninh-binh-2.jpg', wikis: ['Hoa_L%C6%B0', 'Hoa_Lu_ancient_capital', 'Ninh_Binh_Province'] },
    { file: 'images/thanh-hoa-1.jpg', wikis: ['Citadel_of_the_Ho_dynasty', 'Ho_dynasty', 'Thanh_Hoa_Province'] },
    { file: 'images/gia-lai-2.jpg', wikis: ['T%C3%A2y_S%C6%A1n_dynasty', 'Nguyen_Hue', 'Binh_Dinh_Province'] },
    { file: 'images/gia-lai-3.jpg', wikis: ['Gia_Lai_Province', 'Pleiku', 'Central_Highlands_(Vietnam)'] },
    { file: 'images/lam-dong-1.jpg', wikis: ['Da_Lat', '%C4%90%C3%A0_L%E1%BA%A1t', 'Lam_Dong_Province'] },
    { file: 'images/lam-dong-2.jpg', wikis: ['M%C5%A9i_N%C3%A9', 'Phan_Thiet', 'Binh_Thuan_Province'] },
    { file: 'images/lam-dong-3.jpg', wikis: ['Lam_Dong_Province', 'L%C3%A2m_%C4%90%E1%BB%93ng_Province', 'Dalat_flower_festival'] },
    { file: 'images/tay-ninh-1.jpg', wikis: ['B%C3%A0_%C4%90en_mountain', 'Black_Virgin_Mountain', 'Tay_Ninh_Province'] },
    { file: 'images/tay-ninh-2.jpg', wikis: ['Cao_%C4%90%C3%A0i', 'Caodaism', 'Tay_Ninh'] },
    { file: 'images/tay-ninh-3.jpg', wikis: ['T%C3%A2y_Ninh_Province', 'Tay_Ninh', 'Tay_Ninh_province'] },
    { file: 'images/vinh-long-1.jpg', wikis: ['B%E1%BA%BFn_Tre_Province', 'Ben_Tre', 'Coconut'] },
    { file: 'images/vinh-long-2.jpg', wikis: ['Tr%C3%A0_Vinh_Province', 'Tra_Vinh', 'Khmer_Krom'] },
    { file: 'images/vinh-long-3.jpg', wikis: ['V%C4%A9nh_Long_Province', 'Vinh_Long', 'Pomelo'] },
    { file: 'images/ca-mau-1.jpg', wikis: ['C%C3%A0_Mau_Cape', 'Ca_Mau', 'Ca_Mau_Province'] },
    { file: 'images/ca-mau-2.jpg', wikis: ['B%E1%BA%A1c_Li%C3%AAu', 'Bac_Lieu', 'Bac_Lieu_Province'] },
    { file: 'images/ca-mau-3.jpg', wikis: ['C%C3%A0_Mau_Province', 'U_Minh', 'Mangrove'] }
];

async function main() {
    // Filter to only truly missing files
    var toDownload = MISSING.filter(function(m) {
        return !fs.existsSync(path.join(__dirname, '..', m.file));
    });

    console.log('Need to download: ' + toDownload.length + ' images\n');
    var ok = 0, fail = 0;

    for (var i = 0; i < toDownload.length; i++) {
        var item = toDownload[i];
        process.stdout.write('[' + (i+1) + '/' + toDownload.length + '] ' + item.file + '... ');

        var downloaded = false;
        for (var w = 0; w < item.wikis.length; w++) {
            try {
                var imgUrl = await getWikiImage(item.wikis[w]);
                if (!imgUrl) { continue; }
                var imgData = await download(imgUrl);
                fs.writeFileSync(path.join(__dirname, '..', item.file), imgData);
                console.log('OK from ' + item.wikis[w] + ' (' + (imgData.length / 1024).toFixed(0) + ' KB)');
                ok++;
                downloaded = true;
                break;
            } catch(err) {
                // Try next wiki article
            }
            await sleep(800);
        }

        if (!downloaded) {
            console.log('FAILED all sources');
            fail++;
        }
        await sleep(1200);
    }

    console.log('\n=== Done: ' + ok + ' OK, ' + fail + ' failed ===');
}

main().catch(function(err) { console.error('Fatal:', err); process.exit(1); });
