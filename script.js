'use strict';

/* =========================================================
   Picadas Pergamino (propuesta no oficial) — comportamiento
   Todo lo editable está en CONFIG, PRODUCTS y CALC.
   ========================================================= */

/* ---------- CONFIGURACIÓN ---------- */
const CONFIG = {
  // PLACEHOLDER: reemplazar por el número real, solo dígitos y con código de país.
  // Ejemplo Argentina (celular): 549 + código de área sin 0 + número, sin el 15.
  whatsappNumber: '5492477699604',
  placeholderNumber: '5490000000000',
  businessName: 'Picadas Pergamino',
};

const PHOTO_IDS = {
  'hero': 'photo-1784294460349-591c4cd81400',
  'premium': 'photo-1773754109448-13d2af138059',
  'estandar': 'photo-1616631124348-c63521eb484c',
  'dulce': 'photo-1767500536243-bf6807a331e4',
  'picaditas': 'photo-1769772619357-216a3085f718',
  'regalitos': 'photo-1695606392727-d8b959879721',
  'fiestas': 'photo-1678572823447-45fc146df43c',
  'antipasto': 'photo-1614874044863-95c6cc6b6cf3',
  'mesa': 'photo-1764236307312-6ead0505ad3a',
  'salame': 'photo-1768758922609-fd805f703507',
  'quesos': 'photo-1707079288822-be30b3d1de72',
  'cortes': 'photo-1620578504566-6d883f9aaddb',
  'aceitunas': 'photo-1767500536251-e9781c0b5eb5',
  'queso-corte': 'photo-1558221693-89a565d7ecd8',
  'chorizo': 'photo-1769772511161-08b61a55f553',
  'colgados': 'photo-1529241160658-a8a2a0d86620',
  'tabla': 'photo-1774689338470-e4ae7d63670d',
};
const photoCdn = (name, w = 900) => `https://images.unsplash.com/${PHOTO_IDS[name]}?auto=format&fit=crop&w=${w}&q=75`;

/* ---------- PRODUCTOS (datos del perfil de Instagram; precios a confirmar) ----------
   category: tablas | chicas | regalos */
const PRODUCTS = [
  { id: 'premium', name: 'Picada Premium', category: 'tablas',
    desc: 'Jamón crudo, jamón cocido, bondiola, salame, salame milán, mortadela, queso tybo, azul y cáscara colorada, aceitunas, tomates cherry y pan. Para 3 a 10 personas.',
    image: 'assets/fotos/premium.jpg', cdn: photoCdn('premium'), imageAlt: 'Tabla de picada con salames, quesos y frutas', pos: '50% 50%' },
  { id: 'estandar', name: 'Picada Estándar', category: 'tablas',
    desc: 'Jamón cocido, salame, salame milán, mortadela, queso tybo, azul y cáscara colorada, aceitunas, tomates cherry y pan. Para 3 a 10 personas.',
    image: 'assets/fotos/estandar.jpg', cdn: photoCdn('estandar'), imageAlt: 'Fiambres con verduras y pan sobre una tabla', pos: '50% 50%' },
  { id: 'fiestas', name: 'Edición Fiestas', category: 'tablas',
    desc: 'Para el 24 y el 31 de diciembre. Premium o Estándar, para 3, 4, 6 y hasta 10 personas. Reservá con tiempo.',
    image: 'assets/fotos/fiestas.jpg', cdn: photoCdn('fiestas'), imageAlt: 'Mesa servida con distintas comidas', pos: '50% 50%' },
  { id: 'picaditas', name: 'Picaditas', category: 'chicas',
    desc: 'Una versión chica con salame, pan, tomates y aceitunas. Ideal para un antojo o para dos.',
    image: 'assets/fotos/picaditas.jpg', cdn: photoCdn('picaditas'), imageAlt: 'Salame con pan, tomates y aceitunas', pos: '50% 50%' },
  { id: 'dulce', name: 'Picada Dulce', category: 'chicas',
    desc: 'Una tabla con frutas y quesos para cerrar la mesa o para regalar.',
    image: 'assets/fotos/dulce.jpg', cdn: photoCdn('dulce'), imageAlt: 'Tabla con frutas, quesos y pan', pos: '50% 50%' },
  { id: 'regalitos', name: 'Regalitos', category: 'regalos',
    desc: 'Tablas listas para sorprender. Consultanos opciones y armamos el regalo.',
    image: 'assets/fotos/regalitos.jpg', cdn: photoCdn('regalitos'), imageAlt: 'Tabla de madera con variedad de comida', pos: '50% 50%' },
];

