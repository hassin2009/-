// ===== LOVING HOMES — SCRIPT.JS =====

document.addEventListener('DOMContentLoaded', () => {

  /* ==============================
     1. THEME — DARK AS DEFAULT
  ============================== */
  const THEME_KEY = 'lh-theme';
  const themeBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
      if (themeBtn) themeBtn.innerHTML = '🌙';
    } else {
      document.body.classList.remove('light-theme');
      document.body.classList.remove('dark-theme');
      if (themeBtn) themeBtn.innerHTML = '☀️';
    }
  }

  // Default = dark (no class needed, dark IS the default)
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLight = document.body.classList.contains('light-theme');
      const next = isLight ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
      // Ripple effect
      themeBtn.style.transform = 'scale(1.3) rotate(30deg)';
      setTimeout(() => { themeBtn.style.transform = ''; }, 400);
    });
  }

  /* ==============================
     2. INJECT HEADER BUTTONS & LOADER
  ============================== */
  // We'll inject a fixed control panel if we can't find nav-inner, or put it in nav-inner.
  const navInner = document.querySelector('.nav-inner');
  const hamburger = document.getElementById('hamburger');
  if (!document.getElementById('global-controls')) {
    const controlsWrap = document.createElement('div');
    controlsWrap.id = 'global-controls';
    controlsWrap.style.display = 'flex';
    controlsWrap.style.gap = '8px';
    
    if (navInner && hamburger) {
      controlsWrap.style.marginRight = 'auto'; // Space it in the header
      navInner.insertBefore(controlsWrap, hamburger);
    } else {
      // Fallback if no header (e.g., simplified pages)
      controlsWrap.style.position = 'fixed';
      controlsWrap.style.top = '20px';
      controlsWrap.style.left = '20px';
      controlsWrap.style.zIndex = '99999';
      document.body.appendChild(controlsWrap);
    }

    // A11y Toggle
    const a11yBtn = document.createElement('button');
    a11yBtn.className = 'theme-btn';
    a11yBtn.title = 'وضع ذوي الهمم';
    a11yBtn.innerHTML = '♿';
    controlsWrap.appendChild(a11yBtn);
    
    a11yBtn.addEventListener('click', () => {
      document.body.classList.toggle('a11y-theme');
      a11yBtn.style.transform = 'scale(1.3)';
      setTimeout(() => { a11yBtn.style.transform = ''; }, 400);
    });

    // Lang Toggle
    const langBtn = document.createElement('button');
    langBtn.className = 'theme-btn';
    langBtn.title = 'English / عربي';
    langBtn.innerHTML = '🌐';
    controlsWrap.appendChild(langBtn);

    const dict = {
      "الرئيسية": "Home", "الخدمات": "Services", "عن الفندق": "About Us",
      "تواصل معنا": "Contact", "احجز الآن": "Book Now", "🐕 احجز الآن": "🐕 Book Now",
      "كل ما يحتاجه رفيقك": "Everything Your Dog Needs",
      "إقامة فاخرة": "Luxury Stay", "رعاية يومية": "Daycare",
      "تجميل وعناية": "Grooming", "تدريب احترافي": "Pro Training",
      "علاج مائي": "Hydrotherapy", "هل أنت جاهز؟": "Are You Ready?",
      "احجز مكانه الآن": "Book Now", "وجهة": "Destination",
      "للحياة الفاخرة دائماً": "For Luxury Life Always",
      "لماذا نحن؟": "Why Us?", "لأن رفيقك يستحق الأفضل": "Because Your Dog Deserves The Best",
      "خبرة أكثر من 12 عامًا": "12+ Years Experience", "مراقبة 24/7": "24/7 Monitoring",
      "رعاية بالحب الحقيقي": "Care With True Love", "متابعة طبية": "Medical Attention",
      "المساعد الذكي للكلاب": "Smart Dog Assistant",
      "استشارة الخبراء": "Expert Consultation",
      "تحدي المعرفة بالكلاب": "Dog Knowledge Challenge",
      "🤖 المساعد الذكي": "🤖 AI Assistant",
      "💬 استشارة الخبراء": "💬 Expert Chat",
      "🎯 لعبة المعلومات": "🎯 Quiz Game",
      "معرض الصور والفيديو": "Media Gallery",
      "لحظات السعادة في فندقنا": "Happy Moments at Our Hotel"
    };

    langBtn.addEventListener('click', () => {
      const isEn = document.documentElement.lang === 'en';
      const toEn = !isEn;
      document.documentElement.lang = toEn ? 'en' : 'ar';
      document.documentElement.dir = toEn ? 'ltr' : 'rtl';
      
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      let n;
      while(n = walk.nextNode()) {
        const txt = n.nodeValue.trim();
        if(txt && txt.length > 1) {
          if(toEn && dict[txt]) {
            n.parentNode.setAttribute('data-ar', txt);
            n.nodeValue = n.nodeValue.replace(txt, dict[txt]);
          } else if(!toEn && n.parentNode.hasAttribute('data-ar')) {
            const orig = n.parentNode.getAttribute('data-ar');
            n.nodeValue = n.nodeValue.replace(txt, orig);
          }
        }
      }
      
      const navLinks = document.getElementById('nav-links');
      if(navLinks) navLinks.style.flexDirection = toEn ? 'row-reverse' : '';
      
      langBtn.style.transform = 'scale(1.3)';
      setTimeout(() => { langBtn.style.transform = ''; }, 400);
    });
  }

  /* GLOBAL AI BUTTON */
  if(!document.getElementById('global-ai-btn')) {
    const aiBtn = document.createElement('a');
    aiBtn.id = 'global-ai-btn';
    aiBtn.href = 'ai-chat.html';
    aiBtn.className = 'global-ai-btn';
    aiBtn.innerHTML = '💬';
    aiBtn.title = 'المساعد الذكي';
    document.body.appendChild(aiBtn);
  }

  /* ==============================
     3. LOADER
  ============================== */
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 700);
    }, 1000);
  }

  /* ==============================
     4. PARTICLE CANVAS
  ============================== */
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const PAW = '🐾';
  const DOTS_COUNT = 50;
  for (let i = 0; i < DOTS_COUNT; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
    });
  }

  function isPrimary() {
    return getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    const primaryColor = document.body.classList.contains('light-theme')
      ? 'rgba(197,160,65,' : 'rgba(212,175,55,';

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = primaryColor + p.alpha + ')';
      ctx.fill();

      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });

    // Draw connecting lines between close particles
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach(b => {
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = primaryColor + (0.08 * (1 - dist / 100)) + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  /* ==============================
     5. CUSTOM CURSOR
  ============================== */
  if (window.innerWidth > 768) {
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });

    function moveRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(moveRing);
    }
    moveRing();

    document.querySelectorAll('a, button, .service-card, .gallery-item, .team-card, .training-card, .why-card, .ba-card').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });
  }

  /* ==============================
     6. HEADER SCROLL
  ============================== */
  const header = document.getElementById('main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ==============================
     7. MOBILE NAV
  ============================== */
  const navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ==============================
     8. ACTIVE NAV LINK
  ============================== */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ==============================
     9. SCROLL REVEAL
  ============================== */
  const allReveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || (i * 80);
        setTimeout(() => entry.target.classList.add('visible'), +delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  allReveals.forEach(el => revealObserver.observe(el));

  /* ==============================
     10. COUNTER ANIMATION
  ============================== */
  const counters = document.querySelectorAll('[data-target]');
  const cObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animCount(entry.target);
        cObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => cObserver.observe(el));

  function animCount(el) {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    let n = 0, step = target / 60;
    const t = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(t); }
      el.textContent = prefix + Math.floor(n) + suffix;
    }, 30);
  }

  /* ==============================
     11. MAGNETIC BUTTONS
  ============================== */
  if (window.innerWidth > 768) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px) translateY(-4px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ==============================
     12. HERO PARALLAX GLOW
  ============================== */
  const heroSection = document.querySelector('.hero');
  if (heroSection && window.innerWidth > 768) {
    const glow = document.querySelector('.hero-bg-gradient');
    heroSection.addEventListener('mousemove', e => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 30;
      const ry = (e.clientY / window.innerHeight - 0.5) * 30;
      if (glow) glow.style.transform = `translate(${rx}px, ${ry}px)`;
    });
  }

  /* ==============================
     13. GALLERY LIGHTBOX
  ============================== */
  let lightbox = document.getElementById('global-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'global-lightbox';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `<button class="lightbox-close" title="إغلاق">✕</button><img src="" alt="صورة مكبرة">`;
    document.body.appendChild(lightbox);
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
  }

  function openLightbox(src) {
    lightbox.querySelector('img').src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) openLightbox(img.src);
    });
  });

  /* ==============================
     14. FORM HANDLING
  ============================== */
  function setupForm(id) {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type=submit]');
      const orig = btn.innerHTML;
      btn.innerHTML = '⏳ جاري الإرسال...';
      btn.disabled = true;
      btn.style.opacity = '0.8';
      setTimeout(() => {
        btn.innerHTML = '✅ تمت العملية بنجاح!';
        btn.style.background = 'linear-gradient(135deg, #1a7a3a, #0f4d24)';
        btn.style.opacity = '1';
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.style.background = '';
          btn.disabled = false;
          form.reset();
        }, 3000);
      }, 1500);
    });
    // Input focus effects
    form.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('focus', () => {
        field.parentElement.querySelector('label')?.classList.add('focused');
      });
      field.addEventListener('blur', () => {
        field.parentElement.querySelector('label')?.classList.remove('focused');
      });
    });
  }
  setupForm('bookingForm');
  setupForm('contactForm');

  /* ==============================
     15. TESTIMONIAL SLIDER
  ============================== */
  const track = document.querySelector('.testimonials-track');
  const tPrev = document.getElementById('t-prev');
  const tNext = document.getElementById('t-next');
  if (track && tPrev && tNext) {
    let tIndex = 0;
    const cards = track.children;
    const total = cards.length;

    function slideTestimonials(dir) {
      tIndex = (tIndex + dir + total) % total;
      const cardW = cards[0].offsetWidth + 25;
      track.style.transform = `translateX(${tIndex * cardW}px)`;
    }
    tPrev.addEventListener('click', () => slideTestimonials(-1));
    tNext.addEventListener('click', () => slideTestimonials(1));
    // Auto slide
    setInterval(() => slideTestimonials(1), 5000);
  }

  /* ==============================
     16. FLOATING PAWS ON HERO
  ============================== */
  const heroBg = document.querySelector('.hero');
  if (heroBg) {
    const poses = ['🐾','🐕','🦴','🐩','⭐'];
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('span');
      p.className = 'float-paw';
      p.textContent = poses[i % poses.length];
      p.style.cssText = `
        left:${Math.random()*90+5}%;
        top:${Math.random()*80+5}%;
        --dur:${Math.random()*5+6}s;
        --delay:${Math.random()*3}s;
        font-size:${Math.random()*1.5+1.5}rem;
      `;
      heroBg.appendChild(p);
    }
  }

  /* ==============================
     17. TILT CARDS
  ============================== */
  if (window.innerWidth > 768) {
    document.querySelectorAll('.service-card, .why-card, .team-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-12px) perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==============================
     18. SMOOTH SCROLL FOR ANCHORS
  ============================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ==============================
     19. RIPPLE ON BUTTONS
  ============================== */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const circle = document.createElement('span');
      const diameter = Math.max(btn.clientWidth, btn.clientHeight);
      const r = btn.getBoundingClientRect();
      circle.style.cssText = `
        position:absolute; width:${diameter}px; height:${diameter}px;
        left:${e.clientX - r.left - diameter/2}px;
        top:${e.clientY - r.top - diameter/2}px;
        background:rgba(255,255,255,0.3); border-radius:50%;
        transform:scale(0); animation:ripple 0.6s linear;
        pointer-events:none; z-index:0;
      `;
      btn.appendChild(circle);
      if (!document.getElementById('ripple-style')) {
        const s = document.createElement('style');
        s.id = 'ripple-style';
        s.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0;}}';
        document.head.appendChild(s);
      }
      setTimeout(() => circle.remove(), 600);
    });
  });

  /* ==============================
     20. SCROLL PROGRESS BAR
  ============================== */
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position:fixed; top:0; right:0; height:3px; z-index:99999;
    background:linear-gradient(90deg, #D4AF37, #FF6B6B);
    transition: width 0.1s linear; width:0%;
  `;
  document.body.appendChild(progressBar);
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrollTop / docHeight * 100) + '%';
  });

});
