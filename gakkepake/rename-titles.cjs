const fs = require('fs');
let c = fs.readFileSync('generate-pages.cjs', 'utf8');

c = c.replace(/title: '🗺️ Destinasi Hari 1'/g, "title: '🗺️ Paket 1 (Rp xxx.xxx)'");
c = c.replace(/title: '🗺️ Destinasi Hari 2'/g, "title: '🗺️ Paket 2 (Rp xxx.xxx)'");
c = c.replace(/title: '🏨 Info Akomodasi'/g, "title: '🗺️ Paket 3 (Rp xxx.xxx)'");

fs.writeFileSync('generate-pages.cjs', c, 'utf8');
console.log('Successfully renamed titles!');
