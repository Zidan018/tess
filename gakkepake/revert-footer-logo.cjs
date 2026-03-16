const fs = require('fs');
const path = require('path');

const oldHtml = `<h3>Smart<span>Holiday</span></h3>`;
const newHtml = `<h3>Smart<span>Holiday</span></h3>`;
// also checking for the 70px version just in case one of them missed the resize
const oldHtml2 = `<h3>Smart<span>Holiday</span></h3>`;

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    content = content.replace(oldHtml, newHtml);
    content = content.replace(oldHtml2, newHtml);

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Reverted footer logo to text in: ${filePath}`);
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
console.log('Done reverting footer logo.');
