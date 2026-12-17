import { initKit } from '../kit/kit.js?v=1';

const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WA = 'https://wa.me/5491144131011';

/* ---------- carta en inglés (su carta impresa ya tiene versión en inglés) ---------- */
const EN_CAT = { clasicos: 'Specialty coffee', especiales: 'Specials', laminados: 'Pastries', panificados: 'Chipas & bread', brunch: 'Brunch', combos: 'Combos', mediodia: 'Lunch', dulces: 'Sweets', pasteleria: 'Cakes', sintacc: 'Gluten free', bebidas: 'Cold drinks', alcohol: 'Drinks', llevar: 'To go' };
const EN = {
  'Café con leche': 'Coffee with milk', 'Capuccino italiano': 'Italian cappuccino', 'Té en hebras': 'Loose leaf tea', 'Chocolatada': 'Chocolate milk', 'Extra shot de café': 'Extra espresso shot',
  'Café marroc': 'Marroc coffee', 'Frappuccino dulce de leche': 'Dulce de leche frappuccino', 'Frappuccino chocolate': 'Chocolate frappuccino', 'Frappuccino pistacho': 'Pistachio frappuccino', 'Frappuccino marroc': 'Marroc frappuccino', 'Pistacho latte': 'Pistachio latte', 'Vainilla latte': 'Vanilla latte',
  'Medialuna': 'Medialuna (Argentine croissant)', 'Medialuna dulce de leche o pastelera': 'Medialuna with dulce de leche or custard', 'Croissant dulce de leche o pastelera': 'Croissant with dulce de leche or custard', 'Palmerita': 'Palmier', 'Roll de canela': 'Cinnamon roll', 'Roll de nutella': 'Nutella roll',
  'Chipa': 'Chipa (cheese bread)', 'Chipa sándwich': 'Chipa sandwich', 'Scon de queso': 'Cheese scone', 'Scon sándwich': 'Scone sandwich', 'Pan de campo': 'Country loaf', 'Pan de campo integral': 'Wholewheat country loaf', 'Pan brioche': 'Brioche loaf',
  'Tostadas': 'Toast', 'Medialuna jamón y queso': 'Ham & cheese medialuna', 'Croissant jamón y queso': 'Ham & cheese croissant', 'Yoghurt con granola y frutas de estación': 'Yoghurt with granola and seasonal fruit', 'Tostado de jamón y queso': 'Ham & cheese toastie', 'Omelette de jamón y queso': 'Ham & cheese omelette',
  'Ensalada César': 'Caesar salad', 'Ensalada de peras': 'Pear salad', 'Tarta': 'Savoury tart', 'Tostón de hummus': 'Hummus toast',
  'Cookie de manteca': 'Butter cookie', 'Alfajor de almendras': 'Almond alfajor', 'Alfajor de frutos rojos': 'Berry alfajor', 'Budín': 'Loaf cake', 'Torta de manzana': 'Apple cake', 'Cheesecake de frutos rojos': 'Berry cheesecake', 'Torta de chocolate': 'Chocolate cake', 'Cuadrado': 'Bar',
  'Agua con o sin gas': 'Still or sparkling water', 'Gaseosa': 'Soda', 'Agua saborizada': 'Flavoured water', 'Agua tónica 269 ml': 'Tonic water 269 ml', 'Jugo de naranja natural 500 ml': 'Fresh orange juice 500 ml', 'Limonada menta y jengibre': 'Mint & ginger lemonade', 'Limonada de maracuyá': 'Passion fruit lemonade', 'Smoothie maracuyá, mango y ananá': 'Passion fruit, mango & pineapple smoothie', 'Smoothie de frutos rojos': 'Berry smoothie', 'Licuado': 'Milkshake',
  'Vermú Vesta blanco o rosso': 'Vesta vermouth, bianco or rosso', 'Aperol spritz o tonic': 'Aperol spritz or tonic',
  'Café en grano o molido · 250 g': 'Coffee beans or ground · 250 g', 'Caja de cookies 6×5': 'Cookie box 6×5', 'Caja de alfa-cookies 6×5': 'Alfa-cookie box 6×5', 'Caja de macarons 7×6': 'Macaron box 7×6', 'Caja de 9 macarons': 'Box of 9 macarons',
};
const EN_D = {
  'Un shot corto e intenso de nuestro café de especialidad.': 'A short, intense shot of our specialty coffee.', 'Doble espresso.': 'Double espresso.', 'Espresso alargado con agua.': 'Espresso topped up with water.',
  'Espresso con leche cremosa y espuma suave.': 'Espresso with creamy milk and soft foam.', 'Espresso con leche texturizada y una capa finita de espuma.': 'Espresso with textured milk and a thin layer of foam.', 'Con cacao y canela.': 'With cocoa and cinnamon.', 'Para sumarle a cualquier café.': 'Add it to any coffee.',
  'Café, tónica, naranja en almíbar, hielo y rodaja de naranja.': 'Coffee, tonic, orange syrup, ice and an orange slice.', 'Espresso, chocolate y leche.': 'Espresso, chocolate and milk.', 'Té matcha con leche.': 'Matcha tea with milk.', 'Leche de almendras, té matcha y sirup de frutillas artesanal.': 'Almond milk, matcha and homemade strawberry syrup.',
  'Recién salido del horno.': 'Fresh out of the oven.', 'Chipa relleno de jamón y queso.': 'Chipa filled with ham and cheese.', 'Pan de masa madre, mermelada y queso.': 'Sourdough bread, jam and cheese.', 'Palta, huevo poché, cherry y semillas.': 'Avocado, poached egg, cherry tomatoes and seeds.', 'Sobre pan de masa madre.': 'On sourdough bread.', 'Huevos revueltos y panceta.': 'Scrambled eggs and bacon.',
  'Pollo, queso, tomate, lechuga, panceta, verdeo, jamón y alioli en pan brioche.': 'Chicken, cheese, tomato, lettuce, bacon, spring onion, ham and aioli on brioche.', 'Cherry, mozzarella y pesto.': 'Cherry tomatoes, mozzarella and pesto.', 'Con pan de campo.': 'With country bread.',
  'Rúcula, peras, roquefort y nueces.': 'Rocket, pears, roquefort and walnuts.', 'Consultá la variedad del día.': 'Ask for today’s flavour.', 'Consultá el origen del momento y el precio.': 'Ask for this week’s origin and price.',
};

