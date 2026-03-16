const fs = require('fs');

// Remove from main.js
let mainjs = fs.readFileSync('main.js', 'utf8');
const mainjsStart = mainjs.indexOf('// Lightbox for img-main');
if (mainjsStart !== -1) {
    mainjs = mainjs.substring(0, mainjsStart).trim();
    // Re-add the closing DOMContentLoaded brace if it was removed
    if (!mainjs.endsWith('});')) {
        mainjs += '\n});\n';
    }
    fs.writeFileSync('main.js', mainjs, 'utf8');
    console.log('Removed lightbox from main.js');
}

// Remove from style.css
let stylecss = fs.readFileSync('style.css', 'utf8');
const styleStart = stylecss.indexOf('/* Lightbox Styles */');
if (styleStart !== -1) {
    stylecss = stylecss.substring(0, styleStart).trim() + '\n';
    fs.writeFileSync('style.css', stylecss, 'utf8');
    console.log('Removed lightbox from style.css');
}
