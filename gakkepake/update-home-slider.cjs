const fs = require('fs');
const path = require('path');

// 1. UPDATE index.html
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
    <!-- Slide: Dubai (Internasional) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Dubai">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🌆 Paket Internasional</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Dubai</h1>
        <p class="fade-in-up delay-2">Kota futuristik dengan Burj Khalifa, desert safari, dan belanja mewah kelas dunia.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./dubai.html" class="btn-primary">Lihat Paket</a>
          <a href="https://wa.me/6281252909674" class="btn-secondary">Pesan Sekarang</a>
        </div>
      </div>
    </div>
    <!-- Slide: Turki (Internasional) -->
    <div class="slide">
      <img class="hero-bg" src="aset/tes.jpg" alt="Turki">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge fade-in-up">🎈 Paket Internasional</span>
        <h1 class="fade-in-up delay-1">Paket Tour<br>Turki</h1>
        <p class="fade-in-up delay-2">Jembatan Eropa dan Asia, nikmati balon udara Cappadocia yang menakjubkan.</p>
        <div class="hero-buttons fade-in-up delay-3">
          <a href="./turki.html" class="btn-primary">Lihat Paket</a>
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


// 2. UPDATE main.js to randomize slider and generate dots
const mainPath = path.join(__dirname, 'main.js');
let mainContent = fs.readFileSync(mainPath, 'utf8');

// Replace the Hero Slider Logic section
const heroSliderLogicRegex = /\/\/ Hero Slider Logic[\s\S]*?\/\/ ── Overview Mini Slider/m;

const newSliderLogic = `// Hero Slider Logic
  const sliderContainer = document.querySelector('#hero-slider');
  const sliderDotsContainer = document.querySelector('.slider-dots');
  
  if (sliderContainer && sliderDotsContainer) {
    // 1. Get all slides and randomize them
    let slidesArray = Array.from(sliderContainer.querySelectorAll('.slide'));
    
    // Shuffle array (Fisher-Yates)
    for (let i = slidesArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slidesArray[i], slidesArray[j]] = [slidesArray[j], slidesArray[i]];
    }
    
    // Remove old slides
    slidesArray.forEach(slide => slide.remove());
    
    // Append in new order
    const nextBtnEl = sliderContainer.querySelector('.next-btn');
    slidesArray.forEach(slide => {
      // Insert before the controls
      sliderContainer.insertBefore(slide, sliderContainer.querySelector('.slider-btn'));
    });
    
    // 2. Generate dots
    sliderDotsContainer.innerHTML = '';
    slidesArray.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.className = 'dot';
      sliderDotsContainer.appendChild(dot);
    });

    // 3. Initialize slider
    const slides = document.querySelectorAll('#hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    let slideInterval;

    if (slides.length > 0) {
      // Set first active
      slides[0].classList.add('active');
      if(dots[0]) dots[0].classList.add('active');

      const nextSlide = () => {
        slides[currentSlide].classList.remove('active');
        if(dots[currentSlide]) dots[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
        if(dots[currentSlide]) dots[currentSlide].classList.add('active');
      };

      const prevSlideFn = () => {
        slides[currentSlide].classList.remove('active');
        if(dots[currentSlide]) dots[currentSlide].classList.remove('active');
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        if(dots[currentSlide]) dots[currentSlide].classList.add('active');
      };

      const resetInterval = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
      };

      if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
      if (prevBtn) prevBtn.addEventListener('click', () => { prevSlideFn(); resetInterval(); });

      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          slides[currentSlide].classList.remove('active');
          if(dots[currentSlide]) dots[currentSlide].classList.remove('active');
          currentSlide = index;
          slides[currentSlide].classList.add('active');
          if(dots[currentSlide]) dots[currentSlide].classList.add('active');
          resetInterval();
        });
      });

      slideInterval = setInterval(nextSlide, 5000);
    }
  }

  // ── Overview Mini Slider`;

mainContent = mainContent.replace(heroSliderLogicRegex, newSliderLogic);
fs.writeFileSync(mainPath, mainContent, 'utf8');
console.log('Updated main.js to randomize slider.');
