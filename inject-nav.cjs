const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && !['dist', 'node_modules'].includes(f));

let modifiedCount = 0;

files.forEach(file => {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf8');
    let original = content;

    // Fix Navbar:
    // Some might already have it, so we check first
    if (!content.includes('"./dokumentasi.html">Dokumentasi</a>')) {
        // Look for Tentang Kami in nav-links
        content = content.replace(
            /<a href="\.\/tentang-kami\.html">Tentang Kami<\/a>/g,
            '<a href="./tentang-kami.html">Tentang Kami</a>\n                <a href="./dokumentasi.html">Dokumentasi</a>'
        );
    }

    // Fix Footer: Add Tentang Kami & Dokumentasi below Harga Paket
    // Wait, let's just make sure we don't duplicate
    if (!content.includes('<li><a href="./dokumentasi.html">Dokumentasi</a></li>')) {
        content = content.replace(
            /<li><a href="\.\/#pricing">Harga Paket<\/a><\/li>/g,
            '<li><a href="./#pricing">Harga Paket</a></li>\n                        <li><a href="./tentang-kami.html">Tentang Kami</a></li>\n                        <li><a href="./dokumentasi.html">Dokumentasi</a></li>'
        );
    }

    if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        modifiedCount++;
    }
});

console.log(`Updated navigation links in ${modifiedCount} files.`);
