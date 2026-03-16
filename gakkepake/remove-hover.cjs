const fs = require('fs');
let css = fs.readFileSync('style.css', 'utf8');

// Remove .img-main hover rule
css = css.replace(/\.overview-images:hover \.img-main\s*\{[\s\S]*?\}/g, '');
// Remove transform transition from .img-main
css = css.replace(/transition:\s*transform[^;]+;/g, '');

fs.writeFileSync('style.css', css, 'utf8');
console.log('Removed hover scales from style.css');
