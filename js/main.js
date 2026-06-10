document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initFAQ();
  initForms();
  initCookieBanner();
  initScrollAnimations();
  initReveal();
  initStatsCounters();
  initTabs();
  initPricingDetails();
  initNewsletter();
  highlightActiveNav();
  prefillContactForm();
});

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.textContent = isOpen ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '☰';
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateForm(form)) return;

      const success = form.querySelector('.form-success');
      form.querySelectorAll('input, textarea, select, button[type="submit"]').forEach(f => {
        f.disabled = true;
      });

      setTimeout(() => {
        form.querySelectorAll('.form-field').forEach(el => {
          el.style.display = 'none';
        });
        const btn = form.querySelector('button[type="submit"]');
        if (btn) btn.style.display = 'none';
        if (success) success.style.display = 'block';
      }, 600);
    });
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const group = field.closest('.form-group');
    group?.querySelector('.field-error')?.remove();

    if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
      valid = false;
      const err = document.createElement('span');
      err.className = 'field-error';
      err.style.cssText = 'color:#c0392b;font-size:0.8rem;margin-top:4px;display:block';
      err.textContent = 'To pole jest wymagane';
      group?.appendChild(err);
    }
  });
  return valid;
}

function initCookieBanner() {
  const banner = document.querySelector('.cookie-banner');
  if (!banner || localStorage.getItem('spgroby-cookies')) return;
  banner.classList.add('show');
  banner.querySelector('.cookie-accept')?.addEventListener('click', () => {
    localStorage.setItem('spgroby-cookies', '1');
    banner.classList.remove('show');
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .step, .ba-item, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(el);
  });
}

function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initStatsCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const animateCounter = el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const start = performance.now();

    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = `${prefix}${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });
}

function initPricingDetails() {
  document.querySelectorAll('.pricing-details-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.details;
      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isOpen = panel.classList.contains('open');

      document.querySelectorAll('.pricing-details').forEach(p => p.classList.remove('open'));
      document.querySelectorAll('.pricing-details-btn').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.textContent = 'Zobacz szczegóły';
      });

      if (!isOpen) {
        panel.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'Ukryj szczegóły';
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const msg = document.getElementById('newsletter-msg');
  if (!form || !emailInput) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    msg.textContent = '';
    emailInput.classList.remove('error', 'success');

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      emailInput.classList.add('error');
      msg.textContent = 'Podaj adres e-mail.';
      msg.style.color = 'hsl(0, 70%, 55%)';
      return;
    }

    if (!emailPattern.test(email)) {
      emailInput.classList.add('error');
      msg.textContent = 'Podaj poprawny adres e-mail.';
      msg.style.color = 'hsl(0, 70%, 55%)';
      return;
    }

    emailInput.classList.add('success');
    emailInput.disabled = true;
    form.querySelector('button[type="submit"]').disabled = true;
    msg.textContent = '✓ Dziękujemy! Zapisano na listę przypomnień.';
    msg.style.color = 'hsl(140, 50%, 45%)';
  });
}

function highlightActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a:not(.nav-cta)').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === 'index.html' && href.startsWith('#'))) {
      link.classList.add('active');
    }
  });
}

function prefillContactForm() {
  const params = new URLSearchParams(window.location.search);
  const pakiet = params.get('pakiet');
  const select = document.getElementById('service');
  if (pakiet && select) {
    const map = { jednorazowe: 'jednorazowe', abonament: 'abonament', swiateczna: 'swiateczna' };
    if (map[pakiet]) select.value = map[pakiet];
  }
}
