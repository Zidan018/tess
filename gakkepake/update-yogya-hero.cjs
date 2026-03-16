const fs = require('fs');
let c = fs.readFileSync('generate-pages.cjs', 'utf8');

c = c.replace(
    "id: 'yogyakarta',\n        name: 'Yogyakarta',\n        image: './aset/jogja.jpeg',\n        shortDesc: 'Kota budaya",
    "id: 'yogyakarta',\n        name: 'Yogyakarta',\n        image: './aset/jogja.jpeg',\n        heroImage: '/aset/jogja2.jpg',\n        shortDesc: 'Kota budaya"
);

c = c.replace(
    '<img class="hero-bg" src="${typeof pkg !== \'undefined\' ? pkg.image : \'/foto-ini.jpg\'}"',
    '<img class="hero-bg" src="${typeof pkg !== \'undefined\' ? (pkg.heroImage || pkg.image) : \'/foto-ini.jpg\'}"'
);

fs.writeFileSync('generate-pages.cjs', c, 'utf8');
console.log('Updated Yogyakarta hero image and template support');
