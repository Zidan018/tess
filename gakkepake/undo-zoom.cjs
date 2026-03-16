const fs = require('fs');
let c = fs.readFileSync('generate-pages.cjs', 'utf8');

const regex = /<style>\s*\/\* Force mobile images to be edge-to-edge and bypass browser cache for CSS \*\/\s*@media \(max-width: 768px\) \{[\s\S]*?\}\s*\}\s*<\/style>/;
c = c.replace(regex, '');

fs.writeFileSync('generate-pages.cjs', c, 'utf8');
console.log('Removed inline mobile style');
