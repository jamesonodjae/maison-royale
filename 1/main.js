// =============================================
// MAISON ROYALE — Main JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. ENTRANCE ANIMATION ─────────────────
  const entranceAnim = document.getElementById('entrance-anim');
  const entranceLogo = document.getElementById('entrance-logo');
  const page = document.getElementById('page');

  if (entranceAnim && entranceLogo) {
    // Fade logo in
    setTimeout(() => {
      entranceLogo.style.transition = 'opacity 0.8s ease';
      entranceLogo.style.opacity = '1';
    }, 200);

    // Hold, then fade out overlay and reveal page
    setTimeout(() => {
      entranceAnim.style.transition = 'opacity 0.8s ease';
      entranceAnim.style.opacity = '0';
      page.classList.add('visible');
    }, 1800);

    setTimeout(() => {
      entranceAnim.style.display = 'none';
      // Trigger hero scale animation
      document.querySelector('.hero-image-container')?.classList.add('loaded');
      // Start scroll animations now
      initScrollAnimations();
    }, 2600);
  } else {
    page?.classList.add('visible');
    document.querySelector('.hero-image-container')?.classList.add('loaded');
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

  // Close on nav link click
  overlay?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      openNav?.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on Escape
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
      // Fallback: use IntersectionObserver
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseFloat(el.dataset.delay || 0);
            setTimeout(() => el.classList.add('animated'), delay * 1000);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.15 });

      document.querySelectorAll('.g-fadein').forEach(el => observer.observe(el));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Animate all .g-fadein elements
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

    // Hero content stagger
    gsap.fromTo('.hero_title',
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, delay: 2.8, ease: 'power3.out' }
    );
    gsap.fromTo('.hero-outline',
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, delay: 3.0, ease: 'power3.out' }
    );
    gsap.fromTo('.hero-content-container .paragraph',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, delay: 3.2, ease: 'power2.out' }
    );
    gsap.fromTo('.michelin-icons',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 3.4, ease: 'power2.out' }
    );

    // Parallax on hero image
    gsap.to('.hero-image-container', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  // ── 5. FEATURED MENU HOVER ────────────────
  const menuItems = document.querySelectorAll('.featured-menu-item[data-img]');
  const featuredContainer = document.querySelector('.featured-image-container');

  // Inject label element
  if (featuredContainer) {
    const label = document.createElement('div');
    label.className = 'featured-image-label';
    label.innerHTML = '<span class="label-pre"></span><span class="label-name"></span>';
    featuredContainer.appendChild(label);
  }

  menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const img = item.dataset.img;
      const preTitle = item.querySelector('.featured-menu-pre-title')?.textContent.trim();
      const titleEl = item.querySelector('.featured-menu-title');
      // Get just the dish name (not the price span)
      const dishName = titleEl ? [...titleEl.childNodes]
        .filter(n => n.nodeType === Node.TEXT_NODE)
        .map(n => n.textContent.trim())
        .join('') : '';

      if (featuredContainer && img) {
        featuredContainer.style.backgroundImage =
          `linear-gradient(rgba(8,8,6,0.5),rgba(8,8,6,0.5)), url('${img}')`;
        const label = featuredContainer.querySelector('.featured-image-label');
        if (label) {
          label.querySelector('.label-pre').textContent = preTitle || 'Signature Dish';
          label.querySelector('.label-name').textContent = dishName;
          label.classList.add('visible');
        }
      }
    });
    item.addEventListener('mouseleave', () => {
      const label = featuredContainer?.querySelector('.featured-image-label');
      label?.classList.remove('visible');
    });
  });

  // ── 6. NEWSLETTER FORM ────────────────────
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = newsletterForm.querySelector('button');
    btn.textContent = 'Thank you ✓';
    btn.style.color = '#c9a96e';
    setTimeout(() => {
      btn.textContent = 'SEND';
      btn.style.color = '';
      newsletterForm.reset();
    }, 3000);
  });

  // ── 7. LENIS SMOOTH SCROLL ────────────────
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({ autoRaf: true });
    lenis.on('scroll', () => {});
  }

  // ── 8. MARQUEE — duplicate content ────────
  document.querySelectorAll('.horizontal-title').forEach(el => {
    const inner = el.querySelector('.marquee-text');
    if (inner) {
      // Clone so it seamlessly loops
      const clone = inner.cloneNode(true);
      el.appendChild(clone);
    }
  });

});