/* ---------- GALERÍA DE EJEMPLO (reemplazar por fotos reales) ---------- */
const GALLERY = [
  { src: 'assets/fotos/salame.jpg', cdn: photoCdn('salame', 800), alt: 'Salame en rodajas sobre una tabla de madera' },
  { src: 'assets/fotos/quesos.jpg', cdn: photoCdn('quesos', 800), alt: 'Tabla de madera con distintos quesos' },
  { src: 'assets/fotos/aceitunas.jpg', cdn: photoCdn('aceitunas', 800), alt: 'Tabla con pan, aceitunas y fiambres' },
  { src: 'assets/fotos/cortes.jpg', cdn: photoCdn('cortes', 800), alt: 'Fiambre en rodajas sobre tabla' },
  { src: 'assets/fotos/queso-corte.jpg', cdn: photoCdn('queso-corte', 800), alt: 'Queso en rodajas' },
  { src: 'assets/fotos/chorizo.jpg', cdn: photoCdn('chorizo', 800), alt: 'Un salame entero con rodajas y pan' },
  { src: 'assets/fotos/colgados.jpg', cdn: photoCdn('colgados', 800), alt: 'Embutidos colgados' },
  { src: 'assets/fotos/tabla.jpg', cdn: photoCdn('tabla', 800), alt: 'Tabla con quesos, fiambres, frutas y frutos secos' },
];

const CATEGORY_LABELS = { todos: 'todas las picadas', tablas: 'tablas', chicas: 'picadas chicas y dulces', regalos: 'regalos' };

/* ---------- DATOS DE LA CALCULADORA (ESTIMACIÓN DE EJEMPLO) ----------
   perPerson = gramos por persona según el momento; appetite = multiplicador. */
const CALC = {
  minP: 1,
  maxP: 40,
  perPerson: { picoteo: 130, principal: 260 },
  appetite: { low: 0.8, normal: 1, high: 1.25 },
  split: [
    { label: 'Fiambres y salames', pct: 0.4, color: '#c7534a' },
    { label: 'Quesos', pct: 0.3, color: '#e3b866' },
    { label: 'Aceitunas y cherry', pct: 0.15, color: '#8c9a4a' },
    { label: 'Pan', pct: 0.15, color: '#d09a5a' },
  ],
};

