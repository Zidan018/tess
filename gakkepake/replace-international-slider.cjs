const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf8');

const newSliderHtml = `<header class="hero slider-container" id="hero-slider">
    <!-- Slide: Bromo (Domestik) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Gunung Bromo">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🏔️ Paket Domestik</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Gunung Bromo</h1>
        <p class="fade-in-up delay-2">Saksikan sunrise spektakuler di atas lautan awan Bromo yang menakjubkan.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./bromo.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>
    <!-- Slide: Bali (Domestik) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Pulau Bali">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🌴 Paket Domestik</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Pulau Bali</h1>
        <p class="fade-in-up delay-2">Rasakan pesona pantai, pura suci, dan budaya memukau di Pulau Dewata.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./bali.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>
    <!-- Slide: Yogyakarta (Domestik) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Yogyakarta">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🏛️ Paket Domestik</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Yogyakarta</h1>
        <p class="fade-in-up delay-2">Kota budaya dengan Candi Borobudur, Malioboro, dan pesona klasik Jawa.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./yogyakarta.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>
    <!-- Slide: Bandung (Domestik) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Bandung">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🍃 Paket Domestik</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Bandung</h1>
        <p class="fade-in-up delay-2">Nikmati udara sejuk, kawah putih yang indah, dan wisata alam memukau.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./bandung.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>
    <!-- Slide: Jepang (Internasional) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Jepang">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🌸 Paket Internasional</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Jepang</h1>
        <p class="fade-in-up delay-2">Nikmati musim sakura, kuil kuno Tokyo, dan kuliner khas Jepang yang autentik.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./japan.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>
    <!-- Slide: Korea (Internasional) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Korea">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">💖 Paket Internasional</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Korea</h1>
        <p class="fade-in-up delay-2">Negeri K-Pop dan K-Drama dengan Gyeongbokgung, Nami Island, dan kuliner autentik.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./korea.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>
    <!-- Slide: Open Trip 3 Negara (Internasional) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Open Trip 3 Negara">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🌍 Paket Internasional</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Open Trip 3 Negara</h1>
        <p class="fade-in-up delay-2">Jelajah 3 negara Asia dalam satu paket Open Trip terjadwal dengan harga terbaik.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./open-trip-3-negara.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>

    <!-- Controls -->
    <button class="slider-btn prev-btn" aria-label="Previous slide">❮</button>
    <button class="slider-btn next-btn" aria-label="Next slide">❯</button>
    <div class="slider-dots">
      <!-- Dots will be dynamically generated by JS -->
    </div>
  </header>`;

const indexRegex = /<header class="hero slider-container" id="hero-slider">[\s\S]*?<\/header>/;
indexContent = indexContent.replace(indexRegex, newSliderHtml);
fs.writeFileSync(indexPath, indexContent, 'utf8');
console.log('Updated index.html slider slides.');
