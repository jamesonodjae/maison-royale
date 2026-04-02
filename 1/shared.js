// =============================================
// MAISON ROYALE — Shared JavaScript (inner pages)
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. ENTRANCE ANIMATION ─────────────────
  const entranceAnim = document.getElementById('entrance-anim');
  const entranceLogo = document.getElementById('entrance-logo');
  const page = document.getElementById('page');

  if (entranceAnim && entranceLogo) {
    setTimeout(() => {
      entranceLogo.style.transition = 'opacity 0.8s ease';
      entranceLogo.style.opacity = '1';
    }, 200);

    setTimeout(() => {
      entranceAnim.style.transition = 'opacity 0.8s ease';
      entranceAnim.style.opacity = '0';
      page?.classList.add('visible');
    }, 1800);

    setTimeout(() => {
      entranceAnim.style.display = 'none';
      initScrollAnimations();
    }, 2600);
  } else {
    page?.classList.add('visible');
    initScrollAnimations();
  }

  // ── 2. HEADER — scroll state ───────────────
  const header = document.getElementById('header');
  const scrollTopBtn = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header?.classList.toggle('scrolled', scrollY > 60);
    scrollTopBtn?.classList.toggle('visible', scrollY > 400);
  }, { passive: true });

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 3. HAMBURGER MENU ─────────────────────
  const openNav = document.getElementById('openNav');
  const overlay = document.getElementById('myNav');

  openNav?.addEventListener('click', () => {
    openNav.classList.toggle('open');
    overlay?.classList.toggle('open');
    document.body.style.overflow = overlay?.classList.contains('open') ? 'hidden' : '';
  });

  overlay?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      openNav?.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay?.classList.contains('open')) {
      openNav?.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ── 4. GSAP SCROLL ANIMATIONS ─────────────
  function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseFloat(el.dataset.delay || 0);
            setTimeout(() => el.classList.add('animated'), delay * 1000);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.g-fadein').forEach(el => observer.observe(el));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll('.g-fadein').forEach(el => {
      const delay = parseFloat(el.dataset.delay || 0);
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 1,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    // Page hero content
    gsap.fromTo('.page-hero h1',
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.4, delay: 2.8, ease: 'power3.out' }
    );
    gsap.fromTo('.page-hero .paragraph',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, delay: 3.1, ease: 'power2.out' }
    );
  }

  // ── 5. NEWSLETTER FORM ────────────────────
  const newsletterForm = document.querySelector('.newsletter-form-wrapper form, #newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = newsletterForm.querySelector('button[type="submit"], input[type="submit"]');
    if (btn) {
      const orig = btn.textContent || btn.value;
      btn.textContent !== undefined ? btn.textContent = 'Thank you ✓' : btn.value = 'Thank you ✓';
      setTimeout(() => {
        btn.textContent !== undefined ? btn.textContent = orig : btn.value = orig;
        newsletterForm.reset();
      }, 3000);
    }
  });

  // ── 6. LENIS SMOOTH SCROLL ────────────────
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({ autoRaf: true });
    lenis.on('scroll', () => {});
  }

  // ── 7. MARQUEE — duplicate content ────────
  document.querySelectorAll('.horizontal-title').forEach(el => {
    const inner = el.querySelector('.marquee-text');
    if (inner) {
      const clone = inner.cloneNode(true);
      el.appendChild(clone);
    }
  });

  // ── 8. SWIPER (if present on page) ────────
  if (typeof Swiper !== 'undefined') {
    new Swiper('.menu-swiper', {
      loop: true,
      slidesPerView: 1.3,
      spaceBetween: 12,
      centeredSlides: true,
      speed: 800,
      autoplay: { delay: 5000, disableOnInteraction: false },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        768: { slidesPerView: 1.6 },
        1200: { slidesPerView: 2 },
      }
    });
  }

});
