const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && !['dist', 'node_modules'].includes(f));

let modified = 0;

const newContactHtml = `<div class="footer-contact">
                    <h4>Hubungi Kami</h4>
                    <p>📍 Jln. Patriot,No 36 Karang Pucung,Kecamatan Purwokerto Timur,Kabupaten Banyumas, Prov. Jawa Tengah</p>
                    <p>📞 +62 812-5290-9674</p>
                    <p>📞 +62 857-2649-2521</p>
                    <p style="display:flex; align-items:center; gap:6px;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                        <a href="https://www.instagram.com/smart_holiday99?igsh=bWZtM2I0NjFic2d2" target="_blank" style="color:inherit; text-decoration:none; transition:color 0.3s;" onmouseover="this.style.color='#f29f05'" onmouseout="this.style.color='inherit'">@smart_holiday99</a>
                    </p>
                    <p>✉️ enjoyyourholiday99@gmail.com</p>
                </div>`;

files.forEach(file => {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf8');
    let original = content;

    content = content.replace(/<div class="footer-contact">[\s\S]*?<\/div>/, newContactHtml);

    if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        modified++;
    }
});

console.log(`Successfully updated the footer contact info in ${modified} files.`);
