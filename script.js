/* ==========================================================================
   JAVASCRIPT CORE FOR SOUDEH'S 19TH BIRTHDAY WEBSITE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Custom Glow Cursor & Paw Prints ---
  const cursor = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursorFollower');

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    
    gsap.to(cursorFollower, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.2,
      ease: 'power2.out'
    });
  });

  document.addEventListener('click', (e) => {
    createPawPrint(e.clientX, e.clientY);
  });

  function createPawPrint(x, y) {
    const paw = document.createElement('div');
    paw.className = 'paw-print-effect';
    paw.innerHTML = '🐾';
    paw.style.left = `${x}px`;
    paw.style.top = `${y}px`;
    document.body.appendChild(paw);
    setTimeout(() => paw.remove(), 1000);
  }

  // --- 2. Loading Screen Animation ---
  const progressBar = document.getElementById('progressBar');
  const loadingScreen = document.getElementById('loading-screen');
  let progress = 0;

  const loadInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        initHeroAnimations();
      }, 400);
    }
    progressBar.style.width = `${progress}%`;
  }, 150);

  // --- 3. Ambient Canvas Particle Background ---
  const bgCanvas = document.getElementById('bgCanvas');
  const ctx = bgCanvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * bgCanvas.width;
      this.y = Math.random() * bgCanvas.height;
      this.size = Math.random() * 14 + 8;
      this.speedY = Math.random() * 0.8 + 0.2;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.symbols = ['✨', '💖', '🌟', '🐾', '🌸', '☁️'];
      this.symbol = this.symbols[Math.floor(Math.random() * this.symbols.length)];
      this.opacity = Math.random() * 0.6 + 0.2;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < -20) this.reset();
    }
    draw() {
      ctx.globalAlpha = this.opacity;
      ctx.font = `${this.size}px sans-serif`;
      ctx.fillText(this.symbol, this.x, this.y);
    }
  }

  for (let i = 0; i < 35; i++) {
    particles.push(new Particle());
  }

  function animateBg() {
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateBg);
  }
  animateBg();

  // --- 4. Hero Section Animations & Countdown ---
  function initHeroAnimations() {
    gsap.from('.hero-card', {
      duration: 1.2,
      y: 50,
      opacity: 0,
      ease: 'elastic.out(1, 0.6)'
    });
  }

  // Countdown timer from 19
  let count = 19;
  const countdownNumber = document.getElementById('countdownNumber');
  const countdownInterval = setInterval(() => {
    count--;
    if (count <= 0) {
      count = 0;
      clearInterval(countdownInterval);
      countdownNumber.textContent = '🎉 19! 🎉';
      triggerFireworks();
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } else {
      countdownNumber.textContent = count;
    }
  }, 1000);

  document.getElementById('startMagicBtn').addEventListener('click', () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    playMeow();
  });

  // --- 5. About Section: 19 Reasons Generator ---
  const reasonsData = [
    { icon: '💖', title: 'Kind Heart', text: 'You treat everyone around you with warmth and unconditional sweetness.' },
    { icon: '😸', title: 'Cat Admirer', text: 'Your love for cute little cats makes your soul extra adorable.' },
    { icon: '✨', title: 'Sparkling Smile', text: 'Your smile instantly brightens up even the cloudiest room.' },
    { icon: '🌸', title: 'Gentle Energy', text: 'Being around you feels like a peaceful pastel fairytale.' },
    { icon: '🎨', title: 'Creativity', text: 'Your unique perspective brings color to everything you do.' },
    { icon: '🎵', title: 'Sweet Voice', text: 'Your laugh is the softest, most delightful music.' },
    { icon: '🌟', title: 'Ambitious', text: 'You shine bright and constantly reach for your dreams.' },
    { icon: '🦋', title: 'Graceful', text: 'You carry yourself with charm, elegance, and pure beauty.' },
    { icon: '🧁', title: 'Pure Joy', text: 'You bring endless sweetness and laughter into our lives.' },
    { icon: '🌙', title: 'Dreamer', text: 'You see the magic in everyday moments that others miss.' },
    { icon: '🧸', title: 'Comforting', text: 'You are the ultimate safe space and best friend to rely on.' },
    { icon: '👑', title: 'Unique Princess', text: 'There is truly nobody else like you in the entire world.' },
    { icon: '🔮', title: 'Intuitive', text: 'You always know how to make people feel cherished.' },
    { icon: '🎀', title: 'Cute Aesthetic', text: 'Your style and vibe are 100% kawaii excellence.' },
    { icon: '⚡', title: 'Inspirational', text: 'Your strength and resilience constantly inspire us.' },
    { icon: '🌈', title: 'Positive Vibe', text: 'You radiate good energy and spread happy vibes everywhere.' },
    { icon: '🐾', title: 'Soft Soul', text: 'Your compassion for animals and people is boundless.' },
    { icon: '💎', title: 'Precious Gem', text: 'You are rare, valuable, and deeply loved by all.' },
    { icon: '🎉', title: '19 Years of Magic', text: 'Celebrating 19 wonderful years of you being amazing!' }
  ];

  const reasonsGrid = document.getElementById('reasonsGrid');
  reasonsData.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.innerHTML = `
      <span class="reason-number">#${index + 1}</span>
      <div class="reason-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;
    reasonsGrid.appendChild(card);
  });

  // --- 6. Cake Section & Blow Candles ---
  const candlesRow = document.getElementById('candlesRow');
  for (let i = 0; i < 19; i++) {
    const candle = document.createElement('div');
    candle.className = 'candle';
    const flame = document.createElement('div');
    flame.className = 'flame';
    candle.appendChild(flame);
    candlesRow.appendChild(candle);
  }

  const blowBtn = document.getElementById('blowCandlesBtn');
  const wishMessage = document.getElementById('wishMessage');

  blowBtn.addEventListener('click', () => {
    const flames = document.querySelectorAll('.flame');
    playMeow();
    flames.forEach((flame, index) => {
      setTimeout(() => {
        flame.classList.add('off');
        if (index === flames.length - 1) {
          wishMessage.classList.remove('hidden');
          confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
          triggerFireworks();
        }
      }, index * 80);
    });
  });

  // --- 7. Image Slider & Gallery Grid ---
  let currentSlide = 0;
  const sliderWrapper = document.getElementById('sliderWrapper');
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('sliderDots');

  slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = `dot ${idx === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    currentSlide = index;
    sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });
  }

  document.getElementById('sliderNext').addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
  });

  document.getElementById('sliderPrev').addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(currentSlide);
  });

  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
  }, 4000);

  // Lightbox Modal
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  let activeGalleryIndex = 0;

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => {
      activeGalleryIndex = idx;
      const imgSrc = item.querySelector('img').src;
      lightboxImg.src = imgSrc;
      lightboxModal.classList.add('active');
    });
  });

  document.getElementById('lightboxClose').addEventListener('click', () => {
    lightboxModal.classList.remove('active');
  });

  document.getElementById('lightboxNext').addEventListener('click', () => {
    activeGalleryIndex = (activeGalleryIndex + 1) % galleryItems.length;
    lightboxImg.src = galleryItems[activeGalleryIndex].querySelector('img').src;
  });

  document.getElementById('lightboxPrev').addEventListener('click', () => {
    activeGalleryIndex = (activeGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
    lightboxImg.src = galleryItems[activeGalleryIndex].querySelector('img').src;
  });

  // --- 8. Birthday Letter Envelope & Typewriter ---
  const envelope = document.getElementById('envelope');
  const typewriterText = document.getElementById('typewriterText');
  const letterMessage = `To dearest Soudeh,

Happy 19th Birthday! 🎉✨

May your year ahead be filled with infinite joy, purrs, soft pastel dreams, and endless laughter. You bring so much sweetness and magic into the lives of everyone around you.

Keep shining bright, reaching for the stars, and being your wonderfully unique self!

With lots of love & warm hugs,
Happy Birthday Soudeh! ❤️🐾`;

  let letterOpened = false;
  envelope.addEventListener('click', () => {
    if (!letterOpened) {
      envelope.classList.add('open');
      letterOpened = true;
      playMeow();
      typeText(letterMessage, typewriterText);
    }
  });

  function typeText(text, element) {
    element.textContent = '';
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
      }
    }, 35);
  }

  // --- 9. Music Player Logic ---
  const bgMusic = document.getElementById('bgMusic');
  const meowSound = document.getElementById('meowSound');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const vinylRecord = document.getElementById('vinylRecord');
  const volumeSlider = document.getElementById('volumeSlider');

  let isPlaying = false;

  playPauseBtn.addEventListener('click', toggleMusic);

  function toggleMusic() {
    if (isPlaying) {
      bgMusic.pause();
      playIcon.className = 'fas fa-play';
      vinylRecord.classList.remove('playing');
    } else {
      bgMusic.play().catch(() => {});
      playIcon.className = 'fas fa-pause';
      vinylRecord.classList.add('playing');
    }
    isPlaying = !isPlaying;
  }

  volumeSlider.addEventListener('input', (e) => {
    bgMusic.volume = e.target.value;
  });

  function playMeow() {
    meowSound.currentTime = 0;
    meowSound.play().catch(() => {});
  }

  // Auto-play music on first user interaction
  document.body.addEventListener('click', () => {
    if (!isPlaying && bgMusic.paused) {
      toggleMusic();
    }
  }, { once: true });

  // --- 10. Mini Canvas Game (Cat Catching 19 Cakes) ---
  const gameCanvas = document.getElementById('gameCanvas');
  const gCtx = gameCanvas.getContext('2d');
  const gameScoreEl = document.getElementById('gameScore');

  let score = 0;
  let cat = { x: 280, y: 180, size: 32, speed: 5 };
  let cakes = [];
  let keys = {};

  function spawnCake() {
    return {
      x: Math.random() * (gameCanvas.width - 30) + 15,
      y: Math.random() * (gameCanvas.height - 30) + 15,
      size: 24
    };
  }

  for (let i = 0; i < 3; i++) {
    cakes.push(spawnCake());
  }

  window.addEventListener('keydown', e => keys[e.key] = true);
  window.addEventListener('keyup', e => keys[e.key] = false);

  // Mobile controls
  document.getElementById('btnLeft').addEventListener('click', () => cat.x -= 20);
  document.getElementById('btnRight').addEventListener('click', () => cat.x += 20);
  document.getElementById('btnUp').addEventListener('click', () => cat.y -= 20);
  document.getElementById('btnDown').addEventListener('click', () => cat.y += 20);

  function updateGame() {
    if (keys['ArrowLeft'] || keys['a']) cat.x -= cat.speed;
    if (keys['ArrowRight'] || keys['d']) cat.x += cat.speed;
    if (keys['ArrowUp'] || keys['w']) cat.y -= cat.speed;
    if (keys['ArrowDown'] || keys['s']) cat.y += cat.speed;

    // Boundaries
    cat.x = Math.max(0, Math.min(gameCanvas.width - cat.size, cat.x));
    cat.y = Math.max(0, Math.min(gameCanvas.height - cat.size, cat.y));

    // Collision check
    cakes.forEach((cake, index) => {
      const dist = Math.hypot((cat.x + cat.size/2) - cake.x, (cat.y + cat.size/2) - cake.y);
      if (dist < cat.size / 2 + cake.size / 2) {
        score++;
        gameScoreEl.textContent = score;
        playMeow();
        cakes[index] = spawnCake();

        if (score >= 19) {
          confetti({ particleCount: 200, spread: 100 });
          document.getElementById('secretModal').classList.add('active');
        }
      }
    });
  }

  function drawGame() {
    gCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

    // Draw Cat
    gCtx.font = '32px sans-serif';
    gCtx.fillText('🐱', cat.x, cat.y + cat.size);

    // Draw Cakes
    cakes.forEach(cake => {
      gCtx.font = '24px sans-serif';
      gCtx.fillText('🎂', cake.x - 12, cake.y + 12);
    });
  }

  function gameLoop() {
    updateGame();
    drawGame();
    requestAnimationFrame(gameLoop);
  }
  gameLoop();

  document.getElementById('restartGameBtn').addEventListener('click', () => {
    score = 0;
    gameScoreEl.textContent = score;
    cat.x = 280;
    cat.y = 180;
  });

  // --- 11. Secret Gift & Surprise Button ---
  let secretClicks = 19;
  const secretWidget = document.getElementById('secretCatWidget');
  const catClickBadge = document.getElementById('catClickBadge');

  secretWidget.addEventListener('click', () => {
    secretClicks--;
    playMeow();
    if (secretClicks <= 0) {
      catClickBadge.textContent = '0';
      document.getElementById('secretModal').classList.add('active');
      confetti({ particleCount: 200, spread: 100 });
      secretClicks = 19;
    } else {
      catClickBadge.textContent = secretClicks;
    }
  });

  document.getElementById('secretModalClose').addEventListener('click', () => {
    document.getElementById('secretModal').classList.remove('active');
  });

  document.getElementById('secretModalClaimBtn').addEventListener('click', () => {
    document.getElementById('secretModal').classList.remove('active');
    triggerFireworks();
  });

  document.getElementById('surpriseBtn').addEventListener('click', () => {
    playMeow();
    confetti({ particleCount: 250, spread: 120, origin: { y: 0.5 } });
    triggerFireworks();
    catRain();
  });

  function catRain() {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const cat = document.createElement('div');
        cat.innerHTML = '🐱';
        cat.style.position = 'fixed';
        cat.style.left = `${Math.random() * 100}vw`;
        cat.style.top = '-50px';
        cat.style.fontSize = `${Math.random() * 20 + 25}px`;
        cat.style.zIndex = '99999';
        cat.style.transition = 'transform 3s linear, opacity 3s linear';
        document.body.appendChild(cat);

        setTimeout(() => {
          cat.style.transform = `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;
          cat.style.opacity = '0';
        }, 50);

        setTimeout(() => cat.remove(), 3200);
      }, i * 150);
    }
  }

  function triggerFireworks() {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  }

});
