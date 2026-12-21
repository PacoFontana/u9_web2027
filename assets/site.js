(function () {
  'use strict';

  const links = window.U9_LINKS || {};

  // Enlaces externos centralizados en assets/config.js.
  document.querySelectorAll('[data-link]').forEach((el) => {
    const key = el.getAttribute('data-link');
    const url = typeof links[key] === 'string' ? links[key].trim() : '';
    if (!url) {
      el.classList.add('is-unconfigured');
      el.setAttribute('aria-disabled', 'true');
      return;
    }
    el.href = url;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });

  // Menú móvil accesible.
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileMenu.hidden = open;
    });
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    }));
  }

  // Acordeones: permiten abrir varios puntos y conservan el foco del teclado.
  document.querySelectorAll('.accordion-item').forEach((button) => {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      const panel = button.nextElementSibling;
      if (panel) panel.style.maxHeight = open ? null : panel.scrollHeight + 'px';
    });
  });

  // Animaciones de entrada respetando la preferencia de movimiento reducido.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  // Botón volver arriba.
  const toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 500), { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Cuenta regresiva del daño a estructuras, interpretada siempre en hora argentina.
  const damageConfig = window.U9_DAMAGE_SCHEDULE || { disabledStart: '00:00', disabledEnd: '18:00' };
  const damageCountdown = document.getElementById('damageCountdown');
  const damageStatusText = document.getElementById('damageStatusText');
  const damageCountdownLabel = document.getElementById('damageCountdownLabel');
  const damageDescription = document.getElementById('damageDescription');
  const damageIndicator = document.getElementById('damageIndicator');
  const damageDisabledStart = document.getElementById('damageDisabledStart');
  const damageDisabledEnd = document.getElementById('damageDisabledEnd');

  function parseMinutes(value) {
    const match = /^(\d{2}):(\d{2})$/.exec(String(value || '').trim());
    if (!match) return null;
    const h = Number(match[1]);
    const m = Number(match[2]);
    return h <= 23 && m <= 59 ? h * 60 + m : null;
  }

  function argentinaParts(date) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).formatToParts(date);
    const get = (type) => Number(parts.find((part) => part.type === type)?.value || 0);
    return { year: get('year'), month: get('month'), day: get('day'), hour: get('hour') === 24 ? 0 : get('hour'), minute: get('minute'), second: get('second') };
  }

  function argentinaTimestamp(year, month, day, minutes) {
    return Date.UTC(year, month - 1, day, Math.floor(minutes / 60) + 3, minutes % 60, 0, 0);
  }

  function updateDamageTimer() {
    if (!damageCountdown) return;
    const start = parseMinutes(damageConfig.disabledStart);
    const end = parseMinutes(damageConfig.disabledEnd);
    if (start === null || end === null || start === end) {
      damageCountdown.textContent = '--:--:--';
      if (damageDescription) damageDescription.textContent = 'Revisa el horario en assets/config.js.';
      return;
    }

    const now = new Date();
    const p = argentinaParts(now);
    const nowSeconds = (p.hour * 60 + p.minute) * 60 + p.second;
    const startSeconds = start * 60;
    const endSeconds = end * 60;
    const overnight = start > end;
    let disabledNow;
    let target;

    if (!overnight) {
      disabledNow = nowSeconds >= startSeconds && nowSeconds < endSeconds;
      target = disabledNow
        ? argentinaTimestamp(p.year, p.month, p.day, end)
        : nowSeconds < startSeconds
          ? argentinaTimestamp(p.year, p.month, p.day, start)
          : argentinaTimestamp(p.year, p.month, p.day + 1, start);
    } else {
      disabledNow = nowSeconds >= startSeconds || nowSeconds < endSeconds;
      target = disabledNow
        ? (nowSeconds >= startSeconds
          ? argentinaTimestamp(p.year, p.month, p.day + 1, end)
          : argentinaTimestamp(p.year, p.month, p.day, end))
        : argentinaTimestamp(p.year, p.month, p.day, start);
    }

    if (damageIndicator && damageStatusText && damageCountdownLabel && damageDescription) {
      damageIndicator.classList.toggle('is-disabled', disabledNow);
      damageIndicator.classList.toggle('is-active', !disabledNow);
      damageStatusText.textContent = disabledNow ? 'DAÑO DESACTIVADO' : 'DAÑO ACTIVADO';
      damageCountdownLabel.textContent = disabledNow ? 'SE ACTIVA EN' : 'SE DESACTIVA EN';
      damageDescription.textContent = disabledNow
        ? 'El daño a estructuras está desactivado durante este periodo. El raideo sigue permitido según las reglas del servidor.'
        : 'El daño a estructuras está activo. El raideo sigue permitido 24/7.';
    }
    if (damageDisabledStart) damageDisabledStart.textContent = damageConfig.disabledStart;
    if (damageDisabledEnd) damageDisabledEnd.textContent = damageConfig.disabledEnd;

    let diff = Math.max(0, target - now.getTime());
    const hours = Math.floor(diff / 3600000); diff %= 3600000;
    const minutes = Math.floor(diff / 60000); diff %= 60000;
    const seconds = Math.floor(diff / 1000);
    damageCountdown.textContent = [hours, minutes, seconds].map((v) => String(v).padStart(2, '0')).join(':');
  }
  updateDamageTimer();
  if (damageCountdown) window.setInterval(updateDamageTimer, 1000);
})();