let lang = 'es';
const nom = p => lang === 'en' ? (EN[p.nombre] || p.nombre) : p.nombre;
const des = p => lang === 'en' ? (EN_D[p.descripcion] || '') : (p.descripcion || '');

const template = (p, ctx) => {
  const vs = p.variantes || [];
  const precio = vs.length ? (lang === 'en' ? 'from ' : 'desde ') + ctx.money(Math.min(...vs.map(v => v.precio))) : ctx.money(p.precio);
  const d = des(p);
  const pedir = ctx.pedible ? ctx.pedible(p) : p.precio != null;
  const consulta = `${WA}?text=${encodeURIComponent(`Hola El Porta! Quería consultar por: ${p.nombre}`)}`;
  return `${p.foto ? `<img class="pl-mini" src="${esc(ctx.asset(p.foto))}" alt="" width="64" height="64" loading="lazy" decoding="async">` : ''}
    <div class="pl-txt"><h3 class="pl-n">${esc(nom(p))}${(p.etiquetas || []).includes('casa') ? `<span class="pl-casa">${lang === 'en' ? 'House pick' : 'De la casa'}</span>` : ''}${(p.etiquetas || []).includes('sintacc') ? `<span class="pl-casa pl-tacc">Sin TACC</span>` : ''}</h3>${d ? `<p class="pl-d">${esc(d)}</p>` : ''}</div>
    <span class="pl-p">${precio ? esc(precio) : (lang === 'en' ? 'Ask' : 'Consultar')}</span>
    <div class="pl-q">${pedir && precio ? `<div data-kit-qty="${esc(p.id)}"></div>` : `<a class="pl-consultar" href="${consulta}" target="_blank" rel="noopener" aria-label="Consultar ${esc(p.nombre)} por WhatsApp">${lang === 'en' ? 'Ask' : 'Consultar'}</a>`}</div>`;
};

const kit = await initKit({
  config: 'cliente.json',
  carta: { itemClass: 'pl', template },
  carrito: { label: 'Tu pedido', fab: false },
  badge: true,
  imagenes: { lqip: 'img/lqip.json' },
});
window.kit = kit;
document.documentElement.classList.add('kit-ok');
document.dispatchEvent(new CustomEvent('porta:kit', { detail: kit }));

/* ---------- cuenta del pedido en la barra ---------- */
const pintarCuenta = (lineas) => {
  const n = (lineas || []).reduce((s, l) => s + (l.cant || 0), 0);
  $$('[data-cuenta]').forEach(c => { c.textContent = n; c.closest('.barra-pedido')?.classList.toggle('con', n > 0); });
};
document.addEventListener('kit:carrito', e => pintarCuenta(e.detail.lineas));
kit.carrito?.listo?.then(() => pintarCuenta(kit.carrito.lineas));

