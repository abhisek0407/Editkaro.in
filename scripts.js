

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 0. Preloader ---------- */
  const preloader = document.getElementById('preloader');
  const preloaderPercent = document.getElementById('preloaderPercent');
  const preloaderBarFill = document.getElementById('preloaderBarFill');

  if (preloader) {
    document.body.classList.add('no-scroll');
    const duration = 1200;
    const startTime = performance.now();

    function tickPreloader(now) {
      const elapsed = now - startTime;
      const progress = Math.min(100, Math.round((elapsed / duration) * 100));

      if (preloaderPercent) preloaderPercent.textContent = String(progress).padStart(2, '0');
      if (preloaderBarFill) preloaderBarFill.style.width = `${progress}%`;

      if (progress < 100) {
        requestAnimationFrame(tickPreloader);
      } else {
        setTimeout(() => {
          preloader.classList.add('done');
          document.body.classList.remove('no-scroll');
        }, 150);
      }
    }
    requestAnimationFrame(tickPreloader);
  }

  /* ---------- 1. Playhead cursor follower ---------- */
  const playhead = document.querySelector('.playhead');

  if (playhead && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      playhead.style.left = `${e.clientX}px`;
      playhead.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
      playhead.classList.remove('active');
    });
  }

  const scrubberFill = document.getElementById('scrubberFill');
  const scrubberHead = document.getElementById('scrubberHead');
  const hero = document.querySelector('.hero');

  function updateScrubber() {
    if (!hero) return;
    const heroHeight = hero.offsetHeight || 1;
    const scrolled = Math.min(window.scrollY, heroHeight);
    const progress = (scrolled / heroHeight) * 100;

    if (scrubberFill) scrubberFill.style.width = `${progress}%`;
    if (scrubberHead) scrubberHead.style.left = `${progress}%`;
  }

  window.addEventListener('scroll', updateScrubber, { passive: true });
  updateScrubber();

  const heroTimecode = document.getElementById('heroTimecode');
  let frame = 0;

  if (heroTimecode) {
    setInterval(() => {
      frame++;
      const ff = frame % 30;
      const totalSeconds = Math.floor(frame / 30);
      const ss = totalSeconds % 60;
      const mm = Math.floor(totalSeconds / 60) % 60;
      const hh = Math.floor(totalSeconds / 3600);

      const pad = (n) => String(n).padStart(2, '0');
      heroTimecode.textContent = `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
    }, 1000 / 30);
  }


  const chapters = document.querySelectorAll('.chapter');
  const videoCards = document.querySelectorAll('.video-card');
  const emptyState = document.getElementById('emptyState');

  chapters.forEach((chapter) => {
    chapter.addEventListener('click', () => {
      chapters.forEach((c) => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
      });
      chapter.classList.add('active');
      chapter.setAttribute('aria-selected', 'true');

      const filter = chapter.dataset.filter;
      let visibleCount = 0;

      videoCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hide', !matches);
        if (matches) {
          visibleCount++;
          card.classList.remove('in-view');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.add('in-view'));
          });
        }
      });

      if (emptyState) emptyState.hidden = visibleCount !== 0;
    });
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('in-view');
            }, index * 60);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    videoCards.forEach((card) => revealObserver.observe(card));
  } else {
    // Fallback: just show everything
    videoCards.forEach((card) => card.classList.add('in-view'));
  }

  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const genericObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            genericObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => genericObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }


  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.video-thumb').forEach((thumb) => {
      thumb.addEventListener('mousemove', (e) => {
        const rect = thumb.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 8).toFixed(2);
        const rotateY = (x * 8).toFixed(2);
        thumb.style.transform = `scale(1.035) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      thumb.addEventListener('mouseleave', () => {
        thumb.style.transform = '';
      });
    });
  }

  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${(x * 0.25).toFixed(1)}px, ${(y * 0.35).toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDuration = document.getElementById('lightboxDuration');

  let lastFocusedEl = null;

  function openLightbox(card) {
    const thumbBtn = card.querySelector('.video-thumb');
    const videoSrc = thumbBtn?.dataset.video || '';
    const title = card.dataset.title || 'Untitled';
    const duration = card.dataset.duration || '00:00:00:00';

    lightboxTitle.textContent = title;
    lightboxDuration.textContent = duration;

    if (videoSrc) {
      lightboxVideo.src = videoSrc;
      lightboxVideo.load();
    } else {
      lightboxVideo.removeAttribute('src');
    }

    lastFocusedEl = document.activeElement;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();

    if (videoSrc) {
      lightboxVideo.play().catch(() => {
      });
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  videoCards.forEach((card) => {
    const thumbBtn = card.querySelector('.video-thumb');
    thumbBtn?.addEventListener('click', () => openLightbox(card));
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');

  navToggle?.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});