const fs = require('fs');
const path = require('path');

const dir = __dirname;

function walk(currentDir) {
    let results = [];
    const list = fs.readdirSync(currentDir);
    list.forEach(file => {
        const fullPath = path.join(currentDir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (!['node_modules', 'dist', '.git', 'aset'].includes(file)) {
                results = results.concat(walk(fullPath));
            }
        } else {
            if (file.endsWith('.html') || file.endsWith('.css') || file.endsWith('.js')) {
                results.push(fullPath);
            }
        }
    });
    return results;
}

const files = walk(dir);

let modifiedCount = 0;

// Regex to capture the HEAD content and discard the other side
// Format: 
// <<<<<<< HEAD
// [HEAD_CONTENT]
// =======
// [OTHER_CONTENT]
// >>>>>>> [COMMIT_HASH_OR_BRANCH]
const conflictRegex = /<<<<<<< HEAD\r?\n([\s\S]*?)=======\r?\n[\s\S]*?>>>>>>>[^\r\n]*\r?\n?/g;

// Fallback for orphaned markers (like <<<<<<< HEAD or ======= without the others)
const strayHead = /<<<<<<< HEAD\r?\n/g;
const strayEqual = /=======\r?\n/g;
const strayEnd = />>>>>>>[^\r\n]*\r?\n?/g;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // First try full conflict resolution, keeping HEAD (local changes)
    if (content.includes('<<<<<<< HEAD') && content.includes('=======')) {
        content = content.replace(conflictRegex, '$1');
    }
    
    // Fallback: forcefully remove any standalone markers if the regex failed due to malformed conflicts
    if (content.includes('<<<<<<< HEAD')) {
        content = content.replace(strayHead, '');
    }
    if (content.includes('=======')) {
         content = content.replace(strayEqual, '');
    }
    if (content.includes('>>>>>>>')) {
         content = content.replace(strayEnd, '');
    }

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Resolved conflicts in: ${file}`);
        modifiedCount++;
    }
});

console.log(`Cleanup complete! Fixed conflicts in ${modifiedCount} files.`);
