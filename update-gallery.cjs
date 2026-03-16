const fs = require('fs');

const path = 'dokumentasi.html';
let content = fs.readFileSync(path, 'utf8');

// Generate the 31 photos
let galleryHtml = '';
for (let i = 1; i <= 31; i++) {
    galleryHtml += `
            <!-- Foto ${i} -->
            <div style="border-radius:12px; overflow:hidden; box-shadow:0 4px 15px rgba(0,0,0,0.05); transition:transform 0.3s; position:relative; aspect-ratio:4/3;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
                <img src="./aset/sd${i}.jpeg" alt="Dokumentasi ${i}" style="width:100%; height:100%; object-fit:cover; display:block;" onerror="this.src='./aset/logo.png'">
            </div>`;
}

// Replace the current gallery
// Target is inside <div class="gallery-grid" ... > and ends before </div> right after it
const startMarker = '<div class="gallery-grid" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap:20px; margin-top:10px;">';
const endMarker = '</div>\n\n    </div>\n</section>';

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
    const updatedContent = content.substring(0, startIndex + startMarker.length) + galleryHtml + '\n\n        ' + content.substring(endIndex);
    fs.writeFileSync(path, updatedContent, 'utf8');
    console.log('Gallery successfully expanded to 31 photos.');
} else {
    console.error('Could not find gallery markers');
}
