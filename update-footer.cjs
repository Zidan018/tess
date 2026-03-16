const fs = require('fs');
const path = require('path');

const newFooter = `<footer class="footer">
        <div class="container fade-in-up delay-1">
            <div class="footer-grid">
                <div class="footer-about">
                    <h3>Smart<span>Holiday</span></h3>
                    <p>Smart Holiday merupakan perusahaan layanan jasa tour and travel yang berkantor pusat di Purwokerto dan melayani berbagai paket wisata domestik maupun internasional dengan layanan terbaik.</p>
                </div>
                <div class="footer-links">
                    <h4>Navigasi</h4>
                    <ul>
                        <li><a href="./">Home</a></li>
                        <li><a href="./#packages">Paket Tour</a></li>
                        <li><a href="./#pricing">Harga Paket</a></li>
                        <li><a href="./dokumentasi.html">Dokumentasi</a></li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <h4>Hubungi Kami</h4>
                    <p>📍 Jln. Patriot,No 36 Karang Pucung,Kecamatan Purwokerto Timur,Kabupaten Banyumas, Prov. Jawa Tengah</p>
                    <p>📞 +62 812-5290-9674</p>
                    <p>✉️ info@smartholiday.com</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 SmartHoliday. All rights reserved.</p>
            </div>
        </div>
    </footer>`;

const newFooterInJs = `<footer class="footer">
        <div class="container fade-in-up delay-1">
            <div class="footer-grid">
                <div class="footer-about">
                    <h3>Smart<span>Holiday</span></h3>
                    <p>Smart Holiday merupakan perusahaan layanan jasa tour and travel yang berkantor pusat di Purwokerto dan melayani berbagai paket wisata domestik maupun internasional dengan layanan terbaik.</p>
                </div>
                <div class="footer-links">
                    <h4>Navigasi</h4>
                    <ul>
                        <li><a href="./">Home</a></li>
                        <li><a href="./#packages">Paket Tour</a></li>
                        <li><a href="./#pricing">Harga Paket</a></li>
                        <li><a href="./dokumentasi.html">Dokumentasi</a></li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <h4>Hubungi Kami</h4>
                    <p>📍 Jln. Patriot,No 36 Karang Pucung,Kecamatan Purwokerto Timur,Kabupaten Banyumas, Prov. Jawa Tengah</p>
                    <p>📞 +62 812-5290-9674</p>
                    <p>✉️ info@smartholiday.com</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 SmartHoliday. All rights reserved.</p>
            </div>
        </div>
    </footer>`;

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    const regex = /<footer class="footer">[\s\S]*?<\/footer>/g;

    if (filePath.endsWith('.cjs')) {
        content = content.replace(regex, newFooterInJs);
    } else {
        content = content.replace(regex, newFooter);
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated footer in: ${filePath}`);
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
console.log('Done updating footers.');
