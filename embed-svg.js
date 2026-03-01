/**
 * embed-svg.js - Embeds generated province SVG paths into index.html
 */
const fs = require('fs');
const path = require('path');

const htmlFile = path.join(__dirname, '..', 'index.html');
const svgFile = path.join(__dirname, 'vietnam-provinces-svg.txt');

let html = fs.readFileSync(htmlFile, 'utf8');
const svgContent = fs.readFileSync(svgFile, 'utf8');

// Replace the SVG content between <svg> and </svg> tags in the region-map
const svgStartRegex = /(<svg[^>]*class="region-map"[^>]*>)([\s\S]*?)(<\/svg>)/;
const match = html.match(svgStartRegex);

if (!match) {
  console.error('Could not find SVG region-map in index.html');
  process.exit(1);
}

const newSvg = match[1] + '\n' + svgContent + '        ' + match[3];
html = html.replace(svgStartRegex, newSvg);

fs.writeFileSync(htmlFile, html, 'utf8');
console.log('SVG embedded successfully into index.html');
