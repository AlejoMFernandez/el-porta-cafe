(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement, heroB = html.dataset.hero === 'b';
  const celu = matchMedia('(max-width: 899px)').matches;

  /* ---------- estado abierto/cerrado (todos los días 8:00 a 20:00 hs, hora de Buenos Aires) ---------- */
  const est = $('[data-estado]');
  if (est) {
    const h = +new Intl.DateTimeFormat('es-AR', { hour: 'numeric', hourCycle: 'h23', timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date());
    est.textContent = (h >= 8 && h < 20 ? 'Abierto ahora' : 'Abrimos a las 8:00 hs') + ' · 8:00 a 20:00 hs';
  }

  /* ---------- entradas con scroll ---------- */
  let io;
  const observar = () => {
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .18 });
    $$('.fe, .sube, .vinilo, .umbral, .wow-cab, .tit').forEach(el => { if (!el.classList.contains('visto')) io.observe(el); });
  };

  /* ---------- barra: aparece al pasar la primera pantalla ---------- */
  const barra = $('#barra');
  let tic = false;
  addEventListener('scroll', () => { if (tic) return; tic = true; requestAnimationFrame(() => { barra.classList.toggle('ver', scrollY > innerHeight * .8); tic = false; }); }, { passive: true });

  /* ---------- intro: el toldo se arma, se enrolla y queda como el toldo del hero ---------- */
  const revelarHero = () => {
    if (!heroB) {
      $$('.heroA .fe').forEach((f, i) => { f.style.setProperty('--d', (celu ? i * .08 : [.12, 0, .24][i]) + 's'); f.classList.add('visto'); });
      setTimeout(() => $('.vinilo').classList.add('visto'), 380);
      setTimeout(() => $('.umbral').classList.add('visto'), 520);
    } else {
      $('.wow-cab').classList.add('visto');
      const p = $('#porta-g'); p.classList.add('clac');
    }
    wow.invitar();
  };
  const fin = () => { html.classList.remove('con-intro'); observar(); };

  if (html.classList.contains('con-intro')) {
    const intro = $('#intro'), it = $('.intro-toldo'), il = $('.intro-logo');
    const tArma = celu ? 700 : 1000, tRoll = celu ? 700 : 900;
    if (celu) il.querySelector('.logo').style.animationDuration = '.6s';
    const img = $(heroB ? '.wow-escena' : '.v2 img');
    const listo = Promise.race([Promise.all([document.fonts.ready, img.decode ? img.decode().catch(() => {}) : 0]), new Promise(r => setTimeout(r, celu ? 1200 : 1800))]);
    Promise.all([listo, new Promise(r => setTimeout(r, tArma))]).then(() => {
      const dest = heroB ? $('.wow-logo') : $('.toldo-logo');
      const r = dest.getBoundingClientRect();
      il.style.transition = `left ${tRoll}ms cubic-bezier(.75,0,.2,1), top ${tRoll}ms cubic-bezier(.75,0,.2,1), width ${tRoll}ms cubic-bezier(.75,0,.2,1), transform ${tRoll}ms cubic-bezier(.75,0,.2,1)`;
      il.style.left = (r.left + r.width / 2) + 'px'; il.style.top = (r.top + r.height / 2) + 'px'; il.style.width = r.width + 'px';
      il.style.transform = 'translate(-50%,-50%) rotate(0deg)';
      it.style.transitionDuration = tRoll + 'ms';
      if (heroB) { it.style.opacity = '0'; it.style.transition = `opacity ${tRoll}ms ease`; }
      else it.style.height = $('.toldo').getBoundingClientRect().height + 'px';
      setTimeout(() => { revelarHero(); html.classList.add('intro-fuera'); }, tRoll - 60);
      setTimeout(() => { intro.remove(); fin(); }, tRoll + 380);
    });
  } else { requestAnimationFrame(() => { revelarHero(); observar(); }); }

  /* ---------- WOW: pasalo por el porta ---------- */
  const C = { esp: '#3B2418', crema: '#9A6435', leche: '#F1E6CF', espuma: '#FFF9EE', amer: '#5E3A22', choco: '#5A3320', pist: '#B7C46F', matcha: '#7FA24A', frut: '#D7354A', chai: '#C08A55', tonica: '#F3E4AE', almib: '#EFA13A', alm: '#F4ECDD' };
  const B = [
    { id: 'espresso', n: 'Espresso', p: 4800, d: 'Un shot corto e intenso de nuestro café de especialidad, recién molido.', c: [['esp', .2], ['crema', .05]], foto: 'extraccion' },
    { id: 'doppio', n: 'Doppio', p: 5200, d: 'Doble espresso: el doble de café, la misma intensidad.', c: [['esp', .32], ['crema', .06]] },
    { id: 'americano', n: 'Americano', p: 5300, d: 'Espresso alargado con agua. Suave, para tomar despacio.', c: [['amer', .7], ['crema', .04]] },
    { id: 'flat-white', n: 'Flat white', p: 6000, d: 'Espresso con leche texturizada y una capa finita de espuma.', c: [['esp', .2], ['leche', .44], ['espuma', .06]], foto: 'latte-pour' },
    { id: 'latte', n: 'Latte', p: 6000, d: 'Espresso con mucha leche cremosa y espuma suave.', c: [['esp', .16], ['leche', .56], ['espuma', .1]], foto: 'latte' },
    { id: 'capuccino', n: 'Capuccino', p: 6000, d: 'Espresso, leche y una buena capa de espuma. Italiano, con cacao y canela.', c: [['esp', .2], ['leche', .34], ['espuma', .26]], foto: 'capu' },
    { id: 'espresso-tonic', n: 'Espresso tonic', p: 7100, d: 'Café, tónica, naranja en almíbar, hielo y rodaja de naranja.', c: [['almib', .14], ['tonica', .46], ['esp', .24]], foto: 'espresso-tonic', solo: 'frio', tonic: 1 },
    { id: 'mocha', n: 'Mocha', p: 7100, d: 'Espresso con chocolate y leche.', c: [['choco', .18], ['esp', .16], ['leche', .4], ['espuma', .08]] },
    { id: 'pistacho-latte', n: 'Pistacho latte', p: 7500, d: 'Nuestro latte con pistacho. De los más pedidos.', c: [['pist', .16], ['esp', .16], ['leche', .42], ['espuma', .08]] },
    { id: 'matcha-latte', n: 'Matcha latte', p: 7500, d: 'Té matcha batido con leche. Pedilo con un avocado toast de masa madre.', c: [['leche', .46], ['matcha', .32]], foto: 'matcha' },
    { id: 'strawberry-matcha', n: 'Strawberry matcha', p: 8500, d: 'Leche de almendras, té matcha y sirup de frutillas artesanal.', c: [['frut', .22], ['alm', .34], ['matcha', .26]], foto: 'strawberry-matcha', solo: 'frio' },
    { id: 'chai-latte', n: 'Chai latte', p: 7500, d: 'Chai especiado con leche y espuma.', c: [['chai', .34], ['leche', .36], ['espuma', .1]] },
  ];
  const plata = n => '$' + n.toLocaleString('es-AR');
  const sw = b => `linear-gradient(to top, ${b.c.map(([k, f], i, a) => { const s = a.slice(0, i).reduce((t, x) => t + x[1], 0), e = s + f, tot = a.reduce((t, x) => t + x[1], 0); return `${C[k]} ${s / tot * 100}% ${e / tot * 100}%`; }).join(',')})`;

  const juego = $('[data-wow]'), esc = $('.wow-escena'), ficha = $('.wow-ficha'), info = $('.wf-info'), inv = $('.wf-invita');
  const liq = { caliente: $('.liq-c'), frio: $('.liq-f') };
  const CAJA = { caliente: { y0: 476, h: 214 }, frio: { y0: 490, h: 276 } };
  const NS = 'http://www.w3.org/2000/svg';
  let actual = null, temp = 'caliente', anim = 0;

  // fichas: 6 a cada lado en desktop; en el celu, 3 columnas debajo del vaso
  B.forEach((b, i) => {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'ficha'; el.dataset.id = b.id; el.setAttribute('aria-pressed', 'false');
    el.style.setProperty('--sw', sw(b)); el.style.setProperty('--i', i);
    el.innerHTML = `<i aria-hidden="true"></i><span>${b.n}</span>`;
    el.addEventListener('click', () => elegir(b));
    $(i < 6 || celu ? '.wow-fichas--izq' : '.wow-fichas--der').appendChild(el);
  });

  function servir(b, t) {
    cancelAnimationFrame(anim);
    const g = liq[t], caja = CAJA[t];
    g.innerHTML = '';
    const capas = b.c.map(([k, f]) => { const r = document.createElementNS(NS, 'rect'); r.setAttribute('x', 190); r.setAttribute('width', 220); r.setAttribute('fill', C[k]); r.setAttribute('height', 0); r.setAttribute('y', caja.y0); g.appendChild(r); return { r, h: f * caja.h }; });
    const total = capas.reduce((s, c) => s + c.h, 0);
    esc.dataset.temp = t; esc.classList.toggle('tonic', !!b.tonic && t === 'frio'); esc.classList.remove('servido');
    esc.style.setProperty('--chorro', C[b.c.find(([k]) => k === 'esp' || k === 'matcha' || k === 'amer')?.[0] || b.c[0][0]]);
    const chs = $$('.ch'), dur = celu ? 900 : 1150, t0 = performance.now();
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const paso = now => {
      const k = quieto ? 1 : Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 2.2);
      let nivel = e * total, acum = 0;
      capas.forEach(c => { const h = Math.max(0, Math.min(c.h, nivel - acum)); c.r.setAttribute('height', h); c.r.setAttribute('y', caja.y0 - acum - h); acum += c.h; });
      const sup = caja.y0 - Math.min(nivel, total), largo = k < .92 ? Math.max(0, sup - 168) : 0;
      chs.forEach(ch => ch.setAttribute('height', largo));
      if (k < 1) anim = requestAnimationFrame(paso); else esc.classList.add('servido');
    };
    anim = requestAnimationFrame(paso);
  }

  function pintarFicha(b) {
    $('.wf-nom').textContent = b.n + (temp === 'frio' && !b.solo ? ' frío' : '');
    $('.wf-desc').textContent = b.d;
    $('.wf-precio').textContent = plata(b.p);
    const img = $('.wf-foto img');
    $('.wf-foto').style.setProperty('--sw', sw(b));
    if (b.foto) { img.src = `img/c/${b.foto}.webp`; img.alt = b.n; } else { img.removeAttribute('src'); img.setAttribute('src', ''); img.alt = ''; }
    $$('.wf-temp button').forEach(x => { const on = x.dataset.t === temp; x.setAttribute('aria-checked', on); x.disabled = !!b.solo && x.dataset.t !== b.solo; });
  }

  function elegir(b) {
    juego.classList.remove('invita');
    const venia = actual && actual.solo; actual = b; if (b.solo) temp = b.solo; else if (venia) temp = 'caliente';
    $$('.ficha').forEach(f => f.setAttribute('aria-pressed', f.dataset.id === b.id));
    inv.hidden = true; info.hidden = false; info.classList.remove('entra'); void info.offsetWidth; info.classList.add('entra');
    pintarFicha(b);
    const p = $('#porta-g'); p.classList.remove('clac'); void p.getBBox(); p.classList.add('clac');
    servir(b, temp);
  }
  $$('.wf-temp button').forEach(x => x.addEventListener('click', () => {
    if (!actual || x.disabled || temp === x.dataset.t) return;
    temp = x.dataset.t; pintarFicha(actual); servir(actual, temp);
  }));

  const toast = $('#toast'); let tt;
  const avisar = (txt) => { toast.textContent = txt; toast.classList.add('ver'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('ver'), 2200); };
  $('.wf-sumar').addEventListener('click', (e) => {
    if (!actual) return;
    const s = e.currentTarget; s.classList.add('lleno'); setTimeout(() => s.classList.remove('lleno'), 500);
    const k = window.kit;
    if (k && k.carrito) k.carrito.agregar(actual.id, 1, { origen: s, ...(actual.solo ? {} : { opc: { temp } }) });
    avisar(`Sumado: ${actual.n}${actual.solo ? '' : temp === 'frio' ? ' · frío' : ' · a 65°'}`);
  });

  /* ---------- menú (celu y tablet) ---------- */
  const menu = $('#menu'), bMenu = $('[data-menu]');
  let yMenu = 0;
  const cerrarMenu = () => { if (menu.hidden) return; menu.classList.remove('abierto'); bMenu.setAttribute('aria-expanded', 'false'); document.body.style.cssText = ''; scrollTo(0, yMenu); setTimeout(() => { menu.hidden = true; }, 280); };
  bMenu.addEventListener('click', () => {
    if (!menu.hidden) return cerrarMenu();
    yMenu = scrollY; menu.hidden = false; requestAnimationFrame(() => menu.classList.add('abierto'));
    bMenu.setAttribute('aria-expanded', 'true');
    document.body.style.cssText = `position:fixed;top:-${yMenu}px;left:0;right:0`;
  });
  $$('#menu a').forEach(a => a.addEventListener('click', (e) => {
    const h = a.getAttribute('href'); if (!h.startsWith('#')) return;
    e.preventDefault(); cerrarMenu(); setTimeout(() => $(h)?.scrollIntoView({ behavior: 'smooth' }), 300);
  }));
  addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });

  /* ---------- estado en "Cómo llegar" ---------- */
  const e2 = $('[data-estado2]');
  if (e2) {
    const ahora = new Intl.DateTimeFormat('es-AR', { hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date()).split(':').map(Number);
    const m = ahora[0] * 60 + ahora[1], ab = m >= 480 && m < 1200;
    e2.textContent = ab ? `Abierto ahora · cerramos a las 20:00 hs` : `Ahora cerrado · abrimos a las 8:00 hs`;
    e2.classList.toggle('abierto', ab);
  }

  /* ---------- arrastre con el mouse en las filas deslizables ---------- */
  $$('[data-arrastre]').forEach(fila => {
    let x0 = 0, s0 = 0, abajo = false, movio = false;
    fila.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || fila.scrollWidth <= fila.clientWidth + 2) return; abajo = true; movio = false; x0 = e.clientX; s0 = fila.scrollLeft; fila.classList.add('arrastrando'); });
    addEventListener('pointermove', e => { if (!abajo) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) movio = true; fila.scrollLeft = s0 - dx; });
    addEventListener('pointerup', () => { if (!abajo) return; abajo = false; fila.classList.remove('arrastrando'); });
    fila.addEventListener('click', e => { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; } }, true);
    fila.addEventListener('dragstart', e => e.preventDefault());
  });

  /* ---------- la píldora del panel no tapa el hero ni el WOW en el celu ---------- */
  const zonas = new Set();
  const ioz = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? zonas.add(e.target) : zonas.delete(e.target)); html.classList.toggle('en-zona', zonas.size > 0); }, { threshold: .25 });
  $$('.heroA, .wow, #carta').forEach(z => ioz.observe(z));

  const wow = { invitar() { if (!actual) juego.classList.add('invita'); } };
  esc.dataset.temp = 'caliente';
})();
