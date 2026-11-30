document.addEventListener('DOMContentLoaded', () => {
  // Preferência de movimento reduzido
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ══════════════ CONFIGURAÇÃO GERAL DA CLÍNICA ══════════════ */
  // Altere aqui o número oficial de WhatsApp para atendimento (DDI 55 + DDD + Número)
  const CLINIC_CONFIG = {
    whatsappNumber: '5535984585926', // Substitua pelo número oficial de SP / SJC
    drName: 'Dr. Lucio Henrique Peres',
    cro: 'CRO-SP [XXXXXX]'
  };

  /**
   * Constrói link seguro e codificado para o WhatsApp
   */
  function buildWhatsAppUrl(message) {
    return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /* ══════════════ 1. Conversão Contextual no WhatsApp ══════════════ */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-whatsapp-context]');
    if (!btn) return;

    // Se for o botão de submit do form, o listener de submit se encarrega
    if (btn.type === 'submit') return;

    e.preventDefault();
    const context = btn.dataset.whatsappContext;
    let message = '';

    switch (context) {
      case 'hero':
        message = `Olá ${CLINIC_CONFIG.drName}! Acessei seu site e gostaria de agendar uma consulta odontológica. Gostaria de saber os horários disponíveis para atendimento em [São Lourenço / São José dos Campos / São Paulo].`;
        break;

      case 'servico': {
        const servico = btn.dataset.servico || 'procedimentos odontológicos';
        message = `Olá ${CLINIC_CONFIG.drName}! Gostaria de saber mais informações sobre ${servico} e agendar uma avaliação. Tenho interesse no atendimento em [São Lourenço / São José dos Campos / São Paulo]. Como podemos prosseguir?`;
        break;
      }

      case 'cidade': {
        const cidade = btn.dataset.cidade || 'São Lourenço, São José dos Campos ou São Paulo';
        message = `Olá ${CLINIC_CONFIG.drName}! Gostaria de agendar uma consulta na clínica de ${cidade}. Quais são os próximos horários disponíveis?`;
        break;
      }

      case 'contato':
        message = `Olá ${CLINIC_CONFIG.drName}! Gostaria de agendar uma consulta de avaliação odontológica. Poderia me passar os dias e horários disponíveis?`;
        break;

      case 'flutuante':
        message = `Olá ${CLINIC_CONFIG.drName}! Acessei seu site e gostaria de tirar uma dúvida sobre agendamento e tratamentos em São Lourenço, São José dos Campos ou São Paulo.`;
        break;

      default:
        message = `Olá ${CLINIC_CONFIG.drName}! Gostaria de solicitar informações sobre agendamento odontológico.`;
        break;
    }

    window.open(buildWhatsAppUrl(message), '_blank');
  });

  /* ══════════════ 2. Barra de Progresso de Scroll ══════════════ */
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.style.width = pct + '%';
    }, { passive: true });
  }

  /* ══════════════ 3. Navbar Dinâmica (Estilo e Altura ao Rolar) ══════════════ */
  const header = document.querySelector('header');
  if (header) {
    const handleHeaderScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
  }

  /* ══════════════ 4. Menu Mobile (Hamburger) ══════════════ */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });

    // Fecha ao clicar fora ou apertar Escape
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      }
    });
  }

  /* ══════════════ 5. ScrollSpy (Link Ativo Conforme Seção Visível) ══════════════ */
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('nav a[href^="#"]');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a[href^="#"]');

  if (sections.length > 0) {
    const updateActiveNav = () => {
      const scrollPos = window.scrollY + 120;
      let currentSectionId = '';

      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSectionId = sec.getAttribute('id');
        }
      });

      const applyActive = (links) => {
        links.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${currentSectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      };

      applyActive(desktopNavLinks);
      applyActive(mobileNavLinks);
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* ══════════════ 6. Scroll Reveal Performático com Stagger ══════════════ */
  const revealElements = document.querySelectorAll('.fade-in, .reveal-up');

  if (revealElements.length > 0) {
    if (prefersReducedMotion) {
      revealElements.forEach(el => el.classList.add('visible'));
    } else {
      // Adiciona leve escalonamento automático nos cards dos grids
      const grids = document.querySelectorAll('.servicos-grid, .cidades-grid, .formacao-grid, .certificados-grid, .casos-grid, .depoimentos-grid, .faq-container');
      grids.forEach(grid => {
        const cards = grid.children;
        Array.from(cards).forEach((card, idx) => {
          if (!card.className.includes('delay-') && !card.style.transitionDelay) {
            card.style.transitionDelay = `${(idx % 4) * 0.12}s`;
          }
        });
      });

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });

      revealElements.forEach(el => observer.observe(el));
    }
  }

  /* ══════════════ 7. Acordeão de Dúvidas Frequentes (FAQ) ══════════════ */
  const faqItems = document.querySelectorAll('.faq-item');

  if (faqItems.length > 0) {
    faqItems.forEach(item => {
      const questionBtn = item.querySelector('.faq-question');
      if (!questionBtn) return;

      questionBtn.addEventListener('click', () => {
        const isCurrentActive = item.classList.contains('active');

        // Fecha os demais itens para uma navegação limpa e fluida
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Alterna o item clicado
        if (isCurrentActive) {
          item.classList.remove('active');
          questionBtn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ══════════════ 8. Contagem Animada das Estatísticas do Hero ══════════════ */
  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion || isNaN(target)) {
      el.textContent = target + suffix;
      return;
    }

    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic para desaceleração natural e elegante
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(ease * target);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  const counters = document.querySelectorAll('[data-target]');
  if (counters.length > 0) {
    if (prefersReducedMotion) {
      counters.forEach(c => animateCounter(c));
    } else {
      // Dispara suavemente logo na abertura para os contadores no Hero visível
      setTimeout(() => {
        counters.forEach(c => {
          const rect = c.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom >= 0) {
            animateCounter(c);
          }
        });
      }, 450);

      const counterObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      counters.forEach(c => counterObs.observe(c));
    }
  }

  /* ══════════════ 9. Formulário de Contato Inteligente ══════════════ */
  const form = document.getElementById('form-contato');
  if (form) {
    const msgEl = document.getElementById('form-msg');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome    = form.querySelector('[name="nome"]').value.trim();
      const tel     = form.querySelector('[name="telefone"]').value.trim();
      const cidade  = form.querySelector('[name="cidade_interesse"]')?.value || 'Não informada';
      const servico = form.querySelector('[name="servico_interesse"]')?.value || 'Avaliação Geral';
      const msg     = form.querySelector('[name="mensagem"]').value.trim();

      if (!nome || !tel || !msg) {
        showMsg('Por favor, preencha todos os campos obrigatórios.', 'erro');
        return;
      }

      // Monta mensagem estruturada e personalizada para o WhatsApp
      const texto = `Olá ${CLINIC_CONFIG.drName}!\n` +
                    `*Novo contato pelo site*\n` +
                    `• *Nome:* ${nome}\n` +
                    `• *WhatsApp:* ${tel}\n` +
                    `• *Unidade de preferência:* ${cidade}\n` +
                    `• *Tratamento de interesse:* ${servico}\n` +
                    `• *Mensagem:* ${msg}`;

      const url = buildWhatsAppUrl(texto);

      showMsg('Redirecionando para o WhatsApp...', 'ok');
      setTimeout(() => window.open(url, '_blank'), 750);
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

  /* ══════════════ 10. Smooth Scroll para Links Âncora ══════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#' || !id.startsWith('#')) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = 65; // Compensa a barra sticky
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    });
  });

  /* ══════════════ 11. Comparador Interativo Antes & Depois (Casos Clínicos) ══════════════ */
  const baSliders = document.querySelectorAll('[data-ba-slider]');
  baSliders.forEach(slider => {
    const range = slider.querySelector('.ba-range');
    if (!range) return;

    const setPosition = (val) => {
      slider.style.setProperty('--pos', `${val}%`);
    };

    // Atualização em tempo real conforme arrasta o cursor ou usa teclado
    range.addEventListener('input', (e) => setPosition(e.target.value));
    range.addEventListener('change', (e) => setPosition(e.target.value));

    // Suporte a toque direto no container em mobile
    let isDragging = false;
    const updateFromPointer = (clientX) => {
      const rect = slider.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const pct = Math.round((x / rect.width) * 100);
      setPosition(pct);
      range.value = pct;
    };

    slider.addEventListener('pointerdown', (e) => {
      // Deixa o input range nativo lidar com o ponteiro se for o foco
      if (e.target === range) return;
      isDragging = true;
      slider.setPointerCapture?.(e.pointerId);
      updateFromPointer(e.clientX);
    });

    slider.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updateFromPointer(e.clientX);
    });

    const stopDragging = (e) => {
      if (isDragging) {
        isDragging = false;
        slider.releasePointerCapture?.(e.pointerId);
      }
    };

    slider.addEventListener('pointerup', stopDragging);
    slider.addEventListener('pointercancel', stopDragging);
  });

  /* ══════════════ 12. Lightbox para Certificados Oficiais e Casos ══════════════ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && lightboxImg) {
    function openLightbox(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || 'Visualização em alta resolução';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      lightboxImg.src = '';
    }

    // Zoom nos cards de Certificados Oficiais
    document.querySelectorAll('[data-zoom-cert]').forEach(card => {
      const certSrc = card.getAttribute('data-zoom-cert');
      const certTitle = card.querySelector('.cert-title')?.textContent || 'Certificado Oficial';

      card.addEventListener('click', () => openLightbox(certSrc, certTitle));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(certSrc, certTitle);
        }
      });
    });

    // Zoom em fotos de casos clínicos convencionais (se houver)
    document.querySelectorAll('.caso-img-wrap img').forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => openLightbox(img.src, img.alt));
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  }

  console.log('✨ Odonto Landing Page: Pronta para produção em São Lourenço, SJC & São Paulo.');
});

