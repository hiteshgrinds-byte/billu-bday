(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Media Manifest (20 unique photos + 8 unique videos)
  // ---------------------------------------------------------------------------
  const PHOTOS = [
    { file: 'WhatsApp Image 2026-12-03 at 6.16.47 PM.jpeg', caption: 'Softest little moments ♡' },
    { file: 'WhatsApp Image 2026-12-03 at 6.21.54 PM.jpeg', caption: 'My whole heart' },
    { file: 'WhatsApp Image 2026-12-03 at 6.21.59 PM.jpeg', caption: 'Together is my favorite' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.46 PM.jpeg', caption: 'Stealing my heart daily' },
    { file: 'WhatsApp Image 2026-12-03 at 6.21.47 PM.jpeg', caption: 'The prettiest view ♡' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.47 PM (1).jpeg', caption: 'Written in the stars ✨' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.47 PM (2).jpeg', caption: 'Effortlessly gorgeous' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.48 PM.jpeg', caption: 'Purest joy with you' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.48 PM (1).jpeg', caption: 'My forever person' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.49 PM.jpeg', caption: 'Magic in every frame' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.49 PM (1).jpeg', caption: 'Cutest angel on earth' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.49 PM (2).jpeg', caption: 'Home is wherever you are' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.50 PM.jpeg', caption: 'My favorite daydream' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.50 PM (1).jpeg', caption: 'Glowing & radiant' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.50 PM (2).jpeg', caption: 'Just us, always ♡' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.51 PM.jpeg', caption: 'My sweetest blessing' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.51 PM (1).jpeg', caption: 'Falling for you again' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.51 PM (2).jpeg', caption: 'Adorable beyond words' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.52 PM.jpeg', caption: 'Held close forever' },
    { file: 'WhatsApp Image 2026-12-03 at 6.16.52 PM (1).jpeg', caption: 'Happy Dec 5th, love 🎂' }
  ];

  const VIDEOS = [
    { file: 'WhatsApp Video 2026-12-03 at 6.16.52 PM.mp4', caption: 'My favorite little clip ♡' },
    { file: 'WhatsApp Video 2026-12-03 at 6.16.53 PM.mp4', caption: 'Laughter I never want to lose' },
    { file: 'WhatsApp Video 2026-12-03 at 6.16.53 PM (1).mp4', caption: 'Pure magic with you' },
    { file: 'WhatsApp Video 2026-12-03 at 6.16.54 PM.mp4', caption: 'Cutie pie energy ✨' },
    { file: 'WhatsApp Video 2026-12-03 at 6.16.54 PM (1).mp4', caption: 'Best moments together' },
    { file: 'WhatsApp Video 2026-12-03 at 6.16.54 PM (2).mp4', caption: 'Always making me smile' },
    { file: 'WhatsApp Video 2026-12-03 at 6.16.55 PM.mp4', caption: 'Soulmate vibes 💖' },
    { file: 'WhatsApp Video 2026-12-03 at 6.21.41 PM.mp4', caption: 'Forever & always ♡' }
  ];

  const LOVE_NOTES = [
    'Your smile has a way of turning my whole day into sunshine.',
    'Even on ordinary days, being with you feels like my favorite memory.',
    'I fall in love with your laugh all over again every single time.',
    'You are the cutest, kindest, most magical soul I have ever known.',
    'December 5th will forever be my favorite day on the calendar.',
    'No matter where we go, as long as I have your hand, I am home.',
    'You make loving you the easiest thing in the entire world.'
  ];

  const assetUrl = (filename) => `assets/${encodeURIComponent(filename)}`;

  // ---------------------------------------------------------------------------
  // Envelope Opening Gate
  // ---------------------------------------------------------------------------
  const gate = document.getElementById('envelope-gate');
  const openBtn = document.getElementById('open-envelope-btn');
  const mainContent = document.getElementById('main-content');

  openBtn.addEventListener('click', () => {
    openBtn.classList.add('opened');
    spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 18);

    setTimeout(() => {
      gate.classList.add('fade-out');
      setTimeout(() => {
        gate.classList.add('hidden');
        mainContent.classList.remove('hidden');
        mainContent.removeAttribute('aria-hidden');
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 550);
    }, 650);
  });

  // ---------------------------------------------------------------------------
  // Live Countdown to December 5th
  // ---------------------------------------------------------------------------
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdLabel = document.getElementById('countdown-label');
  const cdGrid = document.getElementById('countdown-grid');
  const todayBanner = document.getElementById('birthday-today-banner');

  function updateCountdown() {
    const now = new Date();
    const month = now.getMonth(); // 0-indexed: 11 = December
    const date = now.getDate();

    if (month === 11 && date === 5) {
      cdLabel.textContent = 'It is December 5th!';
      cdGrid.classList.add('hidden');
      todayBanner.classList.remove('hidden');
      return;
    }

    let targetYear = now.getFullYear();
    if (month === 11 && date > 5) {
      targetYear += 1;
    }
    const target = new Date(targetYear, 11, 5, 0, 0, 0);
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(2, '0');
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMins.textContent = String(mins).padStart(2, '0');
    cdSecs.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ---------------------------------------------------------------------------
  // Kiss Counter
  // ---------------------------------------------------------------------------
  const kissBtn = document.getElementById('kiss-btn');
  const kissCountEl = document.getElementById('kiss-count');
  let kisses = 0;

  kissBtn.addEventListener('click', (e) => {
    kisses += 1;
    kissCountEl.textContent = kisses;
    const rect = kissBtn.getBoundingClientRect();
    spawnFloatingEmoji(rect.left + rect.width / 2, rect.top, ['😘', '💖', '💋', '💕'][kisses % 4]);
  });

  // ---------------------------------------------------------------------------
  // Love Jar Notes
  // ---------------------------------------------------------------------------
  const loveNoteText = document.getElementById('love-note-text');
  const nextNoteBtn = document.getElementById('next-note-btn');
  let noteIndex = 0;

  nextNoteBtn.addEventListener('click', (e) => {
    noteIndex = (noteIndex + 1) % LOVE_NOTES.length;
    loveNoteText.style.opacity = '0';
    setTimeout(() => {
      loveNoteText.textContent = LOVE_NOTES[noteIndex];
      loveNoteText.style.opacity = '1';
    }, 180);
    const rect = nextNoteBtn.getBoundingClientRect();
    spawnFloatingEmoji(rect.left + rect.width / 2, rect.top, '💌');
  });

  // ---------------------------------------------------------------------------
  // Render Videos Carousel
  // ---------------------------------------------------------------------------
  const videoCarousel = document.getElementById('video-carousel');

  VIDEOS.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'video-card';

    const frame = document.createElement('div');
    frame.className = 'video-frame';

    const video = document.createElement('video');
    video.src = assetUrl(item.file);
    video.playsInline = true;
    video.preload = 'metadata';
    video.loop = true;

    const overlay = document.createElement('div');
    overlay.className = 'video-play-overlay';
    overlay.innerHTML = '<div class="play-circle">▶</div>';

    frame.addEventListener('click', () => {
      if (video.paused) {
        // Pause all other videos
        document.querySelectorAll('.video-frame video').forEach((v) => {
          if (v !== video && !v.paused) {
            v.pause();
            v.closest('.video-card')?.classList.remove('playing');
          }
        });
        video.play().catch(() => {});
        card.classList.add('playing');
      } else {
        video.pause();
        card.classList.remove('playing');
      }
    });

    frame.appendChild(video);
    frame.appendChild(overlay);

    const caption = document.createElement('p');
    caption.className = 'video-caption';
    caption.textContent = item.caption;

    card.appendChild(frame);
    card.appendChild(caption);
    videoCarousel.appendChild(card);
  });

  // ---------------------------------------------------------------------------
  // Render Polaroid Photo Grid + Lightbox
  // ---------------------------------------------------------------------------
  const polaroidGrid = document.getElementById('polaroid-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentPhotoIdx = 0;

  function openLightbox(idx) {
    currentPhotoIdx = idx;
    updateLightboxView();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function updateLightboxView() {
    const item = PHOTOS[currentPhotoIdx];
    lightboxImg.src = assetUrl(item.file);
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentPhotoIdx + 1} / ${PHOTOS.length}`;
  }

  function showPrevPhoto() {
    currentPhotoIdx = (currentPhotoIdx - 1 + PHOTOS.length) % PHOTOS.length;
    updateLightboxView();
  }

  function showNextPhoto() {
    currentPhotoIdx = (currentPhotoIdx + 1) % PHOTOS.length;
    updateLightboxView();
  }

  PHOTOS.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'polaroid-card';
    btn.setAttribute('aria-label', `Open photo: ${item.caption}`);

    const imgWrap = document.createElement('div');
    imgWrap.className = 'polaroid-img-wrap';

    const img = document.createElement('img');
    img.src = assetUrl(item.file);
    img.alt = item.caption;
    img.loading = 'lazy';

    const label = document.createElement('p');
    label.className = 'polaroid-label';
    label.textContent = item.caption;

    imgWrap.appendChild(img);
    btn.appendChild(imgWrap);
    btn.appendChild(label);
    btn.addEventListener('click', () => openLightbox(idx));

    polaroidGrid.appendChild(btn);
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', showPrevPhoto);
  lightboxNext.addEventListener('click', showNextPhoto);

  // Touch swipe inside lightbox
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) showPrevPhoto();
      else showNextPhoto();
    }
  }, { passive: true });

  // ---------------------------------------------------------------------------
  // Interactive Birthday Cake + Happy Birthday Music Box
  // ---------------------------------------------------------------------------
  const cakeTrigger = document.getElementById('cake-trigger');
  const cakeFlames = document.getElementById('cake-flames');
  const cakeStatus = document.getElementById('cake-status');
  let candlesBlown = false;
  let audioCtx = null;
  let activeNoteTimers = [];

  function stopBirthdayMusic() {
    activeNoteTimers.forEach((id) => clearTimeout(id));
    activeNoteTimers = [];
    if (audioCtx && audioCtx.state !== 'closed') {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  function playHappyBirthday() {
    stopBirthdayMusic();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }

    // Happy Birthday melody in C major (frequencies in Hz, durations in beats)
    const melody = [
      [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [523.25, 1], [493.88, 2],
      [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [587.33, 1], [523.25, 2],
      [392.0, 0.75], [392.0, 0.25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440.0, 1.5],
      [698.46, 0.75], [698.46, 0.25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2.2]
    ];

    const beatSec = 0.42;
    let timeOffset = 0.05;

    melody.forEach(([freq, beats]) => {
      const duration = beats * beatSec;
      const startAt = audioCtx.currentTime + timeOffset;

      const osc = audioCtx.createOscillator();
      const harmonic = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startAt);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, startAt);

      const harmonicGain = audioCtx.createGain();
      harmonicGain.gain.setValueAtTime(0.08, startAt);

      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.linearRampToValueAtTime(0.24, startAt + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration * 0.95);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(startAt);
      harmonic.start(startAt);
      osc.stop(startAt + duration);
      harmonic.stop(startAt + duration);

      timeOffset += duration;
    });
  }

  function toggleCandles() {
    if (!candlesBlown) {
      candlesBlown = true;
      cakeFlames.classList.add('blown-out');
      cakeStatus.textContent = 'Yay! May all your wishes come true, Jiya! 🎵🎂💖';
      const rect = cakeTrigger.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + 40, 22);
      playHappyBirthday();
    } else {
      candlesBlown = false;
      cakeFlames.classList.remove('blown-out');
      cakeStatus.textContent = 'Tap the cake to blow out the candles & make a wish ✨';
      stopBirthdayMusic();
    }
  }

  cakeTrigger.addEventListener('click', toggleCandles);
  cakeTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCandles();
    }
  });

  // ---------------------------------------------------------------------------
  // Floating Emoji Popups & Ambient Petals Canvas
  // ---------------------------------------------------------------------------
  function spawnFloatingEmoji(x, y, emoji) {
    const el = document.createElement('span');
    el.className = 'floating-pop';
    el.textContent = emoji;
    el.style.left = `${x - 12}px`;
    el.style.top = `${y - 12}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  function spawnBurst(cx, cy, count) {
    const emojis = ['💖', '🌸', '✨', '💕', '🎂', '♡'];
    for (let i = 0; i < count; i += 1) {
      setTimeout(() => {
        const offsetX = (Math.random() - 0.5) * 160;
        const offsetY = (Math.random() - 0.5) * 90;
        spawnFloatingEmoji(cx + offsetX, cy + offsetY, emojis[i % emojis.length]);
      }, i * 35);
    }
  }

  // Gentle falling rose petals
  const canvas = document.getElementById('petal-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const petals = Array.from({ length: 16 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 4 + Math.random() * 5,
    speedY: 0.4 + Math.random() * 0.7,
    speedX: (Math.random() - 0.5) * 0.45,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    alpha: 0.28 + Math.random() * 0.35
  }));

  function animatePetals() {
    ctx.clearRect(0, 0, width, height);
    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.3;
      p.angle += p.spin;

      if (p.y > height + 15) {
        p.y = -15;
        p.x = Math.random() * width;
      }
      if (p.x > width + 15) p.x = -15;
      if (p.x < -15) p.x = width + 15;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = '#ff9ebb';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(animatePetals);
  }
  animatePetals();
})();