/* ---------- UTILIDADES ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n) => n.toLocaleString('es-AR');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Arma el enlace de WhatsApp con el texto ya preparado. */
function waLink(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
const isPlaceholderNumber = () => CONFIG.whatsappNumber === CONFIG.placeholderNumber;

let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

/** Convierte un enlace en CTA de WhatsApp. */
function bindWhatsApp(link, text) {
  link.href = waLink(text);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.dataset.waReady = 'true';
}

/* ---------- ANIMACIONES: APARICIÓN, PROGRESO Y PARALLAX ---------- */
let revealObserver;
function observeReveals(root = document) {
  const items = $$('[data-reveal]:not(.in)', root);
  if (!items.length) return;
  if (!revealObserver) {
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in');
        revealObserver.unobserve(el);
        // Las tarjetas de producto sueltan la animación de entrada para poder inclinarse
        if (el.classList.contains('product')) {
          setTimeout(() => {
            el.removeAttribute('data-reveal');
            el.classList.remove('in');
            el.style.removeProperty('--d');
          }, 1500);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  items.forEach((el) => revealObserver.observe(el));
}

function initScrollEffects() {
  const header = $('.site-header');
  const progress = $('#progress');
  const heroMedia = $('#hero-media');
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', y > 12);
    progress.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    if (!reduceMotion && y < window.innerHeight * 1.3) heroMedia.parentElement.style.setProperty('--py', `${(y * 0.16).toFixed(1)}px`);
    if (!reduceMotion) {
      $$('[data-parallax]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
        const offset = (r.top + r.height / 2 - window.innerHeight / 2) * parseFloat(el.dataset.parallax);
        el.style.setProperty('--pp', `${(-offset).toFixed(1)}px`);
      });
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ---------- WHATSAPP: CTA GENERALES ---------- */
function initWhatsAppLinks() {
  $$('[data-wa]').forEach((link) => bindWhatsApp(link, link.dataset.wa));
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-wa-ready]');
    if (link && isPlaceholderNumber()) {
      showToast('Número de demostración. Configuralo en script.js (CONFIG).');
    }
  });
  const note = $('#wa-note');
  if (note && isPlaceholderNumber()) {
    note.textContent = 'Demo: el número de WhatsApp es un marcador. Se configura en CONFIG.whatsappNumber, dentro de script.js.';
  }
}

/* ---------- PRODUCTOS + FILTROS ---------- */
function renderProducts() {
  const grid = $('#product-grid');
  grid.innerHTML = PRODUCTS.map((p, i) => {
    const media = `<div class="product-media" data-name="${esc(p.name)}"><img class="photo" src="${esc(p.image)}" data-cdn="${esc(p.cdn)}" data-fallback="tile" onerror="photoFallback(this)" alt="${esc(p.imageAlt || '')}" style="object-position:${esc(p.pos || '50% 50%')}" loading="lazy" width="900" height="560"><span class="badge">Foto ilustrativa</span></div>`;
    return `<li class="card product" data-reveal style="--d:${(i % 3) * 0.1}s" data-category="${esc(p.category)}" data-id="${esc(p.id)}">
      ${media}
      <div class="product-body">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="product-foot">
          <span class="price">Precio a confirmar</span>
          <a class="btn btn-small btn-glass" href="#contacto" data-product="${esc(p.name)}" aria-label="Consultar por ${esc(p.name)} por WhatsApp">Consultar</a>
        </div>
      </div>
    </li>`;
  }).join('');

  $$('a[data-product]', grid).forEach((link) =>
    bindWhatsApp(link, `Hola Picadas Pergamino, quiero consultar por: ${link.dataset.product}.`)
  );

  // Inclinación suave siguiendo el puntero (solo mouse, sin movimiento reducido)
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.product', grid).forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }
}

function initFilters() {
  const buttons = $$('.chip[data-filter]');
  const status = $('#filter-status');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let visible = 0;
      $$('#product-grid .product').forEach((card) => {
        const show = filter === 'todos' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) {
          card.removeAttribute('data-reveal');
          card.classList.remove('in', 'pop');
          card.style.setProperty('--i', visible);
          void card.offsetWidth; // reinicia la animación
          card.classList.add('pop');
          visible += 1;
        }
      });
      status.textContent = `Mostrando ${visible} ${visible === 1 ? 'producto' : 'productos'}: ${CATEGORY_LABELS[filter]}.`;
    });
  });
}

