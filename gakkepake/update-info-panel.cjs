const fs = require('fs');
let c = fs.readFileSync('generate-pages.cjs', 'utf8');

const targetStr = `                    <div class="price-list" style="margin-top:16px;">
                        <h4>Informasi Paket:</h4>
                        <ul>
                            <li><span>✓</span><strong>Nama Paket</strong>: \${sp.name}</li>
                            <li><span>✓</span><strong>Destinasi</strong>: \${pkgName}</li>
                            <li><span>✓</span><strong>Harga</strong>: \${priceDisplay}</li>
                        </ul>
                    </div>`;

const newStr = `                    <div class="price-list" style="margin-top:16px;">
                        <h4>Informasi Paket:</h4>
                        <ul>
                            \${sp.details && sp.details.length > 0 ? sp.details.map(d => \`<li><span>✓</span><strong>\${d.label}</strong>: \${d.value}</li>\`).join('') : \`
                            <li><span>✓</span><strong>Nama Paket</strong>: \${sp.name}</li>
                            <li><span>✓</span><strong>Destinasi</strong>: \${pkgName}</li>
                            <li><span>✓</span><strong>Harga</strong>: \${priceDisplay}</li>
                            \`}
                        </ul>
                    </div>`;

// Account for Windows CRLF
const targetCRLF = targetStr.replace(/\n/g, '\r\n');

if (c.includes(targetStr)) {
    c = c.replace(targetStr, newStr);
    console.log('Replaced using LF');
} else if (c.includes(targetCRLF)) {
    c = c.replace(targetCRLF, newStr);
    console.log('Replaced using CRLF');
} else {
    console.log('Target string not found!');
}

fs.writeFileSync('generate-pages.cjs', c, 'utf8');
console.log('File updated.');
