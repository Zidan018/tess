const fs = require('fs');
const path = require('path');

const stylePath = path.join(__dirname, 'style.css');
let styleContent = fs.readFileSync(stylePath, 'utf8');

// 1. Shift logo to the left by increasing max-width of nav-container
const oldNavContainer = `.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}`;
const newNavContainer = `.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1350px;
  margin: 0 auto;
  padding: 0 30px;
}`;

styleContent = styleContent.replace(oldNavContainer, newNavContainer);

// 2. Center nav-links and equalize font size
const oldNavLinks = `.nav-links {
  display: flex;
  gap: 30px;
  align-items: center;
}`;
const newNavLinks = `.nav-links {
  display: flex;
  gap: 30px;
  align-items: center;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}`;

styleContent = styleContent.replace(oldNavLinks, newNavLinks);

// 3. Make btn-nav 1.05rem to match nav-links
const oldBtnNav = `.btn-nav {
  padding: 10px 24px;
  font-size: 1rem;
}`;
const newBtnNav = `.btn-nav {
  padding: 10px 24px;
  font-size: 1.05rem;
}`;

styleContent = styleContent.replace(oldBtnNav, newBtnNav);

// 4. Fix mobile nav-links so it doesn't stay centered
const oldMobileNav = `  .navbar.menu-open .nav-links {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;`;
const newMobileNav = `  .navbar.menu-open .nav-links {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    transform: none; /* Reset desktop centering */
    width: 100%;`;

styleContent = styleContent.replace(oldMobileNav, newMobileNav);

fs.writeFileSync(stylePath, styleContent, 'utf8');
console.log('Updated style.css successfully.');