/* ---------- GRÁFICO DE LA TABLA (QUÉ LLEVA) ---------- */
function initDonut() {
  const host = $('#donut');
  const legend = $('#donut-legend');
  if (!host || !legend) return;

  let cum = 0;
  const circles = CALC.split.map((s, i) => {
    const html = `<circle data-i="${i}" cx="85" cy="85" r="70" pathLength="100" stroke="${s.color}" stroke-dasharray="0 100" stroke-dashoffset="${(-cum * 100).toFixed(2)}"/>`;
    cum += s.pct;
    return html;
  }).join('');
  host.innerHTML = `<svg viewBox="0 0 170 170" aria-hidden="true">${circles}</svg><div class="donut-center"><strong>100 %</strong><span>de la tabla</span></div>`;

  legend.innerHTML = CALC.split.map((s, i) =>
    `<li><button type="button" data-i="${i}"><span class="name"><i class="dot" style="background:${s.color}"></i>${esc(s.label)}</span><strong>${Math.round(s.pct * 100)} %</strong></button></li>`
  ).join('');

  const svg = $('svg', host);
  const strong = $('.donut-center strong', host);
  const label = $('.donut-center span', host);
  const segs = $$('circle', svg);
  const buttons = $$('button', legend);

  const focusSeg = (i) => {
    svg.classList.toggle('dim', i !== null);
    segs.forEach((c, k) => c.classList.toggle('on', k === i));
    buttons.forEach((b, k) => b.classList.toggle('on', k === i));
    if (i === null) { strong.textContent = '100 %'; label.textContent = 'de la tabla'; }
    else { strong.textContent = `${Math.round(CALC.split[i].pct * 100)} %`; label.textContent = CALC.split[i].label; }
  };
  segs.forEach((c, i) => {
    c.addEventListener('pointerenter', () => focusSeg(i));
    c.addEventListener('pointerleave', () => focusSeg(null));
  });
  buttons.forEach((b, i) => {
    b.addEventListener('pointerenter', () => focusSeg(i));
    b.addEventListener('pointerleave', () => focusSeg(null));
    b.addEventListener('focus', () => focusSeg(i));
    b.addEventListener('blur', () => focusSeg(null));
  });

  // Se dibuja cuando entra en pantalla
  const draw = () => segs.forEach((c, i) => c.setAttribute('stroke-dasharray', `${Math.max(0, CALC.split[i].pct * 100 - 1.4).toFixed(2)} 100`));
  if (!('IntersectionObserver' in window)) { draw(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { draw(); io.disconnect(); }
  }, { threshold: 0.4 });
  io.observe(host);
}

/* ---------- CALCULADORA ---------- */
function parsePeople(raw) {
  const clean = raw.trim();
  if (clean === '') return { error: 'Ingresá cuántas personas son.' };
  if (!/^\d+$/.test(clean)) return { error: 'Escribí solo números enteros, por ejemplo 8.' };
  const value = parseInt(clean, 10);
  if (value < CALC.minP) return { error: 'Tiene que ser al menos 1 persona.' };
  if (value > CALC.maxP) return { error: `Para más de ${CALC.maxP} personas, consultanos por WhatsApp.` };
  return { value };
}

function setFieldError(input, errorEl, message) {
  if (message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    input.removeAttribute('aria-invalid');
    void input.offsetWidth;
    input.setAttribute('aria-invalid', 'true');
  } else {
    errorEl.textContent = '';
    errorEl.hidden = true;
    input.removeAttribute('aria-invalid');
  }
}

/** Anima el número de 0 al valor final. */
function countUp(el, target) {
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / 900);
    el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initCalculator() {
  const form = $('#calc-form');
  const input = $('#weight');
  const error = $('#weight-error');
  const result = $('#result');
  form.addEventListener('input', () => { result.hidden = true; });
  input.addEventListener('input', () => setFieldError(input, error, ''));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const parsed = parsePeople(input.value);
    if (parsed.error) { setFieldError(input, error, parsed.error); result.hidden = true; input.focus(); return; }
    setFieldError(input, error, '');

    const tipo = form.species.value === 'premium' ? 'Premium' : 'Estándar';
    const momento = form.age.value;
    const hambre = form.activity.value;
    const perPerson = Math.round(CALC.perPerson[momento] * CALC.appetite[hambre]);
    const total = Math.round((parsed.value * perPerson) / 10) * 10;

    $('#result-meals').textContent = `Son unos ${fmt(perPerson)} g por persona.`;
    $('#stack-bar').innerHTML = CALC.split.map((s, i) => `<span style="flex:${s.pct};background:${s.color};animation-delay:${i * 90}ms"></span>`).join('');
    $('#breakdown').innerHTML = CALC.split.map((s) =>
      `<li><span class="name"><i class="dot" style="background:${s.color}"></i>${esc(s.label)} (${Math.round(s.pct * 100)} %)</span><strong>${fmt(Math.round(total * s.pct))} g</strong></li>`
    ).join('');

    const momentoLabel = $('#age').selectedOptions[0].textContent.toLowerCase();
    const hambreLabel = { low: 'liviano', normal: 'normal', high: 'abundante' }[hambre];
    const text = `Hola Picadas Pergamino, usé la calculadora de la web: picada ${tipo} para ${fmt(parsed.value)} personas, ${momentoLabel}, apetito ${hambreLabel}. Me dio unos ${fmt(total)} g en total. ¿Me ayudan a armar el pedido?`;
    bindWhatsApp($('#result-wa'), text);

    result.hidden = false;
    countUp($('#result-total'), total);
    pawBurst();
    result.focus({ preventScroll: true });
    result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
  });
}

