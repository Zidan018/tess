const fs = require('fs');
const path = require('path');

const oldHtml = `<h3>Smart<span>Holiday</span></h3>`;
const newHtml = `<img src="./aset/logo.png" alt="Smart Holiday" style="height: 140px; margin-bottom: 20px; width: auto; object-fit: contain;">`;

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    content = content.replace(oldHtml, newHtml);

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Resized footer logo in: ${filePath}`);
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
console.log('Done resizing footer logo.');
