// Рекламні банери (вигадані бренди). Додавай свої об'єкти в масиви нижче.
{
const icon = {
  cup: '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="34" ry="6" fill="#000" opacity=".18"/><path d="M22 40h50l-6 42a6 6 0 0 1-6 5H34a6 6 0 0 1-6-5z" fill="#fff"/><path d="M72 48h6a10 10 0 0 1 0 20h-8" fill="none" stroke="#fff" stroke-width="6"/><path d="M38 30c-4-6 4-10 0-16M50 30c-4-6 4-10 0-16M62 30c-4-6 4-10 0-16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>',
  watch: '<svg viewBox="0 0 100 100"><rect x="36" y="6" width="28" height="88" rx="10" fill="#17120f" opacity=".6"/><rect x="24" y="26" width="52" height="48" rx="14" fill="#17120f"/><path d="M34 52h8l4-10 6 18 5-12 4 4h7" fill="none" stroke="#c8ff3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  books: '<svg viewBox="0 0 100 100"><rect x="14" y="30" width="18" height="60" rx="3" fill="#ffd23f"/><rect x="34" y="18" width="20" height="72" rx="3" fill="#fff"/><rect x="56" y="36" width="16" height="54" rx="3" fill="#ff7a59"/><rect x="70" y="24" width="18" height="66" rx="3" fill="#fff" transform="rotate(12 79 57)"/><rect x="8" y="88" width="84" height="6" rx="3" fill="#fff"/></svg>',
  cloud: '<svg viewBox="0 0 100 100"><path d="M28 74a18 18 0 0 1-2-36 24 24 0 0 1 46-4 20 20 0 0 1 2 40z" fill="#fff"/><path d="M50 66V44m-10 10 10-10 10 10" fill="none" stroke="#0a5cff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pizza: '<svg viewBox="0 0 100 100"><path d="M50 92 12 22a80 80 0 0 1 76 0z" fill="#ffd23f"/><path d="M12 22a80 80 0 0 1 76 0l-5 9a70 70 0 0 0-66 0z" fill="#e8931a"/><circle cx="40" cy="42" r="7" fill="#d62828"/><circle cx="60" cy="48" r="7" fill="#d62828"/><circle cx="50" cy="68" r="6" fill="#d62828"/></svg>',
  chat: '<svg viewBox="0 0 100 100"><path d="M10 20h56a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H34l-14 12V64H10a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8z" fill="#fff"/><path d="M80 40h10a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8h-6v10L72 80H56a8 8 0 0 1-8-8v-2" fill="#ffd23f"/><text x="38" y="50" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="18" fill="#00463c">Hi!</text></svg>',
  plant: '<svg viewBox="0 0 100 100"><path d="M30 64h40l-6 30H36z" fill="#ff7a59"/><path d="M50 64V30" stroke="#fff" stroke-width="4"/><path d="M50 44C30 44 22 30 24 16c16 0 26 10 26 28zM50 38c0-18 12-28 28-28 2 16-8 28-28 28z" fill="#c8ff3c"/></svg>',
  mount: '<svg viewBox="0 0 100 100"><circle cx="72" cy="24" r="10" fill="#ffd23f"/><path d="M0 90 34 34l20 30 12-16 34 42z" fill="#fff"/><path d="M34 34l-8 13 8-4 6 6z" fill="#cfe0ff"/><path d="M0 90h100" stroke="#fff" stroke-width="4"/></svg>',
  game: '<svg viewBox="0 0 100 100"><rect x="8" y="30" width="84" height="44" rx="22" fill="#fff"/><path d="M28 44v16M20 52h16" stroke="#17120f" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="46" r="5" fill="#ff4f2e"/><circle cx="78" cy="56" r="5" fill="#0a5cff"/></svg>',
  bike: '<svg viewBox="0 0 100 100"><circle cx="24" cy="66" r="16" fill="none" stroke="#fff" stroke-width="6"/><circle cx="76" cy="66" r="16" fill="none" stroke="#fff" stroke-width="6"/><path d="M24 66l16-28h26l10 28M40 38l12 28h24M60 30h12" fill="none" stroke="#17120f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

const ADS = [
  { brand:'КаваБум', title:'Кава, яка будить краще за будильник', text:'Свіжообсмажене зерно з доставкою за 40 хвилин.', cta:'Замовити каву', badge:'-20%', badgeT:'перше замовлення', bg:'#6b3a1f', fg:'#fff4ea', acc:'#ff9f1c', cta2:'#2b1407', art:'cup' },
  { brand:'ФітПульс', title:'Рахуй кроки, а не відмовки', text:'Фітнес-браслет із 14 днями роботи без зарядки.', cta:'Дізнатися більше', badge:'999₴', badgeT:'замість 1499₴', bg:'#c8ff3c', fg:'#17120f', acc:'#17120f', cta2:'#c8ff3c', art:'watch' },
  { brand:'Книжкова Полиця', title:'Три книжки за ціною двох', text:'Понад 20 000 видань українською. Акція до неділі.', cta:'До каталогу', badge:'3=2', badgeT:'тільки тиждень', bg:'#1f3dff', fg:'#fff', acc:'#ffd23f', cta2:'#14205f', art:'books' },
  { brand:'ХмараДиск', title:'1 ТБ для всіх твоїх фото', text:'Автоматичне резервне копіювання з телефона й ПК.', cta:'Спробувати безкоштовно', badge:'30', badgeT:'днів безкоштовно', bg:'#7cc6ff', fg:'#0b1d3a', acc:'#0a5cff', cta2:'#fff', art:'cloud' },
  { brand:'ПіцаЛенд', title:'Гаряча піца за 30 хвилин', text:'Не встигли — наступна піца в подарунок.', cta:'Обрати піцу', badge:'2+1', badgeT:'на всі великі', bg:'#d62828', fg:'#fff', acc:'#ffd23f', cta2:'#7a0f0f', art:'pizza' },
  { brand:'МовоЛенд', title:'Англійська, яка нарешті залишиться в голові', text:'Уроки з викладачем онлайн, 25 хвилин на день.', cta:'Перший урок — 0₴', badge:'0₴', badgeT:'пробний урок', bg:'#00463c', fg:'#e6f5c8', acc:'#ffd23f', cta2:'#00463c', art:'chat' },
  { brand:'ЗелеНіша', title:'Рослини, які не вбити', text:'Кімнатні рослини для тих, хто забуває поливати.', cta:'Обрати рослину', badge:'-15%', badgeT:'на горщики', bg:'#1d6b3a', fg:'#f1ffe0', acc:'#c8ff3c', cta2:'#0f3a1f', art:'plant' },
  { brand:'ТурДрайв', title:'Вихідні в Карпатах', text:'Тур на 3 дні: проживання, сніданки й підйом на Говерлу.', cta:'Забронювати', badge:'від 3200₴', badgeT:'за особу', bg:'#14205f', fg:'#fff', acc:'#7cc6ff', cta2:'#14205f', art:'mount' },
  { brand:'ГеймХаб', title:'Нова гра щомісяця без доплат', text:'Підписка на 300+ ігор для ПК та консолей.', cta:'Підключити', badge:'1₴', badgeT:'перший місяць', bg:'#17120f', fg:'#fff', acc:'#ff4f2e', cta2:'#fff', art:'game' },
  { brand:'ВелоСіті', title:'Міський велосипед на годину чи на рік', text:'Понад 200 станцій прокату по всьому місту.', cta:'Завантажити застосунок', badge:'30 хв', badgeT:'безкоштовно', bg:'#ffd23f', fg:'#17120f', acc:'#ff4f2e', cta2:'#fff', art:'bike' }
];

const STRIP = [
  ['КаваБум', '−20% на перше замовлення кави'],
  ['ФітПульс', 'фітнес-браслет за 999₴ до кінця тижня'],
  ['ПіцаЛенд', '2+1 на всі великі піци сьогодні'],
  ['МовоЛенд', 'перший урок англійської безкоштовно'],
  ['ТурДрайв', 'Карпати на вихідні від 3200₴'],
  ['ХмараДиск', '1 ТБ хмари — 30 днів безкоштовно'],
  ['ГеймХаб', 'підписка на ігри за 1₴'],
  ['ВелоСіті', '30 хвилин прокату безкоштовно']
];

const DUR = 5000;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---- смужка ---- */
const msg = $('#stripMsg');
let si = Math.floor(Math.random() * STRIP.length);
const showStrip = () => { const [b, t] = STRIP[si]; msg.innerHTML = `<b>${esc(b)}</b><span>${esc(t)}</span>`; };
showStrip();
setInterval(() => {
  msg.classList.add('out');
  setTimeout(() => { si = (si + 1) % STRIP.length; showStrip(); msg.classList.remove('out'); }, reduce ? 0 : 350);
}, 4000);

/* ---- карусель ---- */
const box = $('#ads'), track = $('#adsTrack'), dots = $('#adsDots'), bar = $('#adsBar');
const order = ADS.map((_, i) => i).sort(() => Math.random() - .5); // щоразу інший порядок
track.innerHTML = order.map((n, k) => {
  const a = ADS[n];
  return `<article class="ad" role="group" aria-roledescription="банер" aria-label="${k + 1} з ${ADS.length}: ${esc(a.brand)}" style="--abg:${a.bg};--afg:${a.fg};--aacc:${a.acc};--acta:${a.cta2}">
    <div><small>${esc(a.brand)}</small><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p><button class="cta" type="button">${esc(a.cta)}</button></div>
    <div class="art" aria-hidden="true">${icon[a.art] || ''}</div>
    <div class="badge" aria-hidden="true">${esc(a.badge)}<i>${esc(a.badgeT)}</i></div>
  </article>`;
}).join('');
dots.innerHTML = order.map((n, k) => `<button type="button" aria-label="Банер ${k + 1}: ${esc(ADS[n].brand)}"></button>`).join('');
bar.style.setProperty('--dur', DUR + 'ms');

const slides = [...track.children], dotBtns = [...dots.children];
let cur = 0, timer = null, paused = false;

function go(i) {
  cur = (i + slides.length) % slides.length;
  track.style.transform = `translateX(${-cur * 100}%)`;
  slides.forEach((s, k) => { s.classList.toggle('on', k === cur); s.inert = k !== cur; });
  dotBtns.forEach((d, k) => d.setAttribute('aria-current', k === cur));
  restart();
}
function restart() {
  clearTimeout(timer);
  bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run');
  // звичайно банер перемикає кінець анімації смужки (вона сама стає на паузу при наведенні);
  // якщо анімації вимкнені в системі — звичайний таймер
  if (reduce && !paused) timer = setTimeout(() => go(cur + 1), DUR);
}
bar.addEventListener('animationend', () => go(cur + 1));

$('#adsPrev').addEventListener('click', () => go(cur - 1));
$('#adsNext').addEventListener('click', () => go(cur + 1));
dotBtns.forEach((d, k) => d.addEventListener('click', () => go(k)));
box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(cur - 1); if (e.key === 'ArrowRight') go(cur + 1); });

// пауза при наведенні
const view = $('#adsView');
view.addEventListener('mouseenter', () => { paused = true; clearTimeout(timer); });
view.addEventListener('mouseleave', () => { paused = false; if (reduce) restart(); });

// свайп на телефоні
let x0 = null;
view.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
view.addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0; x0 = null;
  if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
});

track.addEventListener('click', e => {
  const b = e.target.closest('.cta');
  if (b) { b.textContent = 'Це демо-реклама'; setTimeout(() => go(cur), 0); }
});

$('#adsHide').addEventListener('click', () => {
  box.hidden = true; clearTimeout(timer);
  try { sessionStorage.setItem('adsHidden', '1'); } catch (e) {}
});
try { if (sessionStorage.getItem('adsHidden') === '1') box.hidden = true; } catch (e) {}

go(0);
}
