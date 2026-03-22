document.addEventListener('DOMContentLoaded', () => {
  /*  1. Scroll Progress Bar  */
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.style.width = pct + '%';
    }, { passive: true });
  }

  /* 2. Header shadow ao rolar */
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* 3. Menu mobile (hamburger) */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* 4. Animaçoes de entrada (Intersection Observer)*/
  const fadeEls = document.querySelectorAll('.fade-in');

  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    fadeEls.forEach(el => observer.observe(el));
  }

  /* 5. Contagem animada das estatisticas do hero */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, step);
  }

  const counters = document.querySelectorAll('[data-target]');
  if (counters.length > 0) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObs.observe(c));
  }

  /* 6. Formulario de contato  */
  const form = document.getElementById('form-contato');
  if (form) {
    const msgEl = document.getElementById('form-msg');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome  = form.querySelector('[name="nome"]').value.trim();
      const tel   = form.querySelector('[name="telefone"]').value.trim();
      const msg   = form.querySelector('[name="mensagem"]').value.trim();

      if (!nome || !tel || !msg) {
        showMsg('Por favor, preencha todos os campos.', 'erro');
        return;
      }

      // Monta link WhatsApp
      const texto = `Olá, sou ${nome}. Gostaria de agendar uma consulta. Meu telefone: ${tel}. ${msg}`;
      const url   = `https://wa.me/5535984585926?text=${encodeURIComponent(texto)}`;

      showMsg('Redirecionando para o WhatsApp...', 'ok');
      setTimeout(() => window.open(url, '_blank'), 800);
      form.reset();
    });

    function showMsg(text, type) {
      if (!msgEl) return;
      msgEl.textContent = text;
      msgEl.style.color = type === 'ok' ? '#2dd4bf' : '#f87171';
      msgEl.style.opacity = '1';
      setTimeout(() => { msgEl.style.opacity = '0'; }, 3500);
    }
  }

  /* 7. Smooth scroll para links ancora */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = 75; 
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* 8. Lightbox simples para Casos Clinicos */
  const lightbox   = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.caso-img-wrap img').forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  }

  console.log('✅ Site Dr. Lucio Peres iniciado com sucesso.');
});

