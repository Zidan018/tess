const fs = require('fs');
let c = fs.readFileSync('generate-pages.cjs', 'utf8');

// The regex will find any `details: [\n ... \n            ],` block
const regex = /details:\s*\[[\s\S]*?\n\s*\],\n/g;

const detailedDetails = `details: [
                { label: 'Durasi', value: '2 Hari 1 Malam / Sesuai Program' },
                { label: 'Titik Kumpul', value: 'Sesuai Kesepakatan / Program' },
                { label: 'Akomodasi', value: 'Hotel Bintang ⭐⭐⭐ (1 Kamar berdua/bertiga)' },
                { label: 'Transportasi', value: 'Nyaman & Ber-AC, Reclining Seat' },
                { label: 'Konsumsi', value: 'Makan sesuai jadwal tour + 1x Snack Box' },
                { label: 'Min. Peserta', value: 'Sesuai Pilihan Paket' },
            ],\n`;

c = c.replace(regex, detailedDetails);

fs.writeFileSync('generate-pages.cjs', c, 'utf8');
console.log('Successfully updated details on all packages!');
