(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Centralized WhatsApp Configuration & Hydration
     ------------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = '6285782183575';
  const WHATSAPP_DISPLAY = '0857-8218-3575';

  const WA_MESSAGES = {
    default:
      'Halo Alpha Wolf Digital, saya tertarik dengan layanan Google Review QR dan NFC. Saya ingin berkonsultasi mengenai produk dan penawarannya.',
    hero:
      'Halo Alpha Wolf Digital, saya tertarik dengan layanan Google Review QR dan NFC. Saya ingin berkonsultasi mengenai produk dan harganya.',
    product_qr:
      'Halo Alpha Wolf Digital, saya tertarik dengan produk QR Review Stand. Boleh saya mendapatkan informasi lebih lanjut?',
    product_nfc:
      'Halo Alpha Wolf Digital, saya ingin mengetahui lebih lanjut mengenai produk NFC Review Stand.',
    product_combo:
      'Halo Alpha Wolf Digital, saya tertarik dengan produk QR + NFC Premium Stand. Boleh saya konsultasikan untuk bisnis saya?',
    footer_cta:
      'Halo Alpha Wolf Digital, saya siap meningkatkan pengalaman pelanggan bisnis saya dengan Google Review QR & NFC. Boleh diskusi lebih lanjut?'
  };

  function buildWaUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  document.querySelectorAll('[data-wa-context]').forEach((anchor) => {
    const ctx = anchor.getAttribute('data-wa-context') || 'default';
    const message = WA_MESSAGES[ctx] || WA_MESSAGES.default;
    anchor.setAttribute('href', buildWaUrl(message));
  });

  document.querySelectorAll('[data-wa-display]').forEach((el) => {
    el.textContent = WHATSAPP_DISPLAY;
  });

  /* ------------------------------------------------------------------------
     2. Floating Navbar Scroll State & Scroll-Spy Active Link
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const desktopNavLinks = Array.from(document.querySelectorAll('#desktopNavLinks .nav-link'));

  function updateNavbarScroll() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  if ('IntersectionObserver' in window && desktopNavLinks.length) {
    const sectionMap = new Map();
    desktopNavLinks.forEach((link) => {
      const hash = link.getAttribute('href');
      if (hash && hash.startsWith('#')) {
        const target = document.querySelector(hash);
        if (target) sectionMap.set(target, link);
      }
    });

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeLink = sectionMap.get(entry.target);
            if (!activeLink) return;
            desktopNavLinks.forEach((l) => l.classList.remove('is-active'));
            activeLink.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );

    sectionMap.forEach((_, section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. Mobile Floating Glass Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Tutup Menu Navigasi' : 'Buka Menu Navigasi');
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDrawerOpen(!mobileDrawer.classList.contains('open'));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (
        mobileDrawer.classList.contains('open') &&
        !mobileDrawer.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Hero QR / NFC Simulator + Phone Star Preview
     ------------------------------------------------------------------------ */
  const simulatorCard = document.getElementById('heroSimulatorCard');
  const btnSimQR = document.getElementById('btnSimQR');
  const btnSimNFC = document.getElementById('btnSimNFC');
  const phoneModeTitle = document.getElementById('phoneModeTitle');
  const phoneModeSub = document.getElementById('phoneModeSub');
  const simCaptionText = document.getElementById('simCaptionText');
  const simBadgeLabel = document.getElementById('simBadgeLabel');

  const SIM_MODES = {
    qr: {
      title: 'QR Code Terdeteksi',
      sub: 'g.page/alphawolf-partner',
      caption: 'Arahkan kamera smartphone ke QR Code untuk langsung membuka halaman Google Review.',
      badge: 'Instant Scan'
    },
    nfc: {
      title: 'NFC Tag Terhubung',
      sub: 'Ketuk Notifikasi Ulasan',
      caption: 'Tempelkan smartphone ber-NFC ke area sensor untuk memicu tautan ulasan secara otomatis.',
      badge: 'Instant Tap'
    }
  };

  function setSimMode(mode) {
    if (!simulatorCard || !btnSimQR || !btnSimNFC) return;
    const isNFC = mode === 'nfc';
    const data = isNFC ? SIM_MODES.nfc : SIM_MODES.qr;

    simulatorCard.classList.toggle('sim-mode-nfc', isNFC);
    simulatorCard.classList.toggle('sim-mode-qr', !isNFC);

    btnSimQR.classList.toggle('active', !isNFC);
    btnSimQR.setAttribute('aria-selected', String(!isNFC));

    btnSimNFC.classList.toggle('active', isNFC);
    btnSimNFC.setAttribute('aria-selected', String(isNFC));

    if (phoneModeTitle) phoneModeTitle.textContent = data.title;
    if (phoneModeSub) phoneModeSub.textContent = data.sub;
    if (simCaptionText) simCaptionText.textContent = data.caption;
    if (simBadgeLabel) simBadgeLabel.textContent = data.badge;
  }

  if (btnSimQR && btnSimNFC) {
    btnSimQR.addEventListener('click', () => setSimMode('qr'));
    btnSimNFC.addEventListener('click', () => setSimMode('nfc'));
  }

  const simStars = Array.from(document.querySelectorAll('#simStarsGroup .sim-star'));
  const phonePostBtnText = document.getElementById('phonePostBtnText');

  if (simStars.length) {
    simStars.forEach((star) => {
      star.addEventListener('click', () => {
        const rating = Number(star.getAttribute('data-star')) || 5;
        simStars.forEach((s) => {
          const val = Number(s.getAttribute('data-star')) || 0;
          s.setAttribute('fill', val <= rating ? '#1A4FA0' : '#CBD5E1');
        });
        if (phonePostBtnText) {
          phonePostBtnText.textContent = `Posting Ulasan (${rating}★)`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Showcase Category Filter & Accessible Lightbox Modal
     ------------------------------------------------------------------------ */
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const showcaseCards = Array.from(document.querySelectorAll('.showcase-card'));

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter') || 'all';
      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      showcaseCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  const showcaseModal = document.getElementById('showcaseModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalSvgContainer = document.getElementById('modalSvgContainer');
  const modalWaBtn = document.getElementById('modalWaBtn');
  let lastFocusedTrigger = null;

  function openShowcaseModal(card) {
    if (!showcaseModal || !modalSvgContainer) return;
    lastFocusedTrigger = card;

    const svgEl = card.querySelector('.showcase-art svg');
    const tagEl = card.querySelector('.showcase-tag');
    const title = card.getAttribute('data-title') || '';
    const subtitle = card.getAttribute('data-subtitle') || '';

    modalSvgContainer.innerHTML = '';
    if (svgEl) {
      modalSvgContainer.appendChild(svgEl.cloneNode(true));
    }
    if (modalCategory) {
      modalCategory.textContent = tagEl ? tagEl.textContent : 'SHOWCASE PREVIEW';
    }
    if (modalTitle) modalTitle.textContent = title;
    if (modalSubtitle) modalSubtitle.textContent = subtitle;
    if (modalWaBtn) {
      modalWaBtn.setAttribute(
        'href',
        buildWaUrl(
          `Halo Alpha Wolf Digital, saya tertarik dengan desain showcase "${title}". Boleh saya konsultasikan untuk bisnis saya?`
        )
      );
    }

    showcaseModal.classList.add('open');
    showcaseModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeShowcaseModal() {
    if (!showcaseModal || !showcaseModal.classList.contains('open')) return;
    showcaseModal.classList.remove('open');
    showcaseModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  showcaseCards.forEach((card) => {
    card.addEventListener('click', () => openShowcaseModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openShowcaseModal(card);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeShowcaseModal);
  }

  if (showcaseModal) {
    showcaseModal.addEventListener('click', (e) => {
      if (e.target === showcaseModal) closeShowcaseModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (showcaseModal && showcaseModal.classList.contains('open')) {
        closeShowcaseModal();
      }
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     6. FAQ Smooth Accordion
     ------------------------------------------------------------------------ */
  const faqItems = Array.from(document.querySelectorAll('#faqAccordion .faq-item'));

  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-icon');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('active');

      faqItems.forEach((other) => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.faq-question');
        const otherIcon = other.querySelector('.faq-icon');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherIcon) otherIcon.textContent = '+';
      });

      if (willOpen) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.textContent = '−';
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Scroll Reveal & Desktop Liquid Specular Sheen
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });
  }
})();
