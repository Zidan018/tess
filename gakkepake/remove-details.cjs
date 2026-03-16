const fs = require('fs');
let c = fs.readFileSync('generate-pages.cjs', 'utf8');

// Regex to remove the entire details: [ ... ], block from all packages
// It looks for `details: [` followed by anything until `],`
const regex = /\s*details:\s*\[[\s\S]*?\],\n/g;

c = c.replace(regex, '\n');

// Also remove the `details: sp.details || null,` line from getPricingHtml
c = c.replace(/\s*details:\s*sp\.details\s*\|\|\s*null,\n/g, '\n');

fs.writeFileSync('generate-pages.cjs', c, 'utf8');
console.log('Successfully removed all details arrays from the codebase!');