/* ---------- FORMULARIO DE CONTACTO ---------- */
function initContactForm() {
  const form = $('#contact-form');
  const nameInput = $('#c-name');
  const msgInput = $('#c-msg');
  const nameError = $('#c-name-error');
  const msgError = $('#c-msg-error');

  nameInput.addEventListener('input', () => setFieldError(nameInput, nameError, ''));
  msgInput.addEventListener('input', () => setFieldError(msgInput, msgError, ''));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const msg = msgInput.value.trim();
    let firstInvalid = null;

    if (name.length < 2) {
      setFieldError(nameInput, nameError, 'Escribí tu nombre (al menos 2 letras).');
      firstInvalid = nameInput;
    } else setFieldError(nameInput, nameError, '');

    if (msg.length < 5) {
      setFieldError(msgInput, msgError, 'Contanos tu consulta en pocas palabras (al menos 5 caracteres).');
      firstInvalid = firstInvalid || msgInput;
    } else setFieldError(msgInput, msgError, '');

    if (firstInvalid) { firstInvalid.focus(); return; }

    const pet = form.pet.value;
    const text = `Hola Picadas Pergamino, soy ${name}. Me interesa: ${pet}. ${msg}`;
    if (isPlaceholderNumber()) showToast('Número de demostración. Configuralo en script.js (CONFIG).');
    window.open(waLink(text), '_blank', 'noopener');
  });
}

/* ---------- BARRA DE PESTAÑAS: SECCIÓN ACTIVA ---------- */
function initTabSpy() {
  const links = $$('[data-tab-link]');
  const sections = $$('main section[data-tab]');
  if (!('IntersectionObserver' in window)) return;

  const setActive = (tab) => {
    links.forEach((a) => {
      if (a.dataset.tabLink === tab) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    movePill();
  };
  window.addEventListener('resize', movePill);
  setActive('inicio');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.dataset.tab); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => observer.observe(s));
}


/* ---------- EFECTOS EXTRA ---------- */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Título del inicio palabra por palabra. */
function initHeroTitle() {
  const title = $('[data-split]');
  if (!title || reduceMotion) return;
  const words = title.textContent.trim().split(/\s+/);
  title.setAttribute('aria-label', words.join(' '));
  title.innerHTML = words.map((w, i) =>
    `<span class="w" aria-hidden="true"><span class="${w.toLowerCase() === 'compartir' ? 'shine' : ''}" style="--i:${i}">${esc(w)}</span></span>`
  ).join(' ');
}

/** Huellitas que suben flotando (decoración). */
function initPaws() {
  if (reduceMotion) return;
  $$('.paws').forEach((box) => {
    const n = window.innerWidth < 700 ? 6 : 10;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      const size = 18 + Math.random() * 30;
      p.style.cssText = `left:${(Math.random() * 96).toFixed(1)}%;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;` +
        `animation-duration:${(14 + Math.random() * 14).toFixed(1)}s;animation-delay:${(-Math.random() * 20).toFixed(1)}s;` +
        `--r0:${(-30 + Math.random() * 20).toFixed(0)}deg;--r1:${(10 + Math.random() * 30).toFixed(0)}deg`;
      box.appendChild(p);
    }
  });
}

