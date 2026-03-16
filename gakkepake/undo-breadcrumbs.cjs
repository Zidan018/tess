const fs = require('fs');
const path = require('path');

const scriptPath = path.join(__dirname, 'generate-pages.cjs');
let scriptContent = fs.readFileSync(scriptPath, 'utf8');

// Reverse generate-pages.cjs template
const oldBackLink = /\$\{backLink \? `<p style="margin-bottom:12px;font-size:0.95rem;opacity:0.9;"><a href="\.\/" style="color:#f29f05;font-weight:600;text-decoration:none;">🏠 Home<\/a> <span style="margin: 0 8px;color:#fff;">\/<\/span> <a href="\$\{backLink\}" style="color:#f29f05;font-weight:600;text-decoration:none;">\$\{backLabel\}<\/a><\/p>` : ''\}/g;
const newBackLink = `\${backLink ? \`<p style="margin-bottom:12px;font-size:0.9rem;opacity:0.8;">◀ <a href="\${backLink}" style="color:#f29f05;font-weight:600;">\${backLabel}</a></p>\` : ''}`;

if (scriptContent.match(oldBackLink)) {
    scriptContent = scriptContent.replace(oldBackLink, newBackLink);
    fs.writeFileSync(scriptPath, scriptContent, 'utf8');
    console.log('Reverted generate-pages.cjs');
} else {
    // If exact regex doesn't match, maybe some escaping is different. Let's do a more robust one:
    const regex2 = /\$\{backLink \? `<p[^>]*><a[^>]*>. Home<\/a>[^<]*<span[^>]*>\/<\/span>[^<]*<a href="\$\{backLink\}"[^>]*>\$\{backLabel\}<\/a><\/p>` : ''\}/;
    if (scriptContent.match(regex2)) {
        scriptContent = scriptContent.replace(regex2, newBackLink);
        fs.writeFileSync(scriptPath, scriptContent, 'utf8');
        console.log('Reverted generate-pages.cjs (using regex 2)');
    } else {
        console.log('Could not find template string in generate-pages.cjs.');
    }
}

// Update existing HTML files
function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Use regex to locate the breadcrumb and revert it to the old format
    const htmlRegex = /<p style="margin-bottom:12px;font-size:0.95rem;opacity:0.9;"><a href="\.\/" style="color:#f29f05;font-weight:600;text-decoration:none;">🏠 Home<\/a> <span style="margin: 0 8px;color:#fff;">\/<\/span> <a href="([^"]+)" style="color:#f29f05;font-weight:600;text-decoration:none;">([^<]+)<\/a><\/p>/g;
    
    content = content.replace(htmlRegex, (match, link, label) => {
        return `<p style="margin-bottom:12px;font-size:0.9rem;opacity:0.8;">◀ <a href="${link}" style="color:#f29f05;font-weight:600;">${label}</a></p>`;
    });

    // Fallback if the first regex didn't catch due to spacing
    if (content === original) {
        const regexFallback = /<p[^>]*>\s*<a href="\.\/"[^>]*>🏠 Home<\/a>\s*<span[^>]*>\/<\/span>\s*<a href="([^"]+)"[^>]*>([^<]+)<\/a>\s*<\/p>/g;
        content = content.replace(regexFallback, (match, link, label) => {
            return `<p style="margin-bottom:12px;font-size:0.9rem;opacity:0.8;">◀ <a href="${link}" style="color:#f29f05;font-weight:600;">${label}</a></p>`;
        });
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Reverted HTML in: ${filePath}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file === 'node_modules' || file === 'dist' || file === '.git' || file === 'aset') continue;
            walkDir(fullPath);
        } else if (file.endsWith('.html')) {
            processFile(fullPath);
        }
    }
}

walkDir(__dirname);
console.log('Done reverting breadcrumbs.');
