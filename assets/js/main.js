/* ==========================================================================
   MUHAMMED ASHIQ & AISH — WEDDING INVITATION INTERACTIONS
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Customize your wedding songs here.
   * Drop your own MP3/WAV file into `assets/music/` and update `src`.
   */
  const MUSIC_TRACKS = [
  {
    id: 'maula',
    title: 'maula',
    src: 'maula.mp3'
  }
];

  /**
   * Wedding target time: 30 December 2026, 11:00 AM IST (Asia/Kolkata, UTC+05:30)
   */
  const WEDDING_TARGET_MS = new Date('2026-12-30T11:00:00+05:30').getTime();
  const WEDDING_DAY_END_MS = new Date('2026-12-30T23:59:59+05:30').getTime();

  /* ------------------------------------------------------------------------
     1. NAVIGATION & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 36);
  }

  function closeMobileNav() {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const willOpen = !navMenu.classList.contains('is-open');
      navMenu.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileNav();
    });
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Scroll reveal animations
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));

    // Active section highlight in navigation
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     2. BACKGROUND MUSIC CONTROLLER (UNLOCKS ONLY AFTER SCRATCHING)
     ------------------------------------------------------------------------ */
  const musicDock = document.getElementById('music-dock');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicStatusText = document.getElementById('music-status-text');
  const musicSelectorWrap = document.getElementById('music-selector-wrap');
  const musicSelect = document.getElementById('music-select');
  const musicUnlockBanner = document.getElementById('music-unlock-banner');
  const unlockTrackPills = document.getElementById('unlock-track-pills');
  const bgAudio = document.getElementById('bg-audio');

  let musicUnlocked = false;
  let isPlaying = false;
  let activeTrackId = MUSIC_TRACKS[0].id;

  function getTrackById(id) {
    return MUSIC_TRACKS.find((t) => t.id === id) || MUSIC_TRACKS[0];
  }

  function syncTrackSelectors() {
    if (musicSelect) {
      musicSelect.value = activeTrackId;
    }
    if (unlockTrackPills) {
      const pills = unlockTrackPills.querySelectorAll('.track-pill');
      pills.forEach((pill) => {
        pill.classList.toggle('active', pill.dataset.trackId === activeTrackId);
      });
    }
  }

  function updateMusicUI() {
    if (!musicDock || !musicStatusText || !musicToggleBtn) return;

    if (!musicUnlocked) {
      musicDock.classList.add('is-locked');
      musicDock.classList.remove('is-playing');
      musicStatusText.textContent = 'Scratch Card to Unlock Music';
      musicToggleBtn.setAttribute('aria-label', 'Scratch invitation card to unlock background music');
      return;
    }

    musicDock.classList.remove('is-locked');
    musicDock.classList.toggle('is-playing', isPlaying);
    const track = getTrackById(activeTrackId);

    if (isPlaying) {
      musicStatusText.textContent = `Playing: ${track.title} (Pause)`;
      musicToggleBtn.setAttribute('aria-label', `Pause ${track.title}`);
    } else {
      musicStatusText.textContent = `Paused: ${track.title} (Play)`;
      musicToggleBtn.setAttribute('aria-label', `Play ${track.title}`);
    }
  }

  function loadAndPlayTrack(trackId, shouldPlay = true) {
    if (!bgAudio) return;
    const track = getTrackById(trackId);
    const sourceChanged = !bgAudio.getAttribute('src') || bgAudio.getAttribute('src') !== track.src;
    activeTrackId = track.id;

    if (sourceChanged) {
      bgAudio.src = track.src;
      bgAudio.volume = 0.65;
    }

    syncTrackSelectors();
    updateMusicUI();

    if (shouldPlay) {
      const playPromise = bgAudio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            isPlaying = true;
            updateMusicUI();
          })
          .catch(() => {
            isPlaying = false;
            updateMusicUI();
          });
      } else {
        isPlaying = true;
        updateMusicUI();
      }
    } else {
      bgAudio.pause();
      isPlaying = false;
      updateMusicUI();
    }
  }

  function populateTrackControls() {
    if (musicSelect) {
      musicSelect.innerHTML = '';
      MUSIC_TRACKS.forEach((track) => {
        const option = document.createElement('option');
        option.value = track.id;
        option.textContent = track.title;
        musicSelect.appendChild(option);
      });
    }

    if (unlockTrackPills) {
      unlockTrackPills.innerHTML = '';
      MUSIC_TRACKS.forEach((track) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'track-pill';
        btn.dataset.trackId = track.id;
        btn.textContent = track.title;
        btn.addEventListener('click', () => {
          if (!musicUnlocked) return;
          loadAndPlayTrack(track.id, true);
        });
        unlockTrackPills.appendChild(btn);
      });
    }

    syncTrackSelectors();
  }

  function unlockMusicAfterScratch() {
    if (musicUnlocked) return;
    musicUnlocked = true;

    if (musicSelectorWrap) musicSelectorWrap.hidden = false;
    if (musicUnlockBanner) musicUnlockBanner.hidden = false;

    loadAndPlayTrack(activeTrackId, true);
    updateMusicUI();
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (!musicUnlocked) {
        const scratchSection = document.getElementById('scratch-section');
        if (scratchSection) {
          scratchSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      if (isPlaying) {
        bgAudio.pause();
        isPlaying = false;
        updateMusicUI();
      } else {
        loadAndPlayTrack(activeTrackId, true);
      }
    });
  }

  if (musicSelect) {
    musicSelect.addEventListener('change', (e) => {
      if (!musicUnlocked) return;
      loadAndPlayTrack(e.target.value, true);
    });
  }

  if (bgAudio) {
    bgAudio.addEventListener('play', () => {
      isPlaying = true;
      updateMusicUI();
    });
    bgAudio.addEventListener('pause', () => {
      isPlaying = false;
      updateMusicUI();
    });
  }

  populateTrackControls();
  updateMusicUI();

  /* ------------------------------------------------------------------------
     3. SCRATCH-TO-REVEAL INTERACTIVE CARD
     ------------------------------------------------------------------------ */
  const scratchWrapper = document.getElementById('scratch-card-wrapper');
  const scratchCanvas = document.getElementById('scratch-canvas');
  const scratchStatus = document.getElementById('scratch-status');
  const scratchRevealBtn = document.getElementById('scratch-reveal-btn');
  const scratchResetBtn = document.getElementById('scratch-reset-btn');

  if (scratchWrapper && scratchCanvas) {
    const ctx = scratchCanvas.getContext('2d', { willReadFrequently: true });
    let isDrawing = false;
    let isRevealed = false;
    let lastPoint = null;
    let checkCounter = 0;
    let canvasWidth = 0;
    let canvasHeight = 0;

    function drawGoldFoil() {
      const rect = scratchWrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = Math.max(280, Math.round(rect.width));
      canvasHeight = Math.max(320, Math.round(rect.height));

      scratchCanvas.width = canvasWidth * dpr;
      scratchCanvas.height = canvasHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rich antique gold metallic foil base
      const grad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
      grad.addColorStop(0, '#c69738');
      grad.addColorStop(0.28, '#f0d58c');
      grad.addColorStop(0.55, '#b8862b');
      grad.addColorStop(0.8, '#f5dea0');
      grad.addColorStop(1, '#9e7020');

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Subtle Islamic diamond lattice overlay on foil
      ctx.strokeStyle = 'rgba(72, 18, 28, 0.14)';
      ctx.lineWidth = 1;
      const step = 34;
      for (let y = -step; y < canvasHeight + step; y += step) {
        for (let x = -step; x < canvasWidth + step; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, y - step / 2);
          ctx.lineTo(x + step / 2, y);
          ctx.lineTo(x, y + step / 2);
          ctx.lineTo(x - step / 2, y);
          ctx.closePath();
          ctx.stroke();
        }
      }

      // Inner decorative gold border
      ctx.strokeStyle = 'rgba(65, 11, 26, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 14, canvasWidth - 28, canvasHeight - 28);

      ctx.strokeStyle = 'rgba(255, 248, 224, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(20, 20, canvasWidth - 40, canvasHeight - 40);

      // Center embossed seal
      const cx = canvasWidth / 2;
      const cy = canvasHeight / 2;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy - 22, 42, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(62, 10, 25, 0.88)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#f8e6b4';
      ctx.stroke();

      ctx.fillStyle = '#f8e6b4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 20px "Cinzel Decorative", Georgia, serif';
      ctx.fillText('M & A', cx, cy - 21);

      ctx.fillStyle = '#3c0816';
      ctx.font = '700 18px "Cinzel Decorative", Georgia, serif';
      ctx.fillText('SCRATCH TO REVEAL', cx, cy + 44);

      ctx.fillStyle = 'rgba(60, 8, 22, 0.82)';
      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Drag with mouse or finger • Unlocks wedding music', cx, cy + 72);
      ctx.restore();
    }

    function getPointerPosition(event) {
      const rect = scratchCanvas.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      };
    }

    function eraseAt(fromPoint, toPoint) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 44;

      ctx.beginPath();
      ctx.moveTo(fromPoint.x, fromPoint.y);
      ctx.lineTo(toPoint.x, toPoint.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(toPoint.x, toPoint.y, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function computeScratchedPercent() {
      const pixels = ctx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
      let transparentSamples = 0;
      let totalSamples = 0;

      // Sample every 16th pixel (stride of 64 bytes) for smooth performance
      for (let i = 3; i < pixels.length; i += 64) {
        totalSamples++;
        if (pixels[i] < 128) transparentSamples++;
      }

      if (totalSamples === 0) return 0;
      return Math.round((transparentSamples / totalSamples) * 100);
    }

    function revealInvitationCard() {
      if (isRevealed) return;
      isRevealed = true;
      isDrawing = false;
      scratchCanvas.classList.add('is-revealed');
      if (scratchStatus) {
        scratchStatus.textContent = '100% revealed • Invitation uncovered & music unlocked!';
      }
      unlockMusicAfterScratch();
    }

    function resetScratchCard() {
      isRevealed = false;
      isDrawing = false;
      lastPoint = null;
      scratchCanvas.classList.remove('is-revealed');
      drawGoldFoil();
      if (scratchStatus) {
        scratchStatus.textContent = '0% revealed • Scratch the gold card above';
      }
    }

    scratchCanvas.addEventListener('pointerdown', (e) => {
      if (isRevealed) return;
      e.preventDefault();
      try {
        scratchCanvas.setPointerCapture(e.pointerId);
      } catch (_) {
        // Ignore when pointer capture is unsupported or synthetic
      }
      isDrawing = true;
      const point = getPointerPosition(e);
      lastPoint = point;
      eraseAt(point, point);
    });

    scratchCanvas.addEventListener('pointermove', (e) => {
      if (!isDrawing || isRevealed) return;
      e.preventDefault();
      const point = getPointerPosition(e);
      eraseAt(lastPoint || point, point);
      lastPoint = point;

      checkCounter++;
      if (checkCounter % 5 === 0) {
        const pct = computeScratchedPercent();
        if (scratchStatus) {
          scratchStatus.textContent = `${Math.min(pct, 100)}% revealed • Keep scratching...`;
        }
        if (pct >= 42) {
          revealInvitationCard();
        }
      }
    });

    function stopDrawing() {
      if (!isDrawing || isRevealed) {
        isDrawing = false;
        return;
      }
      isDrawing = false;
      lastPoint = null;
      const pct = computeScratchedPercent();
      if (scratchStatus) {
        scratchStatus.textContent = `${Math.min(pct, 100)}% revealed • Scratch the gold card above`;
      }
      if (pct >= 42) {
        revealInvitationCard();
      }
    }

    scratchCanvas.addEventListener('pointerup', stopDrawing);
    scratchCanvas.addEventListener('pointercancel', stopDrawing);

    if (scratchRevealBtn) {
      scratchRevealBtn.addEventListener('click', revealInvitationCard);
    }

    if (scratchResetBtn) {
      scratchResetBtn.addEventListener('click', resetScratchCard);
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isRevealed) drawGoldFoil();
      }, 220);
    });

    drawGoldFoil();
  }

  /* ------------------------------------------------------------------------
     4. LIVE WEDDING COUNTDOWN (Asia/Kolkata IST)
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const countdownGrid = document.getElementById('countdown-grid');
  const countdownCelebration = document.getElementById('countdown-celebration');
  const celebrationTitle = document.getElementById('celebration-title');
  const celebrationSubtitle = document.getElementById('celebration-subtitle');

  function padTwo(num) {
    return String(Math.max(0, num)).padStart(2, '0');
  }

  function updateCountdown() {
    if (!cdDays || !cdHours || !cdMinutes || !cdSeconds) return;

    const now = Date.now();
    const diff = WEDDING_TARGET_MS - now;

    if (diff <= 0) {
      if (countdownGrid) countdownGrid.hidden = true;
      if (countdownCelebration) countdownCelebration.hidden = false;

      if (now <= WEDDING_DAY_END_MS) {
        if (celebrationTitle) celebrationTitle.textContent = 'Nikah Mubarak — Today We Begin Forever';
        if (celebrationSubtitle) {
          celebrationSubtitle.textContent =
            'The auspicious day has arrived! Join us at Royal Alliance, Feroke, Kozhikode to bless Muhammed Ashiq & Aish.';
        }
      } else {
        if (celebrationTitle) celebrationTitle.textContent = 'Happily Ever After';
        if (celebrationSubtitle) {
          celebrationSubtitle.textContent =
            'Barakallahu Lakuma Wa Baraka Alaikuma — Thank you for blessing Muhammed Ashiq & Aish with your prayers and love.';
        }
      }
      return;
    }

    if (countdownGrid) countdownGrid.hidden = false;
    if (countdownCelebration) countdownCelebration.hidden = true;

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    cdDays.textContent = padTwo(days);
    cdHours.textContent = padTwo(hours);
    cdMinutes.textContent = padTwo(minutes);
    cdSeconds.textContent = padTwo(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
