const fs = require('fs');
let c = fs.readFileSync('generate-pages.cjs', 'utf8');

c = c.replace(
    'class="img-main" style="border-radius:20px;width:100%;height:420px;object-fit:cover;"',
    'class="img-main" style="border-radius:20px;width:100%;height:auto;object-fit:contain;box-shadow:0 8px 24px rgba(0,0,0,0.06);"'
);

c = c.replace(
    /style="height:260px;object-fit:cover;"/g,
    'style="width:100%; height:260px; object-fit:contain; background:#f4f9ff; border-radius:16px 16px 0 0;"'
);

fs.writeFileSync('generate-pages.cjs', c, 'utf8');
console.log('Done replacement!');
