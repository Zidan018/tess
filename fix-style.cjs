const fs = require('fs');
const content = fs.readFileSync('style.css', 'utf8');
const lines = content.split('\n');

let dupStart = -1;
for(let i = 10; i < lines.length; i++) {
    if(lines[i].includes("@import url('https://fonts.googleapis.com/css2?family=Outfit")) {
        dupStart = i;
        break;
    }
}

if(dupStart !== -1) {
    let fixedLines = lines.slice(0, dupStart);
    fixedLines.push('}'); // close the media query
    fs.writeFileSync('style.css', fixedLines.join('\n'), 'utf8');
    console.log(`Truncated style.css from line ${dupStart} and closed the block.`);
} else {
    console.log('Duplication not found.');
}
