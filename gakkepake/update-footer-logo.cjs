const fs = require('fs');
const path = require('path');

const targetHtml = `<h3>Smart<span>Holiday</span></h3>`;

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    const regex = /<h3>Smart<span>Holiday<\/span><\/h3>|<h3>Smart<span>Tour<\/span><\/h3>/g;
    
    // Check if it's within footer-about before blindly replacing everything, just to be safe
    // But honestly, it's very safe since this H3 styling is unique to the footer.
    
    if (content.match(regex)) {
        content = content.replace(regex, targetHtml);
    }
    
    // generate-pages.cjs might have slightly different spacing or we might want the path to be absolute or relative depending on route,
    // but right now all nested and top level files are in the same dir for this build setup. So ./aset/logo.png is fine.

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated footer logo in: ${filePath}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file === 'node_modules' || file === 'dist' || file === '.git' || file === 'aset') continue;
            walkDir(fullPath);
        } else if (file.endsWith('.html') || file.endsWith('.cjs')) {
            processFile(fullPath);
        }
    }
}

walkDir(__dirname);
console.log('Done updating footer logo.');