/** Galería: se arma desde GALLERY y se arrastra con el mouse. */
function initGallery() {
  const list = $('#gallery');
  if (!list) return;
  list.innerHTML = GALLERY.map((g) =>
    `<li class="shot"><img src="${esc(g.src)}" data-cdn="${esc(g.cdn)}" data-fallback="remove" alt="${esc(g.alt)}" loading="lazy" draggable="false" onerror="photoFallback(this)"><span>Foto ilustrativa</span></li>`
  ).join('');

  if (!finePointer) return;
  let down = false, startX = 0, startLeft = 0, moved = false;
  list.addEventListener('pointerdown', (e) => { down = true; moved = false; startX = e.clientX; startLeft = list.scrollLeft; });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) { moved = true; list.classList.add('drag'); }
    list.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    list.classList.remove('drag');
  });
}

/** Luz en tarjetas, brillo del cursor, parallax del inicio, botones magnéticos y ripple. */
function initPointerFX() {
  // Ripple al tocar un botón (también en celular)
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn || reduceMotion) return;
    const r = btn.getBoundingClientRect();
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    btn.appendChild(dot);
    setTimeout(() => dot.remove(), 750);
  });

  if (!finePointer) return;

  // Luz que sigue al puntero dentro de cada tarjeta
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  if (reduceMotion) return;

  // Brillo suave que sigue al cursor
  const glow = $('.cursor-glow');
  let gx = 0, gy = 0, pending = false;
  document.addEventListener('pointermove', (e) => {
    gx = e.clientX; gy = e.clientY;
    glow.classList.add('on');
    if (!pending) {
      pending = true;
      requestAnimationFrame(() => {
        glow.style.setProperty('--cx', `${gx}px`);
        glow.style.setProperty('--cy', `${gy}px`);
        pending = false;
      });
    }
  });
  document.addEventListener('pointerleave', () => glow.classList.remove('on'));

  // Parallax del fondo del inicio con el mouse
  const hero = $('#inicio');
  const bg = $('.hero-bg');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    bg.style.setProperty('--hx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    bg.style.setProperty('--hy', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  });

  // Botones principales con efecto imán
  $$('.btn-primary, .hero-card').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/** Pastilla que se desliza en la barra de pestañas del celular. */
function movePill() {
  const pill = $('.tab-pill');
  const active = $('[data-tab-link][aria-current="true"]');
  if (!pill || !active || !active.offsetWidth) return;
  pill.style.width = `${active.offsetWidth}px`;
  pill.style.transform = `translateX(${active.offsetLeft}px)`;
}

/** Explosión de huellitas al mostrar el resultado de la calculadora. */
function pawBurst() {
  if (reduceMotion) return;
  const box = $('#result');
  const colors = CALC.split.map((s) => s.color);
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('i');
    const angle = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 130;
    p.className = 'paw-pop';
    p.style.cssText = `--x:${22 + Math.random() * 16}%;--y:${60 + Math.random() * 30}px;--dx:${(Math.cos(angle) * dist).toFixed(0)}px;--dy:${(Math.sin(angle) * dist - 40).toFixed(0)}px;` +
      `--r:${(Math.random() * 360 - 180).toFixed(0)}deg;--c:${colors[i % colors.length]};width:${14 + Math.random() * 14}px;height:${14 + Math.random() * 14}px`;
    box.appendChild(p);
    setTimeout(() => p.remove(), 1300);
  }
}

/* ---------- INICIO ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeroTitle();
  initPaws();
  renderProducts();
  initGallery();
  initFilters();
  initWhatsAppLinks();
  initDonut();
  initCalculator();
  initContactForm();
  initTabSpy();
  initScrollEffects();
  initPointerFX();
  observeReveals();
  window.addEventListener('load', movePill);
});
