const fs = require('fs');
const path = require('path');

const mainPath = path.join(__dirname, 'main.js');
let content = fs.readFileSync(mainPath, 'utf8');

const targetLines = [
  "  // Stagger hero animations immediately",
  "  const heroElements = document.querySelectorAll('.hero .fade-in-up');",
  "  heroElements.forEach((el, index) => {",
  "    setTimeout(() => {",
  "      el.classList.add('visible');",
  "    }, index * 200 + 100); // 100ms initial delay, then stagger",
  "  });"
].join('\n');

const replacementLines = [
  "  // Trigger hero animations immediately (CSS handles stagger)",
  "  const heroElements = document.querySelectorAll('.hero .fade-in-up');",
  "  heroElements.forEach((el) => {",
  "    setTimeout(() => {",
  "      el.classList.add('visible');",
  "    }, 50);",
  "  });"
].join('\n');

// Try with LF
if (content.includes(targetLines)) {
  content = content.replace(targetLines, replacementLines);
  fs.writeFileSync(mainPath, content, 'utf8');
  console.log('Fixed using LF');
} else {
  // Try with CRLF
  const targetCRLF = targetLines.replace(/\n/g, '\r\n');
  const replaceCRLF = replacementLines.replace(/\n/g, '\r\n');
  if (content.includes(targetCRLF)) {
    content = content.replace(targetCRLF, replaceCRLF);
    fs.writeFileSync(mainPath, content, 'utf8');
    console.log('Fixed using CRLF');
  } else {
    console.log('ERROR: Could not find target lines');
  }
}