/* ---------- carta: nombres de pestañas en ES/EN + foto del plato al costado (desktop) ---------- */
const cartaEl = $('[data-kit="carta"]');
const nombresTabs = new Map();
function traducirTabs() {
  $$('[role="tab"]', cartaEl).forEach(t => {
    const id = (t.getAttribute('aria-controls') || '').split('-p-')[1];
    if (!nombresTabs.has(t)) nombresTabs.set(t, t.textContent.trim());
    t.textContent = lang === 'en' ? (EN_CAT[id] || nombresTabs.get(t)) : nombresTabs.get(t);
  });
}
const caja = $('.cf-caja'), cImg = $('.cf-caja img'), cNom = $('.cf-nom');
let fotoActual = '';
function mostrarFoto(item) {
  if (!item || !item.dataset.photo || item.dataset.photo === fotoActual) return;
  fotoActual = item.dataset.photo;
  caja.classList.add('cambia');
  const img = new Image(); img.src = fotoActual;
  const listo = () => { cImg.src = fotoActual; cNom.textContent = item.querySelector('.pl-n')?.firstChild?.textContent || ''; requestAnimationFrame(() => caja.classList.remove('cambia')); };
  img.decode ? img.decode().then(listo, listo) : (img.onload = listo);
}
function primeraFoto() {
  const panel = $$('.kit-carta__panel', cartaEl).find(p => !p.hidden);
  const it = panel && (panel.querySelector('.kit-item[data-photo]'));
  caja.classList.toggle('vacia', !it);
  if (it) mostrarFoto(it);
}
/* hojas de alto fijo: cada sección se muestra de a 6 (celu) u 8 (compu) platos, con Anterior / Siguiente */
const mqDesk = matchMedia('(min-width: 900px)');
function paginar() {
  const por = mqDesk.matches ? (innerHeight < 800 ? 5 : 8) : (innerHeight < 780 ? 5 : 6);
  $$('.kit-carta__panel', cartaEl).forEach(panel => {
    panel.querySelector('.hoja-nav')?.remove();
    const its = $$('.kit-item', panel); its.forEach(i => { i.hidden = false; });
    const n = Math.ceil(its.length / por);
    panel.dataset.hojas = n;
    if (n < 2) return;
    let h = 0;
    const nav = document.createElement('div'); nav.className = 'hoja-nav';
    nav.innerHTML = `<button type="button" class="hoja-btn" data-d="-1"><span aria-hidden="true">‹</span> ${lang === 'en' ? 'Previous' : 'Anterior'}</button><span class="hoja-n" aria-live="polite"></span><button type="button" class="hoja-btn" data-d="1">${lang === 'en' ? 'Next' : 'Siguiente'} <span aria-hidden="true">›</span></button>`;
    panel.appendChild(nav);
    const ir = (k, anim) => {
      h = (k + n) % n;
      its.forEach((it, i) => { const on = Math.floor(i / por) === h; it.hidden = !on; if (on && anim) { it.style.animation = 'none'; void it.offsetWidth; it.style.animation = ''; } });
      nav.querySelector('.hoja-n').textContent = `${h + 1} / ${n}`;
    };
    nav.addEventListener('click', e => { const b = e.target.closest('.hoja-btn'); if (!b) return; ir(h + Number(b.dataset.d), true); const top = cartaEl.getBoundingClientRect().top; if (top < 0) cartaEl.scrollIntoView({ block: 'start' }); });
    ir(0);
  });
}
mqDesk.addEventListener('change', paginar);
document.addEventListener('kit:carta', () => { nombresTabs.clear(); traducirTabs(); paginar(); primeraFoto(); });
let rafHover = 0;
cartaEl.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return;
  const it = e.target.closest('.kit-item'); if (!it) return;
  cancelAnimationFrame(rafHover); rafHover = requestAnimationFrame(() => mostrarFoto(it));
});
cartaEl.addEventListener('click', e => { if (e.target.closest('[role="tab"]')) setTimeout(primeraFoto, 30); });

$$('.carta-idioma button').forEach(b => b.addEventListener('click', () => {
  if (lang === b.dataset.lang) return;
  lang = b.dataset.lang;
  $$('.carta-idioma button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.documentElement.dataset.carta = lang;
  const activa = $$('[role="tab"]', cartaEl).find(t => t.getAttribute('aria-selected') === 'true');
  const idActiva = activa?.getAttribute('aria-controls');
  (kit.cartas || []).forEach(c => c.recargar());
  // el kit vuelve a dibujar la carta con el template: mantenemos la pestaña que estaba abierta
  setTimeout(() => { if (idActiva) cartaEl.querySelector(`[aria-controls="${idActiva}"]`)?.click(); traducirTabs(); primeraFoto(); }, 120);
}));
