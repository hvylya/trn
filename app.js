'use strict';
/* Зал на двох — офлайн-трекер тренувань. Дані зберігаються лише на цьому телефоні. */
const P = window.PROGRAM;
const APP_VERSION = '1.32.0';
const app = document.getElementById('app');
const sheetEl = document.getElementById('sheet');
const toastEl = document.getElementById('toast');

const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; };
const fmt = v => v == null ? '—' : (Math.round(v * 100) / 100).toString().replace('.', ',');
const fmtInt = v => Math.round(v).toLocaleString('uk-UA').replace(/ /g, ' ');
const pad = n => String(n).padStart(2, '0');
const mmss = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const MONTHS = ['січ','лют','бер','квіт','трав','черв','лип','серп','вер','жовт','лист','груд'];
const MONTHS_FULL = ['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
const WD = ['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
const dShort = ts => { const d = new Date(ts); return `${WD[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
const weekStart = ts => { const d = new Date(ts); d.setHours(0,0,0,0); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return d.getTime(); };
const DAY_ORDER = ['mon','wed','fri'];
const DAY_NAME = {mon:'Понеділок', wed:'Середа', fri:'Пʼятниця'};
const DAY_TAB = {mon:'Пн', wed:'Ср', fri:'Пт'};
/* ===== ВАГИ ДЛЯ +/−: реальні значення в залі (2026-11). Список — стрибок на сусіднє значення; число — крок.
   Matrix Versa — плитки 10 lb і 15 lb, на табличках кг округлені. Вагу завжди можна ввести вручну. ===== */
const WSCALE = {
  versa: [5, 9, 14, 18, 23, 29, 36, 43, 50, 57, 64, 70, 77, 84, 91],
  pecfly: [5, 10, 14, 18, 25, 32, 39, 45, 52, 59, 66],
  cable: [5, 10, 15, 20, 27, 34, 41, 48, 54],
  db: [2, 4, 5, 6].concat(Array.from({length: 27}, (_, i) => 8 + 2 * i)),
  hyper: [0, 1.25, 2.5, 5, 10, 15, 20],
  plate1: 1.25, plate2: 2.5, five: 5
};
const WMAP = {
  versa: ['Seated leg curl', 'Leg extension', 'Lat pulldown', 'Chest-supported row', 'Chest press', 'Triceps extension', 'Biceps curl machine', 'Hip abduction', 'Hip adduction', 'Ab crunch machine'],
  pecfly: ['Pec deck fly', 'Reverse pec deck'],
  cable: ['Face pull', 'Pallof press', 'Cable lateral raise', 'Cable kickback'],
  db: ['Dumbbell RDL', 'Neutral-grip DB bench press', 'Static lunge', 'Farmer carry', 'DB pullover', 'Alternating DB curl', 'Dumbbell lateral raise', 'Lying alternating DB extension', 'Dumbbell bench press', 'DB French press', 'Chest-supported lateral raise'],
  hyper: ['Back extension 45°', 'Back extension Y'],
  plate1: ['T-bar row'],
  plate2: ['Romanian deadlift', 'V-squat', 'Leg press 45°', 'Hip thrust', 'Smith squat'],
  five: ['Multi Fly lateral raise', 'Multi Fly rear raise']
};
const wScale = en => { for (const k in WMAP) if (WMAP[k].includes(en)) return WSCALE[k]; return null; };
const r2 = v => Math.round(v * 100) / 100;
/* наступна вага вгору (dir 1) чи вниз (−1) */
function wMove(en, w, dir, step){
  const sc = wScale(en) ?? step ?? 2.5; w = w == null ? 0 : w;
  if (Array.isArray(sc)){
    if (dir > 0){ const v = sc.find(x => x > w + 1e-9); return v != null ? v : r2(w + (sc[sc.length - 1] - sc[sc.length - 2])); }
    const lo = sc.filter(x => x < w - 1e-9); return lo.length ? lo[lo.length - 1] : 0;
  }
  return dir > 0 ? r2((Math.floor(w / sc + 1e-6) + 1) * sc) : Math.max(0, r2((Math.ceil(w / sc - 1e-6) - 1) * sc));
}
/* найближча реальна вага, не більша за w (легкий тиждень, розминка) */
function wFloor(en, w, step){
  const sc = wScale(en) ?? step ?? 2.5;
  if (Array.isArray(sc)){ const lo = sc.filter(x => x <= w + 1e-9); return lo.length ? lo[lo.length - 1] : sc[0]; }
  return Math.max(sc, r2(Math.floor(w / sc + 1e-6) * sc));
}
/* ===== ПЕРЕВІРКА ПАР ВАГ — один блок; щоб вимкнути, досить PAIRS = [] =====
   a ≤ max × b (або a ≥ min × b). Підказка — раз за тренування. */
const PAIRS = [
  {a: 'Reverse pec deck', b: 'Pec deck fly', max: .8, t: 'Pec Fly назад {a} кг — майже як метелик ({b} кг). Задня дельта зазвичай бере вдвічі менше. Працюють плечі, а не спина?'},
  {a: 'Multi Fly lateral raise', b: 'Chest press', max: .5, t: 'Махи {a} кг — забагато поруч із жимом від грудей ({b} кг). Тут головне — техніка, а не вага.'},
  {a: 'Seated leg curl', b: 'Leg extension', max: 1.1, t: 'Згинання ніг {a} кг — більше за розгинання ({b} кг). Перевір налаштування тренажера.'},
  {a: 'Biceps curl machine', b: 'Triceps extension', max: 1, t: 'Біцепс {a} кг — більше за трицепс ({b} кг). Зазвичай навпаки: чи не допомагає корпус?'},
  {a: 'Hip thrust', b: 'Romanian deadlift', min: .5, t: 'Міст {a} кг — менше половини румунки ({b} кг). Сідниці зазвичай сильніші: можна сміливіше.'}
];
function pairCheck(en, w){
  if (!w) return null;
  const lastW = x => { const it = S.active && Object.values(S.active.items).find(i => i.en === x && i.sets.some(t => t.done));
    const src = it ? it.sets : (() => { const e = entriesFor(x), l = e[e.length - 1]; return l ? l.it.sets : []; })();
    const m = Math.max(0, ...src.filter(t => t.done).map(t => t.w || 0)); return m || null; };
  for (const p of PAIRS){
    let wa, wb;
    if (p.a === en){ wa = w; wb = lastW(p.b); } else if (p.b === en){ wb = w; wa = lastW(p.a); } else continue;
    if (!wa || !wb) continue;
    const r = wa / wb;
    if ((p.max != null && r >= p.max) || (p.min != null && r < p.min)) return p.t.replace('{a}', fmt(wa)).replace('{b}', fmt(wb));
  }
  return null;
}
/* вправи «на легку вагу»: тут вага — не мета */
const LIGHT = new Set(['Reverse pec deck', 'Multi Fly lateral raise', 'Multi Fly rear raise', 'Face pull', 'Cable lateral raise', 'Dumbbell lateral raise']);
/* програма з двох днів, що чергуються (Пн = Пт = День 1, Ср = День 2), — напр. Lin4ik */
function isAB(){ try { const k = d => (P.days.find(x => x.key === d)[person] || []).map(s => s.en).join('|'); return !!k('mon') && k('mon') === k('fri') && k('mon') !== k('wed'); } catch(e){ return false; } }
const dayOrder = () => isAB() ? ['mon', 'wed'] : DAY_ORDER;
const dName = k => isAB() ? (k === 'wed' ? 'День 2' : 'День 1') : DAY_NAME[k];
const dTab = k => isAB() ? (k === 'wed' ? 'День 2' : 'День 1') : DAY_TAB[k];

/* ---------- іконки (власні, лінійні) ---------- */
const IP = {
  cat13:'<path d="M5 11V4.5l4 3h6l4-3V11a7 6.5 0 0 1-14 0z"/><path d="M9.5 11.2h.01M14.5 11.2h.01" stroke-width="2.6"/><path d="M10 15.5h4"/>',
  gym:'<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-5h4v5"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  chart:'<path d="M3.5 20.5h17"/><path d="M4.5 16l5-5 4 3.5 6-7"/><path d="M15 7.5h4.5V12"/>',
  ruler:'<path d="M14.6 3.4 20.6 9.4 9.4 20.6 3.4 14.6z"/><path d="M7.5 12l1.8 1.8M10 9.5l1.2 1.2M12.5 7l1.8 1.8"/>',
  sliders:'<path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1"/><circle cx="15" cy="6.5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  down:'<path d="M6 9l6 6 6-6"/>',
  left:'<path d="M15 18l-6-6 6-6"/>',
  right:'<path d="M9 6l6 6-6 6"/>',
  list:'<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="17.5" r="1"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5v-15"/>',
  video:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  swap:'<path d="M7 4 3 8l4 4M3 8h13M17 20l4-4-4-4M21 16H8"/>',
  tool:'<path d="M14.5 6.5a4 4 0 0 0-5.3 5L3.5 17.2l3.3 3.3 5.7-5.7a4 4 0 0 0 5-5.3l-2.4 2.4-2.3-.6-.6-2.3z"/>',
  trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
  pencil:'<path d="M4 20h4L19.5 8.5l-4-4L4 16z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  play:'<path d="M8 5.5v13l10.5-6.5z"/>',
  gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4.5-3.5-6.5-4.5-11-1.2 2.4-2 3.8-2 5.8-1.2-.9-2-2.2-2.2-3.8C7 8.6 6 11.6 6 15a6 6 0 0 0 6 6z"/>',
  snow:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
  feather:'<path d="M12.7 19a2 2 0 0 0 1.4-.6l6.2-6.2a6 6 0 0 0-8.5-8.5L5.6 9.9A2 2 0 0 0 5 11.3V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22M17.5 15H9"/>',
  grad:'<path d="M21.4 10.9a1 1 0 0 0 0-1.8l-8.6-3.9a2 2 0 0 0-1.7 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.7 0z"/><path d="M22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  save:'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7"/>',
  folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
  repeat:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
  medal:'<circle cx="12" cy="15" r="6"/><path d="M8.5 10 6 3h4l2 4 2-4h4l-2.5 7"/><path d="M12 13v4"/>',
  star:'<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4L12 17.4l-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/>',
  stars:'<path d="M9.5 3l1.6 4.4L15.5 9l-4.4 1.6L9.5 15l-1.6-4.4L3.5 9l4.4-1.6zM18 13l.9 2.1L21 16l-2.1.9L18 19l-.9-2.1L15 16l2.1-.9z"/>',
  bottle:'<path d="M9.5 2h5v3l2 3.5V20a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V8.5l2-3.5z"/><path d="M7.5 12h9"/>',
  kettle:'<path d="M9 9V7a3 3 0 0 1 6 0v2"/><circle cx="12" cy="15" r="6"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  alert:'<path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  flag:'<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
  calok:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5q3.5 3 7 0M9 9.5h.01M15 9.5h.01"/>',
  meh:'<circle cx="12" cy="12" r="9"/><path d="M9 15h6M9 9.5h.01M15 9.5h.01"/>',
  tired:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16q3.5-2.5 7 0M8 9l2.2 1.2M16 9l-2.2 1.2"/>',
  flex:'<path d="M12.4 13A5 5 0 0 1 22 15c0 3.9-4 7-9 7-4.1 0-8.2-.8-10.4-2.5-.4-.3-.6-.8-.6-1.4C2.1 12.7 2.6 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.1 0-1.6-.4-2-1"/><path d="M15 14a5 5 0 0 0-7.6 2M10 6.8C8 8 9.5 13 8 15"/>',
  head:'<circle cx="12" cy="8" r="4.5"/><path d="M10 12.5V16M14 12.5V16M5 21q7-6 14 0"/>',
  stairs:'<path d="M3 20h5v-5h5v-5h5V5h3"/>',
  oneleg:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M12 14v7M12 14l4.5-1.5-1 4M7.5 10.5h9"/>',
  ring:'<circle cx="12" cy="12" r="7.5"/>',
  half:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/>',
  dot:'<circle cx="12" cy="12" r="7.5" fill="currentColor"/><path d="M8.5 12.3l2.4 2.4 4.6-4.9" stroke="var(--bg)"/>',
  plank:'<circle cx="19" cy="8.5" r="1.8"/><path d="M17.2 9.6 4 14.5M15.5 10.4v4.6h3.5M4 14.5v1.5"/>',
  bug:'<circle cx="19" cy="15" r="1.8"/><path d="M5 16h12M14 16l-2-8M8 16l-2.5-7M12 8l2 .5M5.5 9l2 .5"/>',
  journal:'<path d="M5 3.5h12a2 2 0 0 1 2 2V20.5H7a2 2 0 0 1-2-2z"/><path d="M5 18.5a2 2 0 0 1 2-2h12"/><path d="M9 13V7.5l2 1.5h2l2-1.5V13a3 2.8 0 0 1-6 0z"/>',
  kitten:'<path d="M7 12.5V8l3 2.2h4L17 8v4.5a5 4.8 0 0 1-10 0z"/><path d="M10 13.4h.01M14 13.4h.01" stroke-width="2.6"/><path d="M11.3 15.3h1.4"/>',
  murr:'<path d="M5 10.5V4.2l4 3h6l4-3v6.3a7 6.8 0 0 1-14 0z"/><path d="M8.4 12q1.3-1.4 2.6 0M13 12q1.3-1.4 2.6 0"/><path d="M2.5 12.5l3 .5M2.8 15.5l2.8-.8M21.5 12.5l-3 .5M21.2 15.5l-2.8-.8"/>',
  big:'<path d="M5 10.5V4.2l4 3h6l4-3v6.3a7 6.8 0 0 1-14 0z"/><path d="M7.3 10.6h4.1v1.2a2 1.8 0 0 1-4.1 0zM12.6 10.6h4.1v1.2a2 1.8 0 0 1-4.1 0z" fill="currentColor"/><path d="M10.5 15.5q1.5.8 3 0"/>',
  tiger:'<path d="M5 10.5V4.2l4 3h6l4-3v6.3a7 6.8 0 0 1-14 0z"/><path d="M12 7.5v2M5.2 12.2h2.6M18.8 12.2h-2.6M5.8 15l2.2-.8M18.2 15l-2.2-.8"/><path d="M10 12.2h.01M14 12.2h.01" stroke-width="2.8"/>',
  liftup:'<path d="M3 15.5h2.5M18.5 15.5H21M5.5 12.5v6M18.5 12.5v6M7.5 13.5v4M16.5 13.5v4M7.5 15.5h9"/><path d="M12 10.5V3.5M9 6.5l3-3 3 3"/>',
  kb1k:'<path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2"/><path d="M6.6 9.5h10.8a7 7 0 1 1-10.8 0z"/><path d="M10 14.5h.01M14 14.5h.01" stroke-width="2.8"/><path d="M11 17.3h2"/>',
  kb10k:'<path d="M7.5 6.5 9 2.8l3 2.4 3-2.4 1.5 3.7z"/><path d="M6.6 9.5h10.8a7 7 0 1 1-10.8 0z"/><path d="M10 14.5h.01M14 14.5h.01" stroke-width="2.8"/><path d="M11 17.3h2"/>',
  homecat:'<path d="M3 11 12 3.5 21 11M5.5 9V20.5h13V9"/><path d="M9.5 20.5v-6.8l1.2 1h2.6l1.2-1v6.8"/>',
  mat:'<path d="M2.5 19.5h11.5"/><circle cx="17" cy="15.5" r="4.5"/><path d="M17 13.3a2.2 2.2 0 1 1-2.2 2.2"/>',
  cal4:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.5 13.5h.01M12 13.5h.01M15.5 13.5h.01M8.5 17h.01" stroke-width="2.8"/>',
  lark:'<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 8.5V6M5.6 11.6 4 10M18.4 11.6 20 10M3.5 15h1.8M18.7 15h1.8"/>',
  owl:'<path d="M19 14.5A8 8 0 1 1 10 4.5a6.5 6.5 0 0 0 9 10z"/><path d="M17 3.5v3M15.5 5h3"/>',
  shake10:'<path d="M8.5 7.5h7l-1 13.5h-5z"/><path d="M8 7.5h8M13 7.5 15.5 2.5"/><path d="M9.1 12h5.8"/>',
  shock:'<path d="M5 10.5V4.2l4 3h6l4-3v6.3a7 6.8 0 0 1-14 0z"/><circle cx="9.5" cy="11.2" r="1.3"/><circle cx="14.5" cy="11.2" r="1.3"/><ellipse cx="12" cy="15.1" rx="1.1" ry="1.4"/>',
  peek:'<path d="M3 15.5h18"/><path d="M7 15.5V9.5l3 2h4l3-2v6"/><path d="M10.2 13.6h.01M13.8 13.6h.01" stroke-width="2.6"/><path d="M5 19h3M10.5 19h3M16 19h3"/>',
  qmark:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7M12 17h.01"/>',
  timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.5 2M9.5 2.5h5"/>'
};
const gear = () => `<button class="iconbtn ${typeof needBackup === 'function' && needBackup() ? 'dot' : ''}" data-act="settings" aria-label="Налаштування">${ic('gear')}</button>`;
const ic = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${IP[n]}</svg>`;

/* ---------- сховище ---------- */
const LS = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ toast('Не вдалося зберегти дані'); return false; } }
};
/* людина: з персонального посилання ?u=p3 (запамʼятовується), інакше — збережена раніше */
let person = (() => { try { const u = new URLSearchParams(location.search).get('u'); if (u && P.people[u]){ LS.set('trn:person', u); return u; } } catch(e){} return LS.get('trn:person', null); })();
let S = null;
const blank = () => ({ v:1, settings:{duration:90, restHeavy:150, restMain:120, restIso:90, restCore:45, fun:"normal"}, blockStart:null, blockLen:8, mnotes:{}, home:{}, deloadUntil:null, deloadSnooze:null, cpSeen:{}, missSeen:{}, workouts:[], active:null, measurements:[], ach:{}, lastBackup:null, lvl:{} });
function load(){ S = Object.assign(blank(), person ? LS.get('trn:data:' + person, {}) : {}); S.settings = Object.assign(blank().settings, S.settings); if (!S.settings.durTouched) S.settings.duration = 90; try { migrateAch(); } catch(e){}
  if (S.active){ try { const ok = id => !!stepById(S.active.day, id); S.active.queue = S.active.queue.filter(ok); if (!S.active.queue.length) S.active = null; else if (S.active.idx >= S.active.queue.length) S.active.idx = S.active.queue.length - 1; } catch(e){ S.active = null; } } }
function migrateAch(){
  if (!person || S.achV === 2) return;
  Object.keys(S.ach || {}).forEach(id => { if (!ACH.some(a => a[0] === id)) delete S.ach[id]; });
  ACH.forEach(([id,,, t]) => { if (!S.ach[id]){ let ok = false; try { ok = !!t(S); } catch(e){} if (ok) S.ach[id] = Date.now(); } });
  S.achV = 2; save();
}
function save(){ if (person) LS.set('trn:data:' + person, S); }
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch(e){}
const THEMES = [['frost','Іній','#eaf1f8','#c23b4f'],['blizzard','Хуртовина','#17233a','#d9534a'],['nord','Nord','#2e3440','#88c0d0'],['kanagawa','Kanagawa','#1f1f28','#d27e99'],['dawn','Rosé Pine Dawn','#faf4ed','#d7827e'],['mint','Мʼята','#f8fcfa','#ef5f6a'],['paper','Папір','#fdfcf9','#3f6fc4']];
const curTheme = () => { const t0 = LS.get('trn:theme', 'frost'), t = ({forest:'paper', tokyo:'nord', gruvbox:'blizzard'})[t0] || t0; return THEMES.some(x => x[0] === t) ? t : 'blizzard'; };
/* 1.23: один раз ставимо всім «Хуртовину»; далі кожна обирає сама */
if (!LS.get('trn:blz1', 0)){ LS.set('trn:theme', 'blizzard'); LS.set('trn:blz1', 1); }
/* 1.28: один раз ставимо всім «Іній»; хто хоче — поміняє в налаштуваннях */
if (!LS.get('trn:frost1', 0)){ LS.set('trn:theme', 'frost'); LS.set('trn:frost1', 1); }
function applyTheme(){ const t = curTheme(); document.documentElement.dataset.theme = t; document.documentElement.classList.toggle('f13', isF13()); const th = THEMES.find(x => x[0] === t) || THEMES[0]; const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = th[2]; try { tintToms(); } catch(e){} }
applyTheme();

/* ---------- Томек: сірі наліпки, перефарбовані під кольори теми ---------- */
const TOM = ['logo','ogo','smug','shake','inspector','proud','sleep','back','shy','loaf','first','yay','wig','trio','box','peek','sideeye'];
const tomCache = {};
/* пʼятниця, 13-те: Томек — чорний кіт */
function isF13(d = new Date()){ return d.getDay() === 5 && d.getDate() === 13; }
const F13 = {
  ban: ['Чорний кіт у залі — не прикмета. Це тренер у темному режимі.', 'Плюнь тричі через ліве плече. І ще три підходи, канєшно.', 'Під драбиною не ходимо, повз тренування — тим паче. Ну ти поняла.'],
  r13: ['Чортова дюжина повторів. Чорт, ти сильна.', '13 повторів. Я б перехрестився, але в мене лапки.', 'Чортова дюжина? Ти шо, з чортом домовилась?'],
  r13p3: ['13 повторів. Сьогодні це щасливе число — я перевірив.'],
  fin: {p1: 'Невдача сьогодні теж записалась у зал. Злилась на розминці.', p2: 'Невдачі дивились, як ти тренуєшся, і пішли додому. Нервові.', p3: 'Чорний кіт сьогодні грав за твою команду. Рахується як оберіг.'}
};
function tomKey(){ return curTheme() + (isF13() ? ':f13' : ''); }
const tomUrl = n => tomCache[tomKey() + ':' + n] || `img/tomek/${n}.png`;
const tom = (n, cls) => `<img class="tom ${cls || ''}" data-t="${n}" src="${tomUrl(n)}" alt="" aria-hidden="true">`;
function tomStops(){
  if (isF13()) return [[.02, .02, .03], [.09, .085, .11], [.2, .19, .23], [.93, .9, .86]];
  const cs = getComputedStyle(document.documentElement), hx = v => { v = v.trim(); return [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16) / 255); };
  const lum = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], mix = (a, b, t) => a.map((x, i) => x * (1 - t) + b[i] * t);
  const a = hx(cs.getPropertyValue('--bg') || '#2e3440'), b = hx(cs.getPropertyValue('--ink') || '#eceff4'), acc = hx(cs.getPropertyValue('--tom-acc') || cs.getPropertyValue('--accent') || '#88c0d0');
  const dark = lum(a) < lum(b) ? a : b, light = lum(a) < lum(b) ? b : a;
  const paper = mix(light, [1, 1, .97], .25), ink = mix(dark, [0, 0, 0], .25);
  return [ink, mix(mix(ink, paper, .5), acc, .22), mix(mix(ink, paper, .78), acc, .12), paper];
}
function tintToms(){
  const t = tomKey(), st = tomStops(), lut = new Uint8ClampedArray(256 * 3);
  for (let v = 0; v < 256; v++){ const x = v / 255 * 3, i = Math.min(2, Math.floor(x)), f = x - i; for (let k = 0; k < 3; k++) lut[v * 3 + k] = 255 * (st[i][k] * (1 - f) + st[i + 1][k] * f); }
  /* чорний кіт: негатив — біле хутро стає чорним; обвідку малює CSS */
  if (isF13()) for (let v = 0; v < 256; v++){ const g = .05 + Math.pow(1 - v / 255, 1.3) * .5; lut[v * 3] = lut[v * 3 + 1] = 255 * g; lut[v * 3 + 2] = 255 * g * 1.12; }
  TOM.forEach(n => {
    if (tomCache[t + ':' + n]) return;
    const im = new Image();
    im.onload = () => { try {
      const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d');
      x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
      for (let j = 0; j < p.length; j += 4){ const v = p[j]; p[j] = lut[v * 3]; p[j + 1] = lut[v * 3 + 1]; p[j + 2] = lut[v * 3 + 2]; }
      x.putImageData(d, 0, 0); tomCache[t + ':' + n] = c.toDataURL('image/png');
      if (tomKey() === t) document.querySelectorAll(`img.tom[data-t="${n}"]`).forEach(i => { i.src = tomCache[t + ':' + n]; });
    } catch(e){} };
    im.src = `img/tomek/${n}.png`;
  });
}
tintToms();

/* ---------- програма ---------- */
const plan = day => P.days.find(d => d.key === day)[person];
const lib = en => P.lib[en] || {};
const nm = en => (P.names && P.names[en]) || en;
const enm = en => lib(en).enName || en;
const stepById = (day, id) => plan(day).find(s => s.id === id);
const who = () => P.people[person];

/* ---------- екрани ---------- */
let screen = 'today', tab = 'today', selDay = null, selSlot = null, histOpen = null, chartEx = null, mKey = 'waist';
function go(s){ screen = s; if (['today','home','history','progress','measure'].includes(s)) tab = s; render(); window.scrollTo(0, 0); }

function toast(html, cls, ms){
  const len = String(html).replace(/<[^>]+>/g, '').length;
  ms = ms || (cls === 'pr' ? 8000 : cls === 'fun' ? Math.min(8000, Math.max(5500, 3500 + len * 55)) : 3000);
  toast.end = Date.now() + ms;
  const n = toast.n = (toast.n || 0) + 1;
  toastEl.innerHTML = `<div class="tcard ${cls || ''}">${html}<i class="tbar" style="animation-duration:${ms}ms"></i></div>`;
  toastEl.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => hideToast(n), ms);
}
function hideToast(n){
  if (n != null && n !== toast.n) return;
  const c = toastEl.firstElementChild; if (!c){ toastEl.hidden = true; return; }
  c.classList.add('out'); const k = toast.n; setTimeout(() => { if (k === toast.n){ toastEl.hidden = true; toastEl.innerHTML = ''; } }, 180);
}
/* фраза з емодзі в кінці → емодзі окремо зліва (місце для котика) */
const EMO = /\s*(\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*)\s*$/u;
function sayIco(ico, title, sub, cls, ms){ toast(`${ico ? `<span class="tico">${ico}</span>` : ''}<span class="tt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>`, cls || 'fun', ms); }
function say(text, cls, sub, t){ const m = text.match(EMO); sayIco(t ? tom(t) : (m ? m[1] : ''), esc(m ? text.slice(0, m.index) : text), sub, cls); }
toastEl.addEventListener('click', e => { if (!e.target.closest('button')) { clearTimeout(toast.t); hideToast(); } });
(function(){ let x0 = null, y0 = 0, dx = 0, dy = 0;
  toastEl.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = dy = 0;
    clearTimeout(toast.t); toast.left = Math.max(800, (toast.end || 0) - Date.now()); const b = toastEl.querySelector('.tbar'); if (b) b.style.animationPlayState = 'paused'; }, {passive: true});
  toastEl.addEventListener('touchmove', e => { if (x0 == null) return; dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0; const c = toastEl.firstElementChild; if (c) c.style.transform = `translate(${dx}px, ${Math.max(0, dy)}px)`; }, {passive: true});
  toastEl.addEventListener('touchend', () => { if (x0 == null) return; const c = toastEl.firstElementChild; if (Math.abs(dx) > 60 || dy > 30){ clearTimeout(toast.t); hideToast(); } else { if (c) c.style.transform = ''; const n = toast.n; toast.end = Date.now() + toast.left; toast.t = setTimeout(() => hideToast(n), toast.left); const b = toastEl.querySelector('.tbar'); if (b) b.style.animationPlayState = 'running'; } x0 = null; });
})();
function openSheet(html){
  sheetEl.innerHTML = `<div class="sh" role="dialog" aria-modal="true"><div class="grab" aria-hidden="true"></div><button class="shx" data-act="closesheet" aria-label="Закрити">${ic('x')}</button>${html}</div>`;
  sheetEl.hidden = false;
  const sh = sheetEl.firstElementChild; let y0 = null, dy = 0;
  sh.addEventListener('touchstart', e => { y0 = sh.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; }, {passive: true});
  sh.addEventListener('touchmove', e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 0) sh.style.transform = `translateY(${dy}px)`; }, {passive: true});
  sh.addEventListener('touchend', () => { if (y0 == null) return; if (dy > 90) closeSheet(); else sh.style.transform = ''; y0 = null; });
}
function closeSheet(){ sheetEl.hidden = true; sheetEl.innerHTML = ''; }
sheetEl.addEventListener('click', e => { if (e.target === sheetEl) closeSheet(); });

function tabbar(){
  const t = [['today','gym','Зал'],['home','home','Дім'],['history','cal','Історія'],['progress','chart','Прогрес'],['measure','ruler','Заміри']];
  return `${activeBar()}<div class="tabbar"><nav>${t.map(([k,i,l]) => `<button data-go="${k}" ${tab === k ? 'aria-current="page"' : ''}>${ic(i)}${l}</button>`).join('')}</nav></div>`;
}
/* панель «тренування триває» над меню — з будь-якого екрана повертає до тренування */
function activeBar(){
  const A = S && S.active; if (!A || screen === 'today') return '';
  const done = A.queue.filter(q => { const x = A.items[q]; return x && x.sets.length && x.sets.every(s => s.done); }).length;
  return `<button class="activebar" data-act="resume"><span class="pulse"></span><span class="grow"><b>Тренування триває</b><small>${dName(A.day)} · ${done}/${A.queue.length} · <span id="abclock">${mmss((Date.now() - A.start) / 1000)}</span></small></span><span class="ab-go">Продовжити ${ic('right')}</span></button>`;
}

/* ---------- обчислення ---------- */
function nextDay(){
  const done = S.workouts.filter(w => !w.deleted);
  if (isAB()) return done.length && done[done.length - 1].day !== 'wed' ? 'wed' : 'mon';
  /* за календарем: перший відкритий слот тижня (вікно +1 день); пропущений день не переноситься */
  const sl = weekSlots().find(x => x.st === 'open');
  return sl ? sl.k : 'mon';
}
/* слоти тижня Пн/Ср/Пт, кожен можна зсунути на 1 день (Пн→Вт, Ср→Чт, Пт→Сб; неділя закриває пропущену пʼятницю).
   Друге тренування у вікні зараховується наступному слоту наперед. Пропущений слот — червоний, коли вікно закрилося.
   Для програм А/Б (Lin4ik) — номер комплексу в кожному слоті: тиждень починається з протилежного до останнього зробленого. */
const cxOf = day => day === 'wed' ? 2 : 1;
function weekSlots(ws = weekStart(Date.now())){
  const DAY = 864e5, all = S.workouts.filter(w => !w.deleted), first = all.length ? all[0].start : null;
  const slots = [{k:'mon', a:0, b:1}, {k:'wed', a:2, b:3}, {k:'fri', a:4, b:5}].map(x => ({...x, w:null}));
  all.filter(w => w.start >= ws && w.start < ws + 7 * DAY).forEach(w => {
    const d = (new Date(w.start).getDay() + 6) % 7;
    let sl = slots.find(x => !x.w && x.b >= d);
    if (!sl && d === 6 && !slots[2].w){ sl = slots[2]; sl.late = true; }
    if (sl) sl.w = w;
  });
  const cur = weekStart(Date.now()) === ws, t = cur ? (new Date().getDay() + 6) % 7 : 7;
  slots.forEach(x => { const end = ws + (x.b + 1) * DAY; x.st = x.w ? 'done' : x.b < t && first !== null && end > first ? 'miss' : x.b < t ? 'pre' : 'open'; x.key = ws + ':' + x.k; });
  if (isAB()){
    const prev = all.filter(w => w.start < ws).pop(); let c = prev ? 3 - cxOf(prev.day) : 1;
    slots.forEach(x => { if (x.w){ x.c = cxOf(x.w.day); c = 3 - x.c; } else if (x.st === 'open'){ x.c = c; c = 3 - c; } else x.c = null; });
  }
  return slots;
}
const MISS = ['Я не ображаюсь. Я просто дивлюсь.', 'Томек записав. Томек запамʼятав.', 'Я чекав біля тренажера. З рушником.', 'Нічого, буває. Але я все бачив.'];
function missBanner(){
  const DAY = 864e5, ws = weekStart(Date.now());
  const cand = [...weekSlots(ws - 7 * DAY), ...weekSlots(ws)].filter(x => x.st === 'miss');
  const m = cand.pop(); if (!m) return '';
  const end = +m.key.split(':')[0] + (m.b + 1) * DAY;
  if (Date.now() - end > 3 * DAY || S.missSeen[m.key] || S.workouts.some(w => w.start >= end)) return '';
  const ph = MISS[(m.b + new Date(end).getDate()) % MISS.length];
  return `<div class="banner miss">${tom('sideeye','tomban')}<span class="grow"><b>${DAY_NAME[m.k]} без тренування.</b> ${ph}${isAB() ? (() => { const nx = weekSlots().find(x => x.st === 'open'), c = cxOf(nextDay()); return nx ? ` День ${c} переїхав на ${({mon:'понеділок', wed:'середу', fri:'пʼятницю'})[nx.k]}.` : ` День ${c} чекає на наступне тренування.`; })() : ''}</span><button class="btn" data-act="missok" data-k="${m.key}">Ок</button></div>`;
}
function weekCounts(){ const m = new Map(); S.workouts.forEach(w => { const k = weekStart(w.start); m.set(k, (m.get(k) || 0) + 1); }); return m; }
/* серія повних тижнів (3 з 3); один неповний тиждень на календарний місяць — «заморозка», серію не рве */
function streakInfo(){
  const m = weekCounts(); if (!S.workouts.length) return {n: 0, frozen: 0};
  const first = weekStart(S.workouts[0].start); let k = weekStart(Date.now()), n = 0; const frozen = new Set();
  if ((m.get(k) || 0) < 3) k = weekStart(k - 3 * 864e5);
  let guard = 0;
  while (k >= first && guard++ < 600){
    if ((m.get(k) || 0) >= 3) n++;
    else { const d = new Date(k), mk = d.getFullYear() * 12 + d.getMonth(); if (frozen.has(mk) || n === 0) break; frozen.add(mk); }
    k = weekStart(k - 3 * 864e5);
  }
  return {n, frozen: frozen.size};
}
const streakWeeks = () => streakInfo().n;
function blockWeek(){ if (!S.blockStart) return 1; return Math.floor((weekStart(Date.now()) - weekStart(S.blockStart)) / (7 * 864e5)) + 1; }
const P3_END = new Date('2027-03-01T00:00').getTime();
const blockLen = () => person === 'p3' && !S.blockStart ? Math.max(1, Math.floor((P3_END - weekStart(Date.now())) / 6048e5)) : (S.blockLen || 8);
const isEvening = w => new Date(w.end).getHours() >= 16;
const shakes = () => S.workouts.filter(isEvening).length;
const inDeload = () => S.deloadUntil && Date.now() < S.deloadUntil;
const COMPOUND = new Set(['V-squat','Leg press 45°','Romanian deadlift','Hip thrust','T-bar row','Lat pulldown','Chest-supported row','Chest press','Seated cable row','Cable pulldown','Dumbbell bench press','Smith squat','Dumbbell RDL','Neutral-grip DB bench press','Static lunge']);
/* сигнал розвантаження: 2 тижні без прогресу в більшості базових вправ, або два важкі тренування поспіль */
function deloadSignal(){
  if (inDeload() || (S.deloadSnooze && Date.now() < S.deloadSnooze) || S.workouts.length < 6) return null;
  const now = Date.now(), D = 864e5; let tot = 0, stuck = 0;
  const score = it => Math.max(...it.sets.filter(x => x.done && x.w).map(x => x.w * (1 + (x.r || 0) / 30)));
  const ens = new Set(S.workouts.flatMap(w => w.items.filter(it => COMPOUND.has(it.en)).map(it => it.en)));
  ens.forEach(en => { const e = entriesFor(en).filter(x => !x.w.deload);
    const recent = e.filter(x => now - x.w.start <= 14 * D), older = e.filter(x => now - x.w.start > 14 * D && now - x.w.start <= 35 * D);
    if (!recent.length || !older.length) return; tot++;
    if (Math.max(...recent.map(x => score(x.it))) <= Math.max(...older.map(x => score(x.it)))) stuck++; });
  if (tot >= 3 && stuck / tot >= 0.6) return 'stuck';
  const last2 = S.workouts.slice(-2);
  if (last2.length === 2 && last2.every(w => w.mood === '😫')) return 'tired';
  if (last2.length === 2 && last2.every(w => { const f = w.items.filter(it => it.feel); return f.length >= 3 && f.filter(it => it.feel === 'hard').length / f.length >= 0.5; })) return 'tired';
  return null;
}
function entriesFor(en){ const out = []; S.workouts.forEach(w => w.items.forEach(it => { if (it.en === en && it.sets.some(s => s.done)) out.push({w, it}); })); return out; }
function rangeOf(day, en){ const d = P.days.find(x => x.key === day); for (const s of (d && d[person]) || []){ if (s.en === en) return s; if (s.alt && s.alt.en === en) return s.alt; } return null; }
/* якщо та сама вправа в різні дні має різний діапазон (важко 5–8 / помірно 8–10) — минулий раз беремо з дня з тим самим діапазоном */
function lastFor(en, st){ const e = entriesFor(en); if (!e.length) return null;
  if (st && st.max){ const same = e.filter(x => { const r = rangeOf(x.w.day, en); return r && r.min === st.min && r.max === st.max; }); if (same.length) return same[same.length - 1]; }
  return e[e.length - 1]; }
function bestFor(en){
  let bw = -1, br = 0;
  entriesFor(en).forEach(({it}) => it.sets.forEach(s => { if (!s.done || s.w == null) return; if (s.w > bw){ bw = s.w; br = s.r || 0; } else if (s.w === bw && (s.r || 0) > br) br = s.r || 0; }));
  return bw < 0 ? null : {w: bw, r: br};
}
/* порада на сьогодні за минулим разом і оцінкою «Як було?»:
   up — додати вагу (повтори з низу плану); reach — дотягнути до верху; hold — тримати вагу; down — зменшити на крок */
function adviceFor(st){
  if (!st || st.type !== 'weight' || !['reps', 'steps'].includes(st.unit) || !st.max || inDeload()) return null;
  let e = entriesFor(st.en); const same = e.filter(x => { const r = rangeOf(x.w.day, st.en); return r && r.min === st.min && r.max === st.max; }); if (same.length) e = same;
  const l = e[e.length - 1]; if (!l) return null;
  const done = l.it.sets.filter(s => s.done); if (done.length < st.sets) return null;
  /* робочі підходи — з найбільшою вагою (легший перший підхід не заважає) */
  const w0 = Math.max(...done.map(s => s.w || 0)); if (!w0) return null;
  const work = done.filter(s => s.w === w0); if (work.length < Math.max(1, st.sets - 1)) return null;
  const reps = work.map(s => s.r || 0), mn = Math.min(...reps), mx = Math.max(...reps), f = l.it.feel;
  if (st.unit === 'steps') return f === 'easy' && mn >= st.max ? {t: 'up', w: wMove(st.en, w0, 1, st.step), w0} : null;
  if (f === 'hard'){
    const p = e[e.length - 2];
    if (p && p.it.feel === 'hard' && mn < st.min) return {t: 'down', w: wMove(st.en, w0, -1, st.step), w0};
    return {t: 'hold', w0, n: st.max};
  }
  if (mn >= st.max || (f === 'easy' && mn >= st.max - 1)) return {t: 'up', w: wMove(st.en, w0, 1, st.step), w0};
  if (f === 'easy' && mx < st.max - 1) return {t: 'reach', n: st.max};
  return null;
}
/* рівні кору: розминка й планки ускладнюються варіантом, а не кількістю */
const levelsOf = en => lib(en).levels || null;
const lvlOf = en => (S.lvl && S.lvl[en]) || 1;
function lvlAdvice(st){
  const L = levelsOf(st.en); if (!L || st.type !== 'body' || !st.max) return null;
  const cur = lvlOf(st.en); if (cur >= L.length) return null;
  const e = entriesFor(st.en).filter(x => (x.it.lvl || 1) === cur), l = e[e.length - 1]; if (!l) return null;
  const done = l.it.sets.filter(s => s.done); if (done.length < st.sets) return null;
  return done.every(s => (s.r || 0) >= st.max) ? {n: cur + 1, t: L[cur]} : null;
}
function setLvl(en, n){
  const L = levelsOf(en); if (!L) return; n = Math.max(1, Math.min(L.length, n));
  S.lvl = S.lvl || {}; S.lvl[en] = n;
  const A = S.active; if (A) Object.keys(A.items).forEach(id => { const it = A.items[id]; if (it.en !== en) return; it.lvl = n; const st = effStep(A.day, id); it.sets.forEach(x => { if (!x.done){ x.r = st.min || x.r; x.t = 0; } }); });
  save();
}
function suggestUp(step, en){
  const a = adviceFor(step); return a && a.t === 'up' ? a.w : null;
}
const effStep = (day, id) => { const s = stepById(day, id); const a = S.active && S.active.items[id]; return a && a.useAlt && s.alt ? Object.assign({}, s, s.alt, {id: s.id, kind: s.kind, note: s.note, isAlt: true}) : s; };
function perSet(st){ return st.type === 'warm' ? 1.5 : st.type === 'body' || st.kind === 'warm' ? 1.1 : 2.8; }
function remainingMin(){
  const A = S.active; let m = 0, n = 0;
  A.queue.forEach(id => { const st = effStep(A.day, id); if (st.kind === 'extra') return; const it = A.items[id]; const done = it ? it.sets.filter(s => s.done).length : 0; const left = st.sets - done; if (left > 0){ m += left * perSet(st); n++; } });
  return {min: m, ex: n};
}
const tomeks = kg => { const n = Math.round(kg / TOMEK_KG); return `${fmtInt(n)} ${n % 10 === 1 && n % 100 !== 11 ? 'Томек' : [2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100) ? 'Томеки' : 'Томеків'}`; };
function tonnageOf(items){
  let t = 0; items.forEach(it => { if (it.type !== 'weight' || it.unit !== 'reps') return; it.sets.forEach(s => { if (s.done && s.w && s.r) t += s.w * s.r * (it.side ? 2 : 1); }); }); return t;
}

/* ---------- досягнення ---------- */
const TOMEK_KG = 4;
const badge = (id, cls) => { const B = window.BADGE || {}; return (B[id] || B._secret || '').replace('<svg class="badge"', `<svg class="badge ${cls || ''}"`); };
const homeDays = () => Object.values(S.home || {}).filter(a => a && a.length).length;
const ACH = [
  /* [id, іконка, назва, умова, людина (не використовується), секретна] */
  ['first','journal','Записана в журнал Томека', s => s.workouts.length >= 1],
  ['w10','kitten','Кошеня · 10 тренувань', s => s.workouts.length >= 10],
  ['w25','murr','Мурчик · 25 тренувань', s => s.workouts.length >= 25],
  ['w50','big','Котяра · 50 тренувань', s => s.workouts.length >= 50],
  ['w100','tiger','Тигр · 100 тренувань', s => s.workouts.length >= 100],
  ['week','calok','Повний тиждень: 3 з 3', s => [...weekCounts().values()].some(v => v >= 3)],
  ['month','flame','Місяць без пропусків', s => streakWeeks() >= 4],
  ['block','grad','Блок завершено', s => s.blockStart && blockWeek() > blockLen() && s.workouts.filter(w => w.start >= s.blockStart).length >= blockLen() * 2],
  ['pr1','star','Перший рекорд', s => s.workouts.some(w => (w.prs || []).length)],
  ['pr10','stars','10 рекордів', s => s.workouts.reduce((a, w) => a + (w.prs || []).length, 0) >= 10],
  ['up10','liftup','Ваговий підйомник · +вага 10 разів', s => s.workouts.reduce((a, w) => a + (w.ups || 0), 0) >= 10],
  ['tom1k','kb1k','Тисяча Томеків · 4 т загалом', s => s.workouts.reduce((a, w) => a + (w.tonnage || 0), 0) >= 1000 * TOMEK_KG],
  ['tom10k','kb10k','10 000 Томеків · 40 т загалом', s => s.workouts.reduce((a, w) => a + (w.tonnage || 0), 0) >= 10000 * TOMEK_KG],
  ['home10','homecat','Домашня кішка · 10 днів удома', s => homeDays() >= 10],
  ['home30','mat','Килимок — мій дім · 30 днів', s => homeDays() >= 30],
  ['m1','ruler','Перші заміри', s => s.measurements.length >= 1],
  ['m4','cal4','Чотири неділі поспіль', s => { const ws = new Set(s.measurements.map(m => weekStart(new Date(m.date).getTime()))); let k = weekStart(Date.now()), n = 0; if (!ws.has(k)) k = weekStart(k - 3 * 864e5); while (ws.has(k)){ n++; k = weekStart(k - 3 * 864e5); } return n >= 4; }],
  ['lark','lark','Жайворонок · тренування до 8:00', s => s.workouts.some(w => new Date(w.start).getHours() < 8), null, true],
  ['owl','owl','Нічна сова · тренування після 20:00', s => s.workouts.some(w => new Date(w.start).getHours() >= 20), null, true],
  ['shake','shake10','Шейк №10 · 10 вечірніх тренувань', s => s.workouts.filter(w => new Date(w.end).getHours() >= 16).length >= 10, null, true],
  ['wow','shock','Томек у шоці · вага одразу +10%', s => s.workouts.some(w => w.wow), null, true],
  ['comeback','peek','Повернення · після перерви 10+ днів', s => s.workouts.some((w, i) => i && w.start - s.workouts[i - 1].end > 10 * 864e5), null, true],
  ['fri13','cat13','Чорний кіт · тренування в пʼятницю, 13-го', s => s.workouts.some(w => isF13(new Date(w.start))), null, true]
];
const achList = () => ACH.filter(a => !a[4] || a[4] === person);
/* після видалення: прибрати ачівки, умова яких більше не виконується */
function recheckAch(){ const lost = []; Object.keys(S.ach).forEach(id => { const a = achById(id); let ok = false; try { ok = a && !!a[3](S); } catch(e){} if (!ok){ lost.push(id); delete S.ach[id]; } }); return lost; }
function checkAch(){ const fresh = []; achList().forEach(([id,,, test]) => { if (!S.ach[id]){ let ok = false; try { ok = !!test(S); } catch(e){} if (ok){ S.ach[id] = Date.now(); fresh.push(id); } } }); return fresh; }
const achById = id => ACH.find(a => a[0] === id);

/* ---------- вибір людини ---------- */
function chooseScreen(){
  return `<div class="choose">
    ${tom('logo','tomchoose')}
    <h1>Хто тренується на цьому телефоні?</h1>
    <p class="muted">Кожна бачить свою програму й свій трекер. Дані зберігаються лише на цьому телефоні.</p>
    ${Object.entries(P.people).map(([k, n]) => `<button class="big" data-person="${k}">${esc(n)}</button>`).join('')}
  </div>`;
}

/* ---------- сьогодні ---------- */
/* ---------- лист від Томека: у неділю — підсумок тижня, у понеділок — якщо не прочитала ---------- */
function letterInfo(){
  const wd = new Date().getDay(); if (wd !== 0 && wd !== 1) return null;
  const ws = wd === 0 ? weekStart(Date.now()) : weekStart(Date.now() - 7 * 864e5), we = ws + 7 * 864e5;
  if (S.letterSeen === ws) return null;
  const inW = t => t >= ws && t < we, dayT = k => new Date(k + 'T12:00').getTime();
  const W = S.workouts.filter(w => inW(w.start));
  return {ws, wd, n: W.length, prs: W.reduce((a, w) => a + (w.prs || []).length, 0), ups: W.reduce((a, w) => a + (w.ups || 0), 0),
    ton: W.reduce((a, w) => a + (w.tonnage || 0), 0), home: Object.entries(S.home).filter(([k, a]) => a.length && inW(dayT(k))).length,
    meas: S.measurements.some(m => inW(dayT(m.date)))};
}
function letterHtml(){
  const L = letterInfo(); if (!L) return '';
  const plan = hasPlan(); let t, h;
  if (!plan){ t = L.home ? 'smug' : 'peek'; h = L.home ? `Кор цього тижня: ${L.home} ${L.home === 1 ? 'раз' : L.home < 5 ? 'рази' : 'разів'}` : 'Новий тиждень — новий кор'; }
  else if (L.n >= 3){ t = 'proud'; h = 'Повний тиждень!'; }
  else if (L.n === 2){ t = 'smug'; h = 'Два з трьох — міцно'; }
  else if (L.n === 1){ t = 'loaf'; h = 'Одне тренування — краще, ніж нуль'; }
  else { t = 'sleep'; h = 'Тиждень відпочинку. Новий — новий шанс'; }
  const ln = [];
  if (plan) ln.push(`тренувань <b>${L.n}</b> з 3`);
  if (L.prs) ln.push(`рекордів <b>${L.prs}</b>`);
  if (L.ups) ln.push(`вага вгору у <b>${L.ups}</b> вправах`);
  if (L.ton) ln.push(`піднято <b>${tomeks(L.ton)}</b>`);
  if (L.home && plan) ln.push(`удома <b>${L.home}</b>`);
  const mb = L.meas ? '' : `<button class="btn" data-act="addm">${ic('ruler')} ${L.wd === 0 ? 'Неділя — день замірів' : 'Внести заміри'}</button>`;
  return `<div class="letter">${tom(t, 'tomban')}<div class="grow"><small>Лист від Томека · ${L.wd === 0 ? 'підсумок тижня' : 'минулий тиждень'}</small><b>${h}</b>${ln.length ? `<p>${ln.join(' · ')}</p>` : ''}
    <div class="row wrap" style="gap:8px; margin-top:8px">${mb}<button class="btn ghost" data-act="letterok" data-ws="${L.ws}">Прочитала</button></div></div></div>`;
}
const hasPlan = () => P.days.some(d => (d[person] || []).length);
function soonScreen(){
  return `<div class="top">${tom('logo','tomhead')}<h1>Привіт, ${esc(who())}</h1>${gear()}</div>
    ${letterHtml()}
    <div class="card soon">${tom('sideeye','tomhero')}
      <h2>Де моя програма?</h2>
      <p>Томек складає її під тебе, а не з шаблону. Поки що можна вже грати: кор удома приносить ачівки, а заміри — точку старту, з якою потім буде що порівнювати.</p>
      <button class="big" data-go="home">${ic('home')} Кор удома</button>
      <button class="big ghost" data-act="addm">${ic('ruler')} Внести заміри</button>
    </div>
    ${tabbar()}`;
}
function todayScreen(){
  if (!hasPlan()) return soonScreen();
  const day = selDay || (S.active ? S.active.day : nextDay());
  const cont = S.active && S.active.day !== day ? ` (${dName(S.active.day).toLowerCase()})` : '';
  const steps = plan(day).filter(s => s.kind !== 'extra');
  const ws = weekStart(Date.now());
  const slots = weekSlots(ws);
  const est = Math.round(steps.reduce((a, s) => a + s.sets * perSet(s), 0) + 6);
  const si = streakInfo(), streak = si.n;
  const bw = blockWeek();
  const backupOld = S.workouts.length >= 3 && (!S.lastBackup || Date.now() - S.lastBackup > 30 * 864e5);
  const names = steps.filter(s => s.kind === 'main' || s.kind === 'core').map(s => s.en);
  return `<div class="top">${tom('logo','tomhead')}<h1>Привіт, ${esc(who())}</h1>${gear()}</div>
    ${typeof advHome === 'function' ? advHome() : ''}
    <div class="row wrap" style="margin-bottom:14px">
      <span class="pill">${bw <= blockLen() ? `Тиждень ${bw} з ${blockLen()}` : `${ic('grad')} Блок завершено`}</span>
      <span class="pill">${ic('flame')} Серія: ${streak} ${streak === 1 ? 'тиждень' : streak >= 2 && streak <= 4 ? 'тижні' : 'тижнів'}${si.frozen ? ` · ${ic('snow')}` : ''}</span>
      ${inDeload() ? `<span class="pill">${ic('feather')} Легкий тиждень</span>` : ''}
    </div>
    ${bannersHtml(bw)}
    <div class="card">
      <div class="row" style="justify-content:space-between">
        <h2>${dName(day)}</h2>
        <div class="seg" role="group" aria-label="День">${isAB() ? ['mon', 'wed'].map(k => `<button data-day="${k}" aria-pressed="${k === day}">${dTab(k)}</button>`).join('') : DAY_ORDER.map(k => `<button data-day="${k}" aria-pressed="${k === day}">${DAY_TAB[k]}</button>`).join('')}</div>
      </div>
      <p class="muted small" style="margin-top:4px">${steps.filter(s => s.kind === 'main' || s.kind === 'core').length} вправ · ~${est} хв · ${S.settings.duration} хв у залі</p>
      <ul class="preview">${names.map(n => `<li>${esc(nm(n))}</li>`).join('')}</ul>
      <button class="big" data-act="start" data-dayv="${day}">${S.active ? `${ic('play')} ПРОДОВЖИТИ${cont}` : `${ic('play')} ПОЧАТИ ТРЕНУВАННЯ`}</button>
      <div class="dots">${slots.map(x => `<span class="dot ${x.st === 'done' ? 'done' : x.st === 'miss' ? 'miss' : ''}${x.late ? ' late' : ''}"><i></i>${DAY_TAB[x.k]}${isAB() && x.c ? ` · ${x.c}` : ''}</span>`).join('')}<span class="dot" style="margin-left:auto">цей тиждень</span></div>
    </div>
    <button class="big ghost" data-act="dayplan" data-dayv="${day}">${ic('book')} План дня й техніка</button>
    ${tabbar()}`;
}

/* банери головного екрана за пріоритетом — показується лише перший */
function bannersHtml(bw){
  const list = [missBanner(), typeof advHideWeekly === 'function' && advHideWeekly() ? '' : letterHtml()];
  let h = '';
  if (isF13()) h += `<div class="banner f13">${tom('smug','tomban')}<span class="grow"><b>Пʼятниця, 13-те.</b> ${F13.ban[((person || 'p1').charCodeAt(1) + new Date().getMonth()) % F13.ban.length]}</span></div>`;
  const key = String(S.blockStart);
  if (S.blockStart && bw > blockLen()) h += `<div class="banner ok">${tom('proud','tomban')}<span class="grow"><b>${person === 'p3' ? 'Комплекс завершено!' : 'Блок завершено!'}</b> ${person === 'p3' ? 'Нова програма вже на підході. А поки — підсумок і сертифікат.' : 'Подивись підсумок і отримай сертифікат.'}</span><button class="btn" data-act="blockend">Підсумок</button></div>`;
  else if (S.blockStart && bw === 3 && !S.cpSeen[key + ':3']) h += `<div class="banner">${tom('inspector','tomban')}<span class="grow"><b>Контрольна точка, 3-й тиждень.</b> Якщо якась вправа не заходить — болить, незручно або тренажер вічно зайнятий — запиши в нотатку після тренування, замінимо.</span><button class="btn" data-act="cpok" data-k="${key}:3">Ок</button></div>`;
  const ds = deloadSignal();
  if (ds) h += `<div class="banner">${tom(ds === 'stuck' ? 'shy' : 'back','tomban')}<span class="grow"><b>${ds === 'stuck' ? 'Прогрес стоїть 2 тижні.' : 'Два важкі тренування поспіль.'}</b> Схоже, час на легкий тиждень: ті самі вправи, вага −25%.</span></div>
    <div class="row" style="margin:-4px 0 12px"><button class="btn acc grow" data-act="deload">Почати легкий тиждень</button><button class="btn" data-act="deloadlater">Пізніше</button></div>`;
  return list.find(Boolean) || h.split(/(?=<div class="banner)/).filter(Boolean)[0] || '';
}
const needBackup = () => S && S.workouts.length >= 3 && (!S.lastBackup || Date.now() - S.lastBackup > 30 * 864e5);

/* ---------- старт тренування ---------- */
function startWorkout(day){
  if (!S.active){
    const q = plan(day).map(s => s.id);
    const lastW = S.workouts[S.workouts.length - 1];
    S.active = { day, start: Date.now(), queue: q, idx: 0, items: {}, overAsked: false, prs: [], ups: 0, restEnd: null, restTotal: 0 };
    save();
    if (lastW && Date.now() - lastW.end > 10 * 864e5){ const dd = Math.floor((Date.now() - lastW.end) / 864e5); S.active.tb = {n: 1, pr: 0, at: 0, first: true, ex: 0};
      setTimeout(() => say(pick(FUN.comeback.concat([`Томек виглядав тебе ${dd} ${dd % 10 === 1 && dd % 100 !== 11 ? 'день' : [2,3,4].includes(dd % 10) && ![12,13,14].includes(dd % 100) ? 'дні' : 'днів'}`])), 'fun', '', 'peek'), 500); }
  }
  requestWake();
  go('workout');
}
function ensureItem(id){
  const A = S.active; if (A.items[id]) return A.items[id];
  const st = effStep(A.day, id);
  const it = { en: st.en, useAlt: false, sets: [], ...(levelsOf(st.en) ? {lvl: lvlOf(st.en)} : {}) };
  A.items[id] = it; fillSets(id); return it;
}
function fillSets(id){
  const A = S.active, it = A.items[id], st = effStep(A.day, id);
  it.en = st.en;
  const last = lastFor(st.en, st);
  const a = adviceFor(st);
  /* вага: робоча (найбільша з минулого разу) в усіх підходах; повтори — з робочих підходів */
  const ld = last ? last.it.sets.filter(s => s.done) : [], wmax = st.type === 'weight' && ld.length ? Math.max(...ld.map(s => s.w || 0)) : 0;
  const work = wmax ? ld.filter(s => s.w === wmax) : ld;
  it.sets = Array.from({length: st.sets}, (_, i) => {
    const ls = last ? (work[i] || work[work.length - 1] || last.it.sets[i] || last.it.sets[last.it.sets.length - 1]) : null;
    let w = ls ? ls.w : null, r = ls ? ls.r : (st.min || null);
    if (a && a.t === 'up'){ w = a.w; r = st.min || r; }
    if (a && a.t === 'down') w = a.w;
    if (inDeload() && w != null && st.type === 'weight') w = wFloor(st.en, w * 0.75, st.step);
    if (st.type === 'warm') return {done: false};
    if (st.type === 'body') w = null;
    if (levelsOf(st.en) && (!last || (last.it.lvl || 1) !== lvlOf(st.en))) r = st.min || r;
    return {w, r, done: false};
  });
}

/* ---------- екран вправи ---------- */
/* фото тренажерів (офлайн, з кешу застосунку) */
const PHOTO = {'V-squat':'vsquat-drax','Leg press 45°':'legpress-hack','Calf press 45°':'legpress-hack','Hip thrust':'hipthrust-drax','Romanian deadlift':'rack-platform',
  'Seated leg curl':'legcurl-s72','Hip adduction':'adductor','Hip abduction':'adductor','Leg extension':'legext-s71','Calf press':'legpress-s70',
  'Smith squat':'smith-fw161','Back extension Y':'backext-45','Back extension 45°':'backext-45','Cable kickback':'ms50',
  'T-bar row':'tbar-drax','Face pull':'ms50','Cable lateral raise':'ms50','Pallof press':'ms50','Cable pulldown':'ms50','Seated cable row':'ms50','Cable fly':'ms50','Cable pushdown':'ms50',
  'Multi Fly lateral raise':'multifly','Multi Fly rear raise':'multifly','Reverse pec deck':'pecfly','Pec deck fly':'pecfly','Lat pulldown':'lat-s33',
  'Chest-supported row':'row-s34','Chest press':'chest-s13','Triceps extension':'triceps-s42','Biceps curl machine':'biceps-s40','Ab crunch machine':'ab-s531',
  'Machine shoulder press':'shoulder-s23','Incline chest press':'incline-drax','High Row':'highrow-drax','Hack squat':'legpress-hack',};
const photoSrc = en => PHOTO[en] ? `img/${PHOTO[en]}.jpg` : null;
const thumb = en => photoSrc(en) ? `<button class="thumb" data-act="zoom" data-src="${photoSrc(en)}" aria-label="Фото тренажера"><img src="${photoSrc(en)}" alt="" loading="lazy"></button>` : '';
function techHtml(en){
  const L = lib(en), t = L.tech; if (!t) return '';
  const m = L.muscles;
  const ph = photoSrc(en);
  const figure0 = m ? `<div class="tfig">${bodySvg(k => m.p.includes(k) ? 'mp' : m.s.includes(k) ? 'ms' : 'm0', k => P.muscles[k] || k, "Задіяні м'язи")}</div>` : '';
  const figure = ph ? `<div class="tpair"><button class="tphoto" data-act="zoom" data-src="${ph}" aria-label="Фото тренажера"><img src="${ph}" alt="Тренажер"></button>${figure0}</div>` : figure0;
  const pers = t[person] ? `<p class="pers"><b>${esc(who())}:</b> ${esc(t[person])}</p>` : '';
  return `<div class="tech">${figure}
    <p class="exua" lang="en">${esc(enm(en))}</p>
    <p class="tfocus"><b>Фокус:</b> ${esc(t.focus)}</p>
    <ol>${t.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    ${t.tips && t.tips.length ? `<ul class="ttips">${t.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${L.levels ? `<div class="lvls"><b>Рівні</b>${L.levels.map((x, i) => `<button data-act="lvl" data-en="${esc(en)}" data-n="${i + 1}" aria-pressed="${lvlOf(en) === i + 1}"><i>${i + 1}</i><span>${esc(x)}</span></button>`).join('')}</div>` : ''}
    ${t.fun ? `<p class="tfun">${esc(t.fun)}</p>` : ''}${pers}
    ${t.why ? `<p class="twhy"><b>Що дає:</b> ${esc(t.why)}</p>` : ''}</div>`;
}
let techOpen = false;
function stepper(i, field, val, unit, stepv){
  return `<div class="step"><button data-act="dec" data-i="${i}" data-f="${field}" data-s="${stepv}" aria-label="менше">−</button>
    <input inputmode="decimal" enterkeyhint="done" data-i="${i}" data-f="${field}" value="${val == null ? '' : fmt(val)}" placeholder="—" aria-label="${field === 'w' ? 'вага' : 'повтори'}">
    <button data-act="inc" data-i="${i}" data-f="${field}" data-s="${stepv}" aria-label="більше">+</button></div>`;
}
function workoutScreen(){
  const A = S.active; if (!A) return todayScreen();
  if (A.idx >= A.queue.length) A.idx = A.queue.length - 1;
  const id = A.queue[A.idx]; const st = effStep(A.day, id); const it = ensureItem(id);
  const L = lib(st.en);
  /* лічильник і прогрес — лише основні вправи й кор, без розминки та «Якщо є час» */
  const mainIds = A.queue.filter(q => ['main', 'core'].includes(effStep(A.day, q).kind));
  const doneCount = mainIds.filter(q => { const x = A.items[q]; return x && x.sets.length && x.sets.every(s => s.done); }).length;
  const posLbl = st.kind === 'warm' ? 'Розминка' : st.kind === 'extra' ? 'Додатково' : `${mainIds.indexOf(id) + 1}/${mainIds.length}`;
  const pct = Math.round(doneCount / Math.max(1, mainIds.length) * 100);
  const last = lastFor(st.en, st);
  const unitR = st.unit === 'sec' ? 'с' : st.unit === 'm' ? 'м' : '';
  const kindLbl = {warm:'Розминка', main:'Силова', core:'Кор', extra:'Якщо є час'}[st.kind];
  let rows = '';
  if (st.type === 'warm'){
    const d = it.sets[0] && it.sets[0].done;
    rows = `${warmHint()}<button class="warmcheck ${d ? 'done' : ''}" data-act="warm"><i>${d ? '✓' : ''}</i>${d ? 'Зроблено' : 'Позначити як зроблено'}</button>`;
  } else {
    const hdr = `<div class="sethdr"><span>#</span><span>${st.type === 'weight' ? 'Вага, кг' : ''}</span><span>${st.unit === 'sec' ? 'Секунди' : st.unit === 'm' ? 'Метри' : st.unit === 'steps' ? 'Кроки' : 'Повтори'}${st.side ? '/бік' : ''}</span><span></span></div>`;
    rows = `<div class="sets">${hdr}${it.sets.map((s, i) => `<div class="set ${s.done ? 'done' : ''}"><span class="n">${i + 1}</span>
      ${st.type === 'weight' ? stepper(i, 'w', s.w, 'кг', st.step) : st.unit === 'sec' && !s.done ? `<button class="holdbtn" data-act="hold" data-i="${i}">${ic('play')} Таймер</button>` : `<span class="muted small" style="text-align:center">${st.type === 'body' ? 'вага тіла' : ''}</span>`}
      ${stepper(i, 'r', s.r, unitR, st.unit === 'sec' ? 5 : st.unit === 'm' ? 5 : 1)}
      <button class="check" data-act="done" data-i="${i}" aria-label="підхід ${i + 1} зроблено">${ic('check')}</button></div>`).join('')}</div>`;
  }
  const ld = last ? last.it.sets.filter(s => s.done) : [];
  const lastShort = !ld.length ? '' : st.type === 'weight' ? (ld.every(s => s.w === ld[0].w) ? `${fmt(ld[0].w)} кг × ${ld.map(s => fmt(s.r)).join(' · ')}` : ld.map(s => `${fmt(s.w)} × ${fmt(s.r)}`).join(' · ')) : `${ld.map(s => fmt(s.r)).join(' · ')}${unitR ? ' ' + unitR : ''}`;
  const isLast = A.idx === A.queue.length - 1;
  const nextIsExtra = !isLast && effStep(A.day, A.queue[A.idx + 1]).kind === 'extra' && st.kind !== 'extra';
  return `<div class="wtop"><button class="iconbtn wide" data-act="minimize" aria-label="Згорнути тренування">${ic('down')}<span>Згорнути</span></button><button class="iconbtn" data-act="queue" aria-label="Усі вправи">${ic('list')}</button>
      <span class="muted">${posLbl}</span>
      <div class="clock" id="clock"></div>${gear()}</div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <div class="card">
      <div class="kindtag ${st.kind === 'extra' ? 'extra' : ''}">${kindLbl}${st.isAlt ? ' · заміна' : ''}${inDeload() && st.type === 'weight' ? ' · легкий тиждень −25%' : ''}</div>
      <div class="exhead"><div class="grow"><h1 class="exname">${esc(nm(st.en))}</h1>
      ${L.mach ? `<p class="mach">${esc(L.mach)}</p>` : ''}</div>${thumb(st.en)}</div>
      ${S.mnotes[st.en] ? `<button class="mnote" data-act="mnote">${ic('tool')} ${esc(S.mnotes[st.en])}</button>` : ''}
      ${st.note ? `<p class="note">${esc(st.note)}</p>` : ''}
      <p class="dose">План <b>${esc(st.dose)}</b>${lastShort ? ` · минулого разу <b>${lastShort}</b>` : ''}</p>
      ${cardHint(st, last)}
      ${rows}
      ${feelHtml(st, it)}
      <div class="tools">
        ${L.tech ? `<button class="btn" data-act="tech" aria-expanded="${techOpen}">${ic('book')} Техніка</button>` : ''}
        ${L.video ? `<a class="btn" style="text-decoration:none" href="${esc(L.video)}" target="_blank" rel="noopener">${ic('video')} Відео</a>` : ''}
        ${st.kind !== 'warm' ? `<button class="btn" data-act="busy">${ic('swap')} Зайнято?</button>` : ''}
        ${st.kind !== 'warm' && L.mach && L.mach !== 'Каремат' ? `<button class="btn" data-act="mnote">${ic('tool')} ${S.mnotes[st.en] ? 'Тренажер' : 'Тренажер'}</button>` : ''}
      </div>
      ${techOpen ? techHtml(st.en) : ''}
    </div>
    ${nextIsExtra ? `<p class="muted small" style="text-align:center">Основне тренування — до кінця цієї вправи. Далі «Якщо є час».</p>` : ''}
    <div class="rest" id="rest" hidden></div>
    <div class="rest hold" id="hold" hidden></div>
    <div class="wnav"><div>
      ${navButtons(st, isLast, nextIsExtra)}
    </div></div>`;
}
/* одна підказка на картці — найважливіша */
function cardHint(st, last){
  if (st.type === 'warm') return '';
  if (levelsOf(st.en)){
    const la = lvlAdvice(st), cur = lvlOf(st.en);
    if (la) return `<div class="up lvlup"><span>⬆ Спробуй рівень ${la.n}: ${esc(la.t)}</span><button data-act="lvl" data-n="${la.n}">Так</button></div>`;
    if (cur > 1) return `<div class="hint">Рівень ${cur}: ${esc(levelsOf(st.en)[cur - 1])}</div>`;
    return '';
  }
  const a = adviceFor(st), light = LIGHT.has(st.en);
  if (st.unit === 'steps'){
    if (a && a.t === 'up') return `<div class="up">⬆ Можна ${fmt(a.w)} кг — якщо спина й далі рівна</div>`;
    return `<div class="hint">${last ? 'Повільно, крок на «і-раз, і-два». Краще легше, але рівно' : 'Вперше: гантелі легші, ніж у румунській'}</div>`;
  }
  if (a && a.t === 'down') return `<div class="hint">↓ Двічі було важко — сьогодні ${fmt(a.w)} кг</div>`;
  if (a && a.t === 'up') return `<div class="up">⬆ ${light && person === 'p2' ? `Можна ${fmt(a.w)} кг. Тут вага — не мета: смикаєш — повернись` : person === 'p2' ? `Нова вага ${fmt(a.w)} кг: почни з ${st.min}, вниз так само повільно` : `Час додати вагу: ${fmt(a.w)} кг, почни з ${st.min} повторів`}</div>`;
  if (a && a.t === 'hold') return `<div class="hint">Тримай ${fmt(a.w0)} кг, поки ${a.n} не стануть комфортними</div>`;
  if (a && a.t === 'reach') return `<div class="hint">Сьогодні спробуй дотягнути до ${a.n} повторів</div>`;
  if (st.heavy) return `<div class="heavy">${tom('proud','tomheavy')}<span><b>Для кісток:</b> 8 — межа. Легко — роби до 12.</span></div>`;
  if (!last && st.type === 'weight') return `<div class="hint">Вперше: візьми вагу з запасом 2–3 повтори</div>`;
  return '';
}
function warmHint(){
  const A = S.active; const st0 = effStep(A.day, A.queue[A.idx]);
  if (st0.en === 'Treadmill / bike') return '';
  const fid = A.queue.find(q => { const x = effStep(A.day, q); return x.kind === 'main' && x.type === 'weight'; });
  if (!fid) return '';
  const f = effStep(A.day, fid); const l = lastFor(f.en, f); const up = suggestUp(f, f.en);
  let w = up != null ? up : l && l.it.sets[0] ? l.it.sets[0].w : null;
  if (w != null && inDeload()) w = w * 0.75;
  const half = w ? wFloor(f.en, w * 0.5, f.step) : null;
  return `<div class="last">Перша вправа: <b>${esc(nm(f.en))}</b>.<br>${half ? `Розминковий підхід: <b>≈ ${fmt(half)} кг × 8</b> — половина від ${fmt(w)} кг.` : 'Розминковий підхід: ≈ половина робочої ваги × 8.'}</div>`;
}
function feelHtml(st, it){
  if (st.type !== 'weight' || st.kind === 'warm' || !it.sets.length || !it.sets.every(s => s.done)) return '';
  const o = [['easy',`${ic('smile')} Легко`],['ok',`${ic('meh')} Норм`],['hard',`${ic('tired')} Важко`]];
  return `<div class="feel ${it.feel ? '' : 'ask'}"><span>Як було?</span>${o.map(([k, l]) => `<button data-feel="${k}" aria-pressed="${it.feel === k}">${l}</button>`).join('')}</div>`;
}
function navButtons(st, isLast, nextIsExtra){
  const A = S.active;
  const back = `<button data-act="prev" ${A.idx === 0 ? 'disabled' : ''}>${ic('left')} Назад</button>`;
  const fin = `<button class="fin" data-act="finish">${ic('check')} Завершити</button>`;
  if (isLast) return back + fin;
  if (st.kind === 'extra') return fin + `<button class="acc" data-act="next">Далі ${ic('right')}</button>`;
  if (nextIsExtra && allMainDone()) return fin + `<button class="acc" data-act="next">Якщо є час ${ic('right')}</button>`;
  return back + `<button class="acc" data-act="next">Далі ${ic('right')}</button>`;
}
function allMainDone(){ const A = S.active; return A.queue.every(q => { const st = effStep(A.day, q); if (st.kind === 'extra') return true; const x = A.items[q]; return x && x.sets.length && x.sets.every(s => s.done); }); }
function mainLeft(){ const A = S.active; return A.queue.filter(q => { const st = effStep(A.day, q); if (st.kind === 'extra') return false; const x = A.items[q]; return !(x && x.sets.length && x.sets.every(s => s.done)); }); }

/* годинник, відпочинок і перевірка часу */
let audioCtx = null;
function beep(){ try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.001, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(.3, audioCtx.currentTime + .02); g.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + .5); o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + .55); } catch(e){} }
function tick(){
  const ab = document.getElementById('abclock'); if (ab && S && S.active) ab.textContent = mmss((Date.now() - S.active.start) / 1000);
  if (screen !== 'workout' || !S.active) return;
  const A = S.active, el = document.getElementById('clock');
  const elapsed = (Date.now() - A.start) / 1000, total = S.settings.duration * 60, left = total - elapsed;
  const r = remainingMin();
  if (el){
    let msg, cls;
    if (r.ex === 0){ msg = left > 0 ? `лишилось ~${Math.round(left / 60)} хв · основне готово` : 'основне готово'; cls = 'okc'; }
    else if (left <= 0){ msg = `час вийшов · ще ~${Math.round(r.min)} хв`; cls = 'warnc'; }
    else if (r.min <= left / 60){ msg = `лишилось ~${Math.round(left / 60)} хв · встигаєш`; cls = 'okc'; }
    else { msg = `лишилось ~${Math.round(left / 60)} хв · ${r.ex} впр. можуть не влізти`; cls = 'warnc'; }
    el.innerHTML = `<b>${ic('timer')} ${mmss(elapsed)}</b><small class="${cls}">${msg}</small>`;
  }
  const rest = document.getElementById('rest');
  if (rest){
    if (A.restEnd){
      const rl = (A.restEnd - Date.now()) / 1000;
      rest.hidden = false;
      rest.className = 'rest' + (rl <= 0 ? ' over' : '');
      /* кнопки створюємо один раз, щосекунди міняємо лише текст — інакше на iPhone натискання «губляться» */
      if (!rest.firstElementChild){ rest.innerHTML = `<p class="resttip" id="resttip" hidden></p><div><span id="restlbl"></span><button data-act="rest30">+30 с</button><button data-act="restx" aria-label="Закрити відпочинок">${ic('x')}</button></div>`; }
      const tipEl = document.getElementById('resttip');
      if (tipEl){ const tp = rl > 0 ? (A.restTip || '') : ''; if (tipEl.dataset.t !== tp){ tipEl.textContent = tp; tipEl.dataset.t = tp; tipEl.hidden = !tp; } }
      const lbl = document.getElementById('restlbl');
      const txt = rl > 0 ? `${ic('timer')} Відпочинок <b>${mmss(rl)}</b>` : `${ic('check')} <b>Можна наступний підхід</b>`;
      if (lbl.dataset.t !== txt){ lbl.innerHTML = txt; lbl.dataset.t = txt; }
      if (rl <= 0 && !A.restBeeped){ A.restBeeped = true; beep(); flash(); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch(e){} }
      if (rl < -45){ A.restEnd = null; rest.hidden = true; save(); }
    } else rest.hidden = true;
  }
  if (left <= 0 && !A.overAsked && r.ex > 0 && sheetEl.hidden){
    A.overAsked = true; save();
    openSheet(`${tom('ogo','tomsheet')}<h2>${S.settings.duration} хв минуло</h2><p>Лишилось ${r.ex} ${r.ex === 1 ? 'вправа' : r.ex < 5 ? 'вправи' : 'вправ'} (~${Math.round(r.min)} хв). Доробиш?</p>
      <div class="opts"><button data-act="closesheet">${ic('flex')} Доробити решту<small>Тренування продовжується</small></button>
      <button data-act="finish">${ic('check')} Завершити зараз<small>Збережеться те, що зроблено</small></button></div>`);
  }
}
setInterval(tick, 1000);

/* ---------- таймер утримання (планка тощо): 3 с підготовки → відлік → сигнал → підхід зараховано ---------- */
let holdIv = null;
function holdStart(i){
  const A = S.active, id = A.queue[A.idx], st = effStep(A.day, id), s = A.items[id].sets[i];
  const target = Math.max(5, s.r || st.min || 20);
  A.restEnd = null; A.hold = {i, id, target, sides: st.side ? 2 : 1, side: 1, prepEnd: Date.now() + 3000, go: false};
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); } catch(e){}
  save(); render(); clearInterval(holdIv); holdIv = setInterval(holdTick, 250); holdTick();
}
function holdStop(save1){
  const A = S.active, H = A && A.hold; clearInterval(holdIv); holdIv = null; if (!H) return;
  A.hold = null; const hb = document.getElementById('hold'); if (hb){ hb.hidden = true; hb.innerHTML = ''; }
  if (!save1 || (!H.go && H.side === 1)){ save(); render(); return; }   // стоп під час підготовки = скасування
  const el = H.go ? Math.round((Date.now() - H.prepEnd) / 1000) : 0;
  const sec = H.side > 1 || el >= H.target ? H.target : Math.max(1, el);
  const it = A.items[H.id], s = it && it.sets[H.i]; if (!s){ save(); render(); return; }
  s.r = sec; if (A.queue[A.idx] !== H.id) A.idx = A.queue.indexOf(H.id);
  if (!s.done) markDone(H.i); else { save(); render(); }
}
function holdTick(){
  const A = S.active, H = A && A.hold, hb = document.getElementById('hold');
  if (!H){ clearInterval(holdIv); holdIv = null; return; }
  if (!hb) return;
  hb.hidden = false;
  if (!hb.firstElementChild) hb.innerHTML = `<div><span id="holdlbl"></span><button data-act="holdstop">Стоп</button><button data-act="holdx" aria-label="Скасувати таймер">${ic('x')}</button></div>`;
  const now = Date.now(), side = H.sides > 1 ? `Бік ${H.side} · ` : '';
  let txt;
  if (now < H.prepEnd) txt = `${side}Приготуйся… <b>${Math.ceil((H.prepEnd - now) / 1000)}</b>`;
  else {
    if (!H.go){ H.go = true; beep(); }
    const left = H.target - (now - H.prepEnd) / 1000;
    if (left <= 0){
      try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch(e){}
      beep(); flash();
      if (H.side < H.sides){ H.side++; H.prepEnd = now + 5000; H.go = false; save(); txt = `Інший бік… <b>5</b>`; }
      else { holdStop(true); return; }
    } else txt = `${side}Тримай <b>${mmss(left)}</b>`;
  }
  const lbl = document.getElementById('holdlbl'); if (lbl && lbl.dataset.t !== txt){ lbl.innerHTML = `${ic('timer')} ${txt}`; lbl.dataset.t = txt; }
}
function flash(){ const f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(() => f.remove(), 2300); }
function restFor(st){
  if (st.kind === 'core' || st.type === 'body') return S.settings.restCore;
  if (COMPOUND.has(st.en)) return st.min && st.min <= 8 ? S.settings.restHeavy : S.settings.restMain;
  return S.settings.restIso;
}
/* Lin4ik: мʼяко про темп і техніку */
const TEMPO = ['Наступний — раз-Томек, два-Томек униз.','Повільно вниз — це не слабкість, це половина роботи.','Відчуй, який мʼяз працює, — і тільки тоді рахуй повтор.','Томек не поспішає. І тобі не треба.'];
const TEMPO2 = ['Наступний — так само повільно вниз: 2–3 с.', 'Вага росте — темп не скорочуємо.', 'Повільно вниз — це половина роботи.'];
function restTipFor(st){
  if (person === 'p2') return st.kind === 'main' && st.type === 'weight' && Math.random() < .4 ? pick(TEMPO2) : null;
  if (person !== 'p3' || st.kind === 'warm') return null;
  const t = lib(st.en).tech; return (Math.random() < .35 && st.unit === 'reps') || !t || !t.focus ? pick(TEMPO) : `Фокус: ${t.focus}`;
}
const FUN = {
  up: ['Сильніше, ніж минулого разу 💪','Прогрес видно неозброєним оком 👀','Минула ти була б вражена 😎','Мʼязи записали це в щоденник 📈','Оце так! Плюс до минулого разу 🚀','Минула ти аплодує стоячи 👏','Мʼязи кажуть «дякую» 💌'],
  same: ['Стабільно, як швейцарський годинник ⌚','Стабільність — теж сила 🧱','Тримаєш планку. Буквально 😄','Рівно як минулого разу — база тримається 🧘','Тримаєш рівень — це теж робота 💼'],
  down: ['Сьогодні гравітація сильніша, ніж зазвичай 🌍','Не день рекордів — день характеру 😌','Навіть Місяць має фази 🌙','Легший день — теж тренування. Шейк не скасовується 🥤','Мʼязи сьогодні в режимі енергозбереження 🔋','Головне — прийшла. Решта наздожене 🐢'],
  first: ['Перший раз — є точка відліку ✍️','Записано! Тепер буде з чим порівнювати 📒'],
  deload: ['Легкий тиждень — так і задумано 🪶','Відновлення — теж частина прогресу 🌿'],
  wow: ['Ого, ти сильна! 💪','Це що зараз було? Сила! ⚡','Тренажер такого не чекав 😮','Хтось сьогодні снідав залізом 🍳','Ого! Плюс одразу видно 🚀'],
  streak: ['Третій раз поспіль більше — ти розганяєшся 🚂','Прогрес без вихідних 📈','Вага росте, як тісто на дріжджах 🥐','Хто тебе зупинить? Явно не цей тренажер 😎'],
  milestone: ['Ого, ти сильна! 💪','Записуємо в історію 📜','Залізо тебе поважає 🏋️','Новий рівень відкрито 🔓'],
  pr: ['Новий рекорд! 🏆','Ого, ти сильна! 🏆','Рекорд! Залізо в шоці 🏆','Оце потужно! Новий рекорд 🏆'],
  comeback: ['З поверненням! Мʼязи все памʼятають 🧠','Ти повернулась — це головне 🙌','Почнемо мʼякенько, тіло швидко згадає 🌱']
};
/* бюджет тостів: «помірно» — до 3 за тренування, між ними ≥ 2 вправи; «лише рекорди»; «часто» — як раніше, але без «так само» */
function funAllowed(prio, isPR){
  const A = S.active, mode = S.settings.fun || 'normal'; A.tb = A.tb || {n: 0, pr: 0, at: -9, first: false, ex: 0};
  const b = A.tb;
  if (mode === 'often') return prio > 0 || isPR;
  if (isPR) return b.pr < 2 && b.n < 4;
  if (mode === 'pr') return prio >= 5;
  if (prio <= 0 || b.n >= 3 || b.ex - b.at < 2) return false;
  if (prio === 1){ if (b.first) return false; b.first = true; }
  return true;
}
function funShown(isPR){ const b = S.active.tb; b.n++; b.at = b.ex; if (isPR) b.pr++; }
const MILES = [20,25,30,40,50,60,70,80,90,100,110,120,140,160,180,200];
const pick = a => a[Math.floor(Math.random() * a.length)];
/* фраза після вправи: [текст, Томек, пріоритет]. 0 — мовчимо */
function funPhrase(st, it){
  if (inDeload() && st.type === 'weight') return [pick(FUN.deload), 'back', 1];
  const es = entriesFor(st.en), l = es[es.length - 1]; if (!l) return [pick(FUN.first), 'first', 1];
  if (st.type === 'weight'){
    const mx = sets => Math.max(0, ...sets.filter(x => x.done).map(x => x.w || 0));
    const nowW = mx(it.sets), wasW = mx(l.it.sets), ever = Math.max(...es.map(e => mx(e.it.sets)));
    const mile = MILES.filter(m => m > ever && m <= nowW).pop();
    if (mile) return [`Перші ${mile} кг! ${pick(FUN.milestone)}`, 'yay', 5];
    if (wasW > 0 && nowW >= wasW * 1.1 && nowW - wasW >= 2 * st.step){ S.active.wow = true; return [pick(FUN.wow), 'ogo', 4]; }
    if (es.length >= 2){ const w2 = mx(es[es.length - 2].it.sets); if (w2 > 0 && wasW > w2 && nowW > wasW) return [pick(FUN.streak), 'smug', 3]; }
  }
  const sc = sets => sets.filter(x => x.done).reduce((a, x) => a + (st.type === 'weight' ? (x.w || 0) * (x.r || 0) : (x.r || 0)), 0);
  const now = sc(it.sets), was = sc(l.it.sets);
  return now > was * 1.005 ? [pick(FUN.up), 'smug', 2] : now < was * 0.995 ? [pick(FUN.down), 'shy', 0] : [pick(FUN.same), 'loaf', 0];
}
function markDone(i){
  const A = S.active, id = A.queue[A.idx], st = effStep(A.day, id), it = A.items[id], s = it.sets[i];
  if (s.done){ s.done = false; save(); render(); return; }
  const need = st.type === 'weight' && s.w == null ? 'w' : s.r == null ? 'r' : null;
  if (need){ const el = app.querySelector(`.set input[data-i="${i}"][data-f="${need}"]`); if (el){ const box = el.closest('.step'); box.classList.remove('err'); void box.offsetWidth; box.classList.add('err'); el.focus(); } return; }
  s.done = true; s.at = Date.now();
  // наступні невиконані підходи беруть цю вагу й повтори (крім тих, що правили вручну)
  for (let j = i + 1; j < it.sets.length; j++){ const t = it.sets[j]; if (!t.done && !t.t){ t.w = s.w; t.r = s.r; } }
  // рекорд
  if (st.type === 'weight' && st.unit === 'reps'){
    const b = entriesFor(st.en).length >= 2 ? bestFor(st.en) : null;
    if (b && (s.w > b.w || (s.w === b.w && s.r > b.r)) && !A.prs.some(p => p.en === st.en && (p.w > s.w || (p.w === s.w && p.r >= s.r)))){
      A.prs = A.prs.filter(p => p.en !== st.en); A.prs.push({en: st.en, w: s.w, r: s.r});
      const nxt = st.max && s.r >= st.max ? ` · далі ${fmt(wMove(st.en, s.w, 1, st.step))} кг` : '';
      if (funAllowed(9, true)){ funShown(true); say(pick(FUN.pr), 'pr', `${esc(nm(st.en))} · ${fmt(s.w)} кг × ${fmt(s.r)}${nxt}`, 'proud'); }
    }
  }
  const allDone = it.sets.every(x => x.done);
  A.restTip = restTipFor(st);
  /* Lin4ik: верх діапазону — спершу перевірити темп, а вже потім додавати вагу */
  let quick = false;
  if (person === 'p3' && st.type === 'weight' && st.unit === 'reps' && st.max && s.r >= st.max && !A.prs.some(p => p.en === st.en)){
    A.qk = A.qk || {}; if (!A.qk[st.en]){ A.qk[st.en] = 1; quick = true; say(`${fmt(s.r)} — і легко? Перевір: униз було 2 с?`, 'fun', 'Якщо так — наступного разу додавай вагу. Якщо ні — спершу повільніше.', 'inspector'); }
  }
  /* перевірка пар ваг і нова вага (Oksik) — після першого підходу вправи */
  if (i === 0 && st.type === 'weight' && !quick && !A.prs.some(p => p.en === st.en)){
    const pc = !A.pc ? pairCheck(st.en, s.w) : null;
    if (pc){ A.pc = 1; quick = true; say('Перевір вагу', 'fun', pc, 'inspector'); }
    else if (person === 'p2'){
      const e = entriesFor(st.en), l = e[e.length - 1], was = l ? Math.max(0, ...l.it.sets.filter(x => x.done).map(x => x.w || 0)) : 0;
      A.nw = A.nw || {};
      if (was && s.w > was && !A.nw[st.en]){ A.nw[st.en] = 1; quick = true;
        if (LIGHT.has(st.en)) say('Тут вага — не мета', 'fun', 'Смикаєш — зменш. Повільно й чисто дає більше.', 'inspector');
        else say('Нова вага — той самий темп', 'fun', 'Вниз так само 2–3 с. Не виходить повільно — повернись до старої.', 'inspector'); }
    }
  }
  /* пʼятниця, 13-те: 13 повторів */
  if (isF13() && s.r === 13 && st.unit === 'reps' && !quick && !A.f13){ A.f13 = 1; quick = true; say(pick(person === 'p3' ? F13.r13p3 : F13.r13), 'fun', '', 'smug'); }
  /* важка вправа: 12+ повторів — вага вже не важка */
  if (st.heavy && st.type === 'weight' && s.r >= 12 && !quick){
    A.hv = A.hv || {}; if (!A.hv[st.en]){ A.hv[st.en] = 1; quick = true; say(`${fmt(s.r)} повторів — це вже не важко`, 'fun', 'Наступного разу додай вагу, щоб знову було 5–8. Кістки скажуть дякую.', 'proud'); }
  }
  const restOn = S.settings.restOn !== false;
  if (!allDone){ A.restEnd = restOn ? Date.now() + restFor(st) * 1000 : null; A.restBeeped = false; }
  else if (st.kind === 'warm'){ A.restEnd = null; }
  else { A.restEnd = restOn ? Date.now() + restFor(st) * 1000 : null; A.restBeeped = false; A.tb = A.tb || {n: 0, pr: 0, at: -9, first: false, ex: 0}; A.tb.ex++;
    if (!quick && !A.prs.some(p => p.en === st.en)){ const [ph, tt, pr] = funPhrase(st, it); if (funAllowed(pr, false)){ funShown(false); say(ph, 'fun', '', tt); } } }
  save(); render();
}

/* черга й «Зайнято?» */
function queueSheet(){
  const A = S.active;
  const li = (id, i) => { const st = effStep(A.day, id), x = A.items[id]; const d = x ? x.sets.filter(s => s.done).length : 0;
    const mark = x && x.sets.length && d === x.sets.length ? ic('dot', 'okc') : d ? ic('half') : ic('ring');
    return `<li><button data-act="jump" data-i="${i}" ${i === A.idx ? 'aria-current="step"' : ''}><span class="st">${mark}</span><span class="qn">${esc(nm(st.en))}<small>${esc(st.dose)}${st.isAlt ? ' · заміна' : ''}</small></span></button></li>`; };
  const main = [], extra = [];
  A.queue.forEach((id, i) => (effStep(A.day, id).kind === 'extra' ? extra : main).push(li(id, i)));
  openSheet(`<h2>${dName(A.day)}</h2><ul class="qlist">${main.join('')}</ul>
    ${extra.length ? `<div class="qsec">Якщо є час</div><ul class="qlist">${extra.join('')}</ul>` : ''}
    <div class="opts"><button data-act="finish">${ic('check')} Завершити тренування<small>Збережеться те, що зроблено</small></button>
    <button data-act="cancelw">${ic('x')} Скасувати тренування<small>Нічого не збережеться</small></button></div>`);
}
function busySheet(){
  const A = S.active, id = A.queue[A.idx], base = stepById(A.day, id), it = A.items[id];
  const opts = [];
  if (base.alt && !it.useAlt) opts.push(`<button data-act="usealt">${ic('swap')} Замінити: ${esc(nm(base.alt.en))}<small>${esc(base.alt.ua)} · ${esc(base.alt.dose)}</small></button>`);
  if (it.useAlt) opts.push(`<button data-act="usebase">${ic('left')} Повернути: ${esc(nm(base.en))}<small>${esc(base.ua)}</small></button>`);
  const lastMain = A.queue.map((q, i) => [q, i]).filter(([q]) => effStep(A.day, q).kind !== 'extra').pop();
  if (lastMain && lastMain[1] > A.idx) opts.push(`<button data-act="toend">${ic('right')} Зробити наступну, а цю — одразу після неї<small>Ще зайнято — натисни знову, посунеться ще на одну</small></button>`);
  if (!opts.length) opts.push(`<button data-act="closesheet">Зачекати<small>Інших варіантів для цієї вправи немає</small></button>`);
  openSheet(`${tom('box','tomsheet')}<h2>Тренажер зайнятий</h2><p>${esc(nm(base.en))}. Томек теж займає коробки — тож ось варіанти.</p><div class="opts">${opts.join('')}</div>`);
}

/* ---------- завершення ---------- */
const PHRASES_EVENING = ['Заслужила! Тепер можна взяти шейк в автоматі 🥤','Шейк з автомата чекає на тебе 🥤','Тренування зараховано. Шейк — теж 🥤','Автомат із шейками вже знає твоє імʼя 🥤','Сильна. Шейк — заслужений 🥤'];
const PHRASES_DAY = ['Готово! Так тримати 💪','Ще одна цеглинка в сильне тіло 🧱','Зараховано ✅','Ти це зробила 🔥'];
let lastFinished = null;
function finishWorkout(){
  const A = S.active; if (!A) return;
  const items = A.queue.map(id => { const st = effStep(A.day, id), x = A.items[id]; return x ? {en: st.en, kind: st.kind, type: st.type, unit: st.unit, side: !!st.side, alt: !!st.isAlt, feel: x.feel || null, ...(x.lvl ? {lvl: x.lvl} : {}), sets: x.sets.filter(s => s.done).map(s => ({w: s.w ?? null, r: s.r ?? null, done: true, ...(s.at ? {at: s.at} : {})}))} : null; }).filter(x => x && x.sets.length);
  let ups = 0, firsts = 0;
  items.forEach(it => { if (it.kind === 'warm') return; const l = lastFor(it.en); if (!l){ firsts++; return; } if (it.type !== 'weight') return; if (l.it.sets[0] && it.sets[0] && it.sets[0].w > l.it.sets[0].w) ups++; });
  const rec = { id: 'w' + A.start, day: A.day, start: A.start, end: Date.now(), items, prs: A.prs, ups, tonnage: tonnageOf(items), sets: items.filter(it => it.kind !== 'warm').reduce((a, it) => a + it.sets.length, 0), mood: null, note: '', deload: !!inDeload(), wow: !!A.wow };
  if (!S.blockStart){ S.blockStart = A.start; if (person === 'p3') S.blockLen = Math.max(1, Math.floor((P3_END - weekStart(A.start)) / 6048e5)); }
  S.workouts.push(rec); S.active = null;
  const fresh = checkAch();
  save(); closeSheet(); releaseWake();
  const h = new Date().getHours();
  lastFinished = { id: rec.id, fresh, ups, firsts, phrase: isF13() ? (F13.fin[person] || F13.fin.p1) : (h >= 16 ? PHRASES_EVENING : PHRASES_DAY)[Math.floor(Math.random() * (h >= 16 ? PHRASES_EVENING : PHRASES_DAY).length)], evening: h >= 16 };
  go('finish'); confetti();
}
const SHAKE_SVG = `<svg class="shake" viewBox="0 0 120 120" aria-hidden="true"><path d="M70 6 L62 34" stroke="#ff7a59" stroke-width="5" stroke-linecap="round"/><path d="M30 34 H90 L82 108 Q81 114 75 114 H45 Q39 114 38 108 Z" fill="#f2f4f7"/><path d="M33 56 H87 L84 84 H36 Z" fill="#ffb59f"/><rect x="26" y="28" width="68" height="10" rx="5" fill="#ff7a59"/><circle cx="50" cy="70" r="3" fill="#fff"/><circle cx="66" cy="76" r="2" fill="#fff"/><path d="M48 96 q12 8 24 0" stroke="#2a2f38" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="88" r="2.5" fill="#2a2f38"/><circle cx="70" cy="88" r="2.5" fill="#2a2f38"/></svg>`;
function finishScreen(){
  const f = lastFinished; const w = f && S.workouts.find(x => x.id === f.id);
  if (!w) return todayScreen();
  const dur = Math.round((w.end - w.start) / 60000);
  return `<div class="top fintop"><span class="grow"></span>${gear()}</div><div class="fin-hero">${tom(f.evening ? 'shake' : 'proud','tomhero')}<h1>Готово!</h1><p>${esc(f.phrase.replace(EMO, ''))}</p></div>
    <div class="stats">
      <div class="stat"><b>${dur} хв</b><span>тривалість</span></div>
      <div class="stat"><b>${w.sets}</b><span>підходів</span></div>
      <div class="stat"><b>${w.items.filter(it => it.kind !== 'warm').length}</b><span>вправ</span></div>
      <div class="stat"><b>${w.prs.length}</b><span>${w.prs.length === 1 ? 'рекорд' : 'рекордів'}</span></div>
    </div>
    <p class="muted small" style="text-align:center;margin:-6px 0 12px">Піднято загалом: ${fmtInt(w.tonnage)} кг — це ${tomeks(w.tonnage)}${f.evening ? ` · шейк №${shakes()}` : ''}</p>
    ${f.ups || f.firsts ? `<div class="today">${f.ups ? `<span>${ic('chart')} Додала вагу: <b>${f.ups}</b> ${f.ups === 1 ? 'вправа' : f.ups < 5 ? 'вправи' : 'вправ'}</span>` : ''}${f.firsts ? `<span>${ic('pencil')} Нові точки відліку: <b>${f.firsts}</b></span>` : ''}</div>` : ''}
    ${w.prs.map(p => `<div class="newach"><span>${ic('trophy')}</span><div><b>${esc(nm(p.en))}</b><br><small class="muted">${fmt(p.w)} кг × ${fmt(p.r)}</small></div></div>`).join('')}
    ${f.fresh.map(id => { const a = achById(id); return `<div class="newach"><span class="bd">${badge(a[0], 'pop')}</span><div><b>${a[5] ? 'Секретна ачівка!' : 'Нова ачівка!'}</b><br>${esc(a[2])}</div></div>`; }).join('')}
    <div class="card"><h3>Як пройшло?</h3>
      <div class="moods">${MOODS.map(([m, i, l]) => `<button data-mood="${m}" aria-pressed="${w.mood === m}" aria-label="${l}">${ic(i)}<small>${l}</small></button>`).join('')}</div>
      <textarea id="wnote" placeholder="Нотатка: як почувалась, що відзначити…">${esc(w.note)}</textarea>
    </div>
    <button class="big" data-act="savefin">Зберегти</button>`;
}

/* ---------- конфеті ---------- */
function confetti(){
  const c = document.getElementById('confetti'); const ctx = c.getContext('2d');
  const dpr = window.devicePixelRatio || 1; c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const cols = ['#ff7a59','#ffcf5a','#3ecf8e','#7aa7ff','#f2f4f7','#ff5fa2'];
  const ps = Array.from({length: 160}, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .35, vx: (Math.random() - .5) * 12, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, c: cols[Math.floor(Math.random() * cols.length)], a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
  let t = 0;
  (function f(){ t++; ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
    if (t < 170) requestAnimationFrame(f); else ctx.clearRect(0, 0, innerWidth, innerHeight); })();
}

/* ---------- план дня (без тренування) ---------- */
function dayPlanSheet(day){
  const st = plan(day);
  const sec = (k, t) => { const l = st.filter(s => s.kind === k); return l.length ? `<div class="qsec">${t}</div><ul class="qlist">${l.map(s => `<li><button data-act="planex" data-day="${day}" data-id="${s.id}"><span class="qn">${esc(nm(s.en))}<small>${esc(s.dose)}</small></span><span class="st">›</span></button></li>`).join('')}</ul>` : ''; };
  openSheet(`<h2>${dName(day)}</h2>${sec('warm','Розминка')}${sec('main','Силова')}${sec('core','Кор')}${sec('extra','Якщо є час')}`);
}
function techSheet(en){
  const L = lib(en);
  openSheet(`<h2>${esc(nm(en))}</h2><p><span class="muted" lang="en">${esc(enm(en))}</span></p>
    ${L.video ? `<p><a class="btn" style="text-decoration:none" href="${esc(L.video)}" target="_blank" rel="noopener">${ic('video')} Відео</a></p>` : ''}
    ${techHtml(en) || '<p>Техніки для цієї вправи немає.</p>'}`);
}
function exSheet(day, id){
  const s = stepById(day, id), L = lib(s.en);
  openSheet(`<h2>${esc(nm(s.en))}</h2><p><span class="muted" lang="en">${esc(enm(s.en))}</span>${L.mach ? `<br><i>${esc(L.mach)}</i>` : ''}<br>План: <b>${esc(s.dose)}</b>${s.note ? `<br>${esc(s.note)}` : ''}</p>
    ${L.video ? `<p><a class="btn" style="text-decoration:none" href="${esc(L.video)}" target="_blank" rel="noopener">${ic('video')} Відео</a></p>` : ''}
    ${techHtml(s.en) || '<p>Техніки для цієї вправи немає.</p>'}
    <div class="opts" style="margin-top:14px"><button data-act="dayplan" data-dayv="${day}">← До плану дня</button></div>`);
}

/* ---------- історія ---------- */
const MOODS = [['😫','tired','Важко'],['😐','meh','Так собі'],['🙂','smile','Добре'],['💪','flex','Сила']];
const moodOf = w => { const m = MOODS.find(x => x[0] === w.mood); return m ? ic(m[1]) : ''; };
function historyScreen(){
  const ws = [...S.workouts].reverse();
  return `<div class="top"><h1>Історія</h1>${gear()}</div>
    ${ws.length ? `<div class="hlist">${ws.map(w => `<button class="hitem" data-hist="${w.id}"><b>${dShort(w.start)} · ${dName(w.day)}</b> ${moodOf(w)}<small>${Math.round((w.end - w.start) / 60000)} хв · ${w.sets} підходів · ${fmtInt(w.tonnage)} кг${w.prs.length ? ` · ${ic('trophy')} ${w.prs.length}` : ''}</small></button>`).join('')}</div>`
      : `<div class="empty">${tom('sleep','tomempty')}Тут зʼявляться тренування після першого завершеного. Поки Томек спить.</div>`}
    ${tabbar()}`;
}
function histSheet(id){
  const w = S.workouts.find(x => x.id === id); if (!w) return;
  openSheet(`<h2>${dShort(w.start)} · ${dName(w.day)} ${moodOf(w)}</h2>
    <p>${new Date(w.start).toTimeString().slice(0, 5)}–${new Date(w.end).toTimeString().slice(0, 5)} · ${w.sets} підходів · ${fmtInt(w.tonnage)} кг</p>
    ${w.note ? `<p>${ic('pencil')} ${esc(w.note)}</p>` : ''}
    <div>${w.items.map(it => `<div class="hex"><b>${esc(nm(it.en))}</b>${it.alt ? ' <small class="muted">(заміна)</small>' : ''}<div class="s">${it.sets.map(s => it.type === 'weight' ? `${fmt(s.w)} кг × ${fmt(s.r)}` : s.r != null ? `${fmt(s.r)}${it.unit === 'sec' ? ' с' : it.unit === 'm' ? ' м' : ''}` : '✓').join(' · ')}</div></div>`).join('')}</div>
    <div class="opts" style="margin-top:14px"><button data-act="editw" data-id="${w.id}">Редагувати підходи<small>Виправити вагу чи повтори</small></button><button data-act="delw" data-id="${w.id}">Видалити це тренування<small>Можна буде повернути одразу після видалення</small></button><button data-act="closesheet">Закрити</button></div>`);
}

function editWorkoutSheet(id){
  const w = S.workouts.find(x => x.id === id); if (!w) return;
  openSheet(`<h2>Редагувати · ${dShort(w.start)}</h2><p>Зміни цифри й натисни «Зберегти».</p>
    ${w.items.filter(it => it.type !== 'warm').map((it, ii) => { const wi = w.items.indexOf(it); return `<div class="hex"><b>${esc(nm(it.en))}</b>
      ${it.sets.map((x, si) => `<div class="erow"><span class="muted">${si + 1}</span>${it.type === 'weight' ? `<label><input inputmode="decimal" data-ew="${wi}:${si}:w" value="${x.w == null ? '' : fmt(x.w)}"> кг</label>` : ''}<label><input inputmode="decimal" data-ew="${wi}:${si}:r" value="${x.r == null ? '' : fmt(x.r)}"> ${it.unit === 'sec' ? 'с' : it.unit === 'm' ? 'м' : 'повт.'}</label></div>`).join('')}</div>`; }).join('')}
    <button class="big" style="margin-top:14px" data-act="saveew" data-id="${w.id}">Зберегти</button>`);
}

/* ---------- прогрес ---------- */
function calMonth(y, m, days){
  const first = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate(), off = (first.getDay() + 6) % 7, today = iso(new Date());
  let h = ['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].map(d => `<span class="wd">${d}</span>`).join('') + '<span class="e"></span>'.repeat(off);
  for (let d = 1; d <= n; d++){ const k = iso(new Date(y, m, d)); h += `<span class="${days.has(k) ? 'h' : ''} ${k === today ? 't' : ''}">${d}</span>`; }
  return `<h3 style="margin-top:12px">${MONTHS_FULL[m]} ${y}</h3><div class="cal">${h}</div>`;
}
function lineChart(pts, unit){
  if (pts.length < 2) return `<p class="muted small" style="margin-top:8px">${pts.length ? `${fmt(pts[0].y)} ${unit} — для графіка потрібно хоча б 2 записи.` : 'Ще немає даних.'}</p>`;
  const W = 320, H = 150, L = 34, R = 10, T = 12, B = 22;
  const ys = pts.map(p => p.y); let lo = Math.min(...ys), hi = Math.max(...ys); if (lo === hi){ lo -= 1; hi += 1; }
  const xs = pts.map(p => p.x), x0 = Math.min(...xs), x1 = Math.max(...xs) || x0 + 1;
  const X = x => L + (x - x0) / (x1 - x0 || 1) * (W - L - R), Y = y => T + (hi - y) / (hi - lo) * (H - T - B);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  const dl = ts => { const t = new Date(ts); return `${t.getDate()} ${MONTHS[t.getMonth()]}`; };
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Графік">
    <line class="gl" x1="${L}" x2="${W - R}" y1="${Y(hi)}" y2="${Y(hi)}"/><line class="gl" x1="${L}" x2="${W - R}" y1="${Y(lo)}" y2="${Y(lo)}"/>
    <text x="${L - 4}" y="${Y(hi) + 4}" text-anchor="end">${fmt(hi)}</text><text x="${L - 4}" y="${Y(lo) + 4}" text-anchor="end">${fmt(lo)}</text>
    <path class="ln" d="${d}"/>${pts.map(p => `<circle class="pt" cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="3.5"/>`).join('')}
    <text x="${L}" y="${H - 4}">${dl(x0)}</text><text x="${W - R}" y="${H - 4}" text-anchor="end">${dl(x1)}</text></svg><p class="muted small">${unit}</p></div>`;
}
function progressScreen(){
  const days = new Set(S.workouts.map(w => iso(new Date(w.start))));
  const now = new Date(), pm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const exs = [...new Set(S.workouts.flatMap(w => w.items.filter(it => it.type === 'weight' && it.unit === 'reps').map(it => it.en)))];
  if (!chartEx || !exs.includes(chartEx)) chartEx = exs[0] || null;
  const pts = chartEx ? entriesFor(chartEx).map(({w, it}) => ({x: w.start, y: Math.max(...it.sets.filter(s => s.done && s.w != null).map(s => s.w))})).filter(p => isFinite(p.y)) : [];
  const bw = blockWeek(), tot = S.workouts.reduce((a, w) => a + (w.tonnage || 0), 0);
  const unlocked = achList().filter(a => S.ach[a[0]]).length;
  return `<div class="top"><h1>Прогрес</h1>${gear()}</div>
    <div class="kpis"><div class="stat"><b>${S.workouts.length}</b><span>тренувань</span></div><div class="stat"><b>${ic('flame')} ${streakWeeks()}</b><span>тижнів поспіль</span></div><div class="stat"><b>${ic('bottle')} ${shakes()}</b><span>шейків заслужено</span></div></div>
    <div class="card" style="margin-top:12px"><h3>Мʼязи цього тижня</h3>${weekMap()}</div>
    <div class="card"><h3>Блок: ${bw <= blockLen() ? `тиждень ${bw} з ${blockLen()}` : 'завершено'}</h3><div class="bar"><i style="width:${Math.min(100, Math.round(Math.min(bw, blockLen()) / blockLen() * 100))}%"></i></div>
      ${calMonth(now.getFullYear(), now.getMonth(), days)}${calMonth(pm.getFullYear(), pm.getMonth(), days)}</div>
    <div class="card"><h3>Ачівки · ${unlocked} з ${achList().length}</h3><div class="achs">${achList().map(([id, e, t,,, sec]) => { const [n1, n2] = t.split(' · '); const got = S.ach[id];
      return `<div class="ach ${got ? '' : 'lock'}"><span class="bd">${got ? badge(id) : sec ? badge('_secret') : badge(id, 'off')}</span>${got || !sec ? `${esc(n1)}${n2 ? `<small>${esc(n2)}</small>` : ''}` : '???<small>секретна</small>'}</div>`; }).join('')}</div></div>
    <div class="card"><h3>Вага по вправі</h3>${exs.length ? `<select data-act="chartex" aria-label="Вправа">${exs.map(e => `<option value="${esc(e)}" ${e === chartEx ? 'selected' : ''}>${esc(nm(e))}</option>`).join('')}</select>${lineChart(pts, 'найбільша вага за тренування, кг')}` : '<p class="muted small">Графік зʼявиться після першого тренування.</p>'}</div>
    ${tabbar()}`;
}

function weekMap(){
  const ws = weekStart(Date.now()), m = {};
  S.workouts.filter(w => weekStart(w.start) === ws).forEach(w => w.items.forEach(it => { if (it.kind === 'warm') return; const L = lib(it.en).muscles; if (!L) return; const n = it.sets.length; L.p.forEach(k => m[k] = (m[k] || 0) + n); L.s.forEach(k => m[k] = (m[k] || 0) + n * .5); }));
  const lv = v => !v ? 0 : v < 3 ? 1 : v < 6 ? 2 : v < 10 ? 3 : 4;
  const any = Object.keys(m).length;
  return `<div class="tfig" style="max-width:260px">${bodySvg(k => 'h' + lv(m[k]), k => `${P.muscles[k] || k}: ${fmt(Math.round((m[k] || 0) * 2) / 2)}`, "Мʼязи цього тижня")}</div>
    <div class="legend"><span><i class="h1"></i>до 3</span><span><i class="h2"></i>3–6</span><span><i class="h3"></i>6–10</span><span><i class="h4"></i>10+</span><span>підходів</span></div>
    ${any ? '' : '<p class="muted small" style="text-align:center">Карта «розгорається» з кожним тренуванням тижня.</p>'}`;
}

/* ---------- дім ---------- */
const HOME = {
  p1: [{id:'neck', icon:'head', title:'Шия', short:'Кивок 10 × 10 с · тиск у долоню', desc:'«Кивок» лежачи 10 × 10 с і тиск головою в долоню без руху', per:7, freq:'щодня'},
       {id:'calf', icon:'stairs', title:'Ікри', short:'3 × 15–20 на сходинці, внизу пауза 1 с', desc:'Підйоми на носки на сходинці, тримаючись за стіну, 3 × 15–20, внизу пауза 1 с', per:3, freq:'2–3 рази на тиждень'}],
  p2: [{id:'calf', icon:'stairs', title:'Ікри', short:'3 × 15–20 на сходинці, внизу пауза 1 с', desc:'Підйоми на носки на сходинці, тримаючись за стіну, 3 × 15–20, внизу пауза 1 с', per:3, freq:'2–3 рази на тиждень'},
       {id:'balance', icon:'oneleg', title:'Баланс', short:'2 × 30 с на ногу, поки чистиш зуби', desc:'Поки чистиш зуби, стій на одній нозі: по 30 с на кожну, двічі. Коліно мʼяке, погляд прямо, раковина поруч. Хитаєшся — так і має бути, саме це й тренує гомілкостоп.', per:5, freq:'5 днів на тиждень'}],
  p3: [{id:'deadbug', icon:'bug', title:'Мертвий жук', tech:['Dead bug'], short:'3 × 8 на бік, відпочинок 30 с', desc:'3 × 8 на кожну сторону. Поперек притиснутий до підлоги, видих — коли опускаєш руку й ногу. Відпочинок 30 с.', per:3, freq:'3 рази на тиждень'},
       {id:'birddog', icon:'plank', title:'Птах-пес', tech:['Bird dog'], short:'3 × 6 на бік, затримка 2 с', desc:'3 × 6 на кожну сторону, затримка 2 с. Корпус нерухомий, таз не повертається. Відпочинок 30 с.', per:3, freq:'3 рази на тиждень'}]
};
const homeDone = (d, id) => (S.home[d] || []).includes(id);
function homeCount(id){ return Object.values(S.home).filter(a => a.includes(id)).length; }
const coreDays = () => Object.values(S.home).filter(a => a.some(x => x === 'core' || x === 'deadbug' || x === 'birddog')).length;
function homeStreak(id){ let d = new Date(), n = 0; if (!homeDone(iso(d), id)) d.setDate(d.getDate() - 1); while (homeDone(iso(d), id)){ n++; d.setDate(d.getDate() - 1); } return n; }
function homeScreen(){
  const today = iso(new Date()), ws = weekStart(Date.now());
  const days = Array.from({length: 7}, (_, i) => { const d = new Date(ws + i * 864e5); return {k: iso(d), l: ['Пн','Вт','Ср','Чт','Пт','Сб','Нд'][i], t: iso(d) === today}; });
  return `<div class="top"><h1>Вдома</h1>${gear()}</div>
    <p class="muted" style="margin:-6px 0 14px">Короткі вправи поза залом. Познач, коли зробила.</p>
    ${HOME[person].map(h => { const done = homeDone(today, h.id); const wk = days.filter(d => homeDone(d.k, h.id)).length;
      return `<div class="card"><div class="row"><span class="hicon">${ic(h.icon)}</span><div class="grow"><h2>${h.title}</h2><p class="muted small">${h.freq} · цього тижня ${wk} з ${h.per}</p></div></div>
        <p style="margin:10px 0 12px">${esc(h.short || h.desc)}</p>
        <div class="row wrap" style="gap:8px; margin:-2px 0 12px">${h.tech ? h.tech.map(en => `<button class="btn" data-tech="${esc(en)}">${ic('book')} Як робити</button>`).join('') : `<button class="btn" data-act="homehow" data-id="${h.id}">${ic('book')} Як робити</button>`}</div>
        <button class="warmcheck ${done ? 'done' : ''}" data-home="${h.id}"><i>${done ? '✓' : ''}</i>${done ? 'Сьогодні зроблено' : 'Зробила сьогодні'}</button>
        <div class="hweek">${days.map(d => `<span class="${homeDone(d.k, h.id) ? 'h' : ''} ${d.t ? 't' : ''}">${d.l}</span>`).join('')}</div>
        ${h.per === 7 ? `<p class="muted small" style="margin-top:8px">Днів поспіль: ${homeStreak(h.id)}</p>` : ''}</div>`; }).join('')}
    ${typeof advArchive === 'function' ? advArchive() : ''}
    ${tabbar()}`;
}

/* ---------- підсумок блоку й сертифікат ---------- */
function blockStats(){
  const ws = S.workouts.filter(w => w.start >= S.blockStart);
  const prog = [];
  new Set(ws.flatMap(w => w.items.filter(it => it.type === 'weight' && it.unit === 'reps' && it.kind !== 'warm').map(it => it.en))).forEach(en => {
    const e = ws.map(w => w.items.find(it => it.en === en)).filter(Boolean).map(it => Math.max(...it.sets.map(x => x.w || 0)));
    if (e.length >= 2 && e[0] > 0 && e[e.length - 1] > e[0]) prog.push({en, from: e[0], to: e[e.length - 1], pct: (e[e.length - 1] / e[0] - 1) * 100});
  });
  prog.sort((a, b) => b.pct - a.pct);
  return { n: ws.length, sets: ws.reduce((a, w) => a + w.sets, 0), prs: ws.reduce((a, w) => a + (w.prs || []).length, 0), shakes: ws.filter(isEvening).length, prog: prog.slice(0, 3), from: S.blockStart, to: Date.now() };
}
function blockEndSheet(){
  const b = blockStats();
  openSheet(`${tom('inspector','tomsheet')}<h2>Блок завершено!</h2><p>${dShort(b.from)} — ${dShort(b.to)} · ${b.n} тренувань · ${b.sets} підходів · ${b.prs} рекордів · шейків: ${b.shakes}</p>
    ${b.prog.length ? `<div class="qsec">Найбільший прогрес</div>${b.prog.map(x => `<div class="mrow"><span>${esc(nm(x.en))}</span><span>${fmt(x.from)} → <b>${fmt(x.to)}</b> кг <span class="dn">+${Math.round(x.pct)}%</span></span></div>`).join('')}` : ''}
    <div class="opts" style="margin-top:14px">
      <button data-act="cert">${ic('image')} Сертифікат<small>Картинка з підсумком — зберегти у «Фото» або поділитися</small></button>
      ${blockLen() < 12 ? `<button data-act="extend">${ic('plus')} Продовжити блок ще на 2 тижні<small>Якщо ваги ще ростуть — нічого не міняємо</small></button>` : ''}
      <button data-act="newblock">${ic('repeat')} Почати новий блок<small>Тижні рахуються з сьогодні</small></button>
    </div>`);
}
async function certificate(){
  const b = blockStats(), cs = getComputedStyle(document.documentElement);
  const acc = cs.getPropertyValue('--accent').trim() || '#ff7a59', bg = cs.getPropertyValue('--bg').trim() || '#0f1115', ink = cs.getPropertyValue('--ink').trim() || '#fff', mut = cs.getPropertyValue('--muted').trim() || '#999';
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 1080, 1350);
  const g = x.createLinearGradient(0, 0, 1080, 0); g.addColorStop(0, acc); g.addColorStop(1, '#ffcf5a'); x.fillStyle = g; x.fillRect(0, 0, 1080, 18); x.fillRect(0, 1332, 1080, 18);
  x.textAlign = 'center'; const F = (w, s) => `${w} ${s}px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif`;
  try { const li = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = tomUrl('logo'); }); const lw = 250, lh = lw * li.naturalHeight / li.naturalWidth; x.drawImage(li, 540 - lw / 2, 255 - lh, lw, lh); } catch(e){}
  x.fillStyle = acc; x.font = F(800, 46); x.fillText('СЕРТИФІКАТ', 540, 300);
  x.fillStyle = ink; x.font = F(800, 92); x.fillText(who(), 540, 420);
  x.fillStyle = mut; x.font = F(500, 40); x.fillText(`завершила ${blockLen()}-тижневий блок`, 540, 490); x.fillText(`${dShort(b.from)} — ${dShort(b.to)}`, 540, 545);
  const st = [[b.n, 'тренувань'], [b.sets, 'підходів'], [b.prs, 'рекордів'], [b.shakes, 'шейків']];
  st.forEach(([v, l], i) => { const cx = 150 + i * 260; x.fillStyle = ink; x.font = F(800, 72); x.fillText(String(v), cx, 690); x.fillStyle = mut; x.font = F(500, 30); x.fillText(l, cx, 735); });
  if (b.prog.length){ x.fillStyle = acc; x.font = F(800, 36); x.fillText('НАЙБІЛЬШИЙ ПРОГРЕС', 540, 850);
    b.prog.forEach((p, i) => { x.fillStyle = ink; x.font = F(600, 40); x.fillText(`${nm(p.en)}: ${fmt(p.from)} → ${fmt(p.to)} кг (+${Math.round(p.pct)}%)`, 540, 920 + i * 62); }); }
  x.fillStyle = mut; x.font = F(600, 34); x.fillText('Зал на двох · тренер Томек', 540, 1270);
  const blob = await new Promise(r => c.toBlob(r, 'image/png')); const name = `sertyfikat-${who()}-${iso(new Date())}.png`;
  try { const file = new File([blob], name, {type: 'image/png'});
    if (navigator.canShare && navigator.canShare({files: [file]})) await navigator.share({files: [file], title: 'Сертифікат'});
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  } catch(e){}
}

/* ---------- розумні фрази на заміри ---------- */
/* ціль кожної людини: gain — набір м'язів ніг; keep — тримати вагу, верх тіла; loss — мінус жир */
const GOALS = {p1: 'keep', p2: 'gain', p3: 'loss'};
/* власні тексти людини (азартний тон для Lin4ik); якщо немає — загальні */
const PHR = {p3: {
  first: ['Старт зафіксовано. Відтепер кожен мінус — твій рекорд.'],
  ideal: ['Подвійний удар: і талія, і вага вниз. Раунд за тобою!','Обидва показники в мінус. Томек вносить тебе в турнірну таблицю.'],
  recomp: ['Вага стоїть, талія тане. Це рівень «профі».','Талія мінус, вага та сама — жир програє, мʼязи виграють.'],
  waist: ['Рахунок: ти 1 — талія 0.','Талія здає позиції. Тисни далі!'],
  weight: ['Цифра поповзла вниз. Азарт увімкнено?','Мінус на вагах. Ще трохи — і рекорд місяця.'],
  updown: ['Вага вгору, талія вниз — це мʼязи або вода. Рахунок не зіпсовано.'],
  vv: ['Літерка «В» виграла цей раунд. Реванш наступного тижня?','Два тижні вага вгору. «В» веде в рахунку — відіграємось?'],
  up1: ['Один раунд нічого не вирішує — дивимось на наступний.'],
  stable: ['Нічия з вагами. Наступний раунд — твій?']
}};
const ph = (key, base, seed) => { const o = PHR[person] && PHR[person][key]; return o ? seedPick(o, seed) : base; };
const LEGS = ['Leg press 45°','V-squat','Hip thrust','Romanian deadlift','Seated leg curl','Leg extension','Hip adduction','Hip abduction'];
const UPPER = ['Chest press','Lat pulldown','T-bar row','Chest-supported row','Multi Fly lateral raise','Reverse pec deck','Pec deck fly','Cable lateral raise','Biceps curl machine','Triceps extension'];
const CM = .45, KG = .28;   // крок 0,5 см / 0,3 кг (з запасом на округлення)
const seedPick = (a, seed) => a[Math.abs([...String(seed)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)) % a.length];
const fmtD = (v, u) => `${v > 0 ? '+' : '−'}${fmt(Math.round(Math.abs(v) * 10) / 10)} ${u}`;
/* сила за період: середній приріст найбільшої ваги у вправах групи між двома датами */
function strengthTrend(group, from, to){
  const r = [];
  group.forEach(en => {
    const e = entriesFor(en).filter(x => !x.w.deload).map(x => ({t: x.w.start, w: Math.max(...x.it.sets.map(s => s.w || 0))})).filter(x => x.w > 0);
    const before = e.filter(x => x.t <= from), after = e.filter(x => x.t > from && x.t <= to + 864e5);
    if (before.length && after.length){ const b = before[before.length - 1].w, a = Math.max(...after.map(x => x.w)); if (b > 0) r.push(a / b - 1); }
  });
  return r.length ? r.reduce((a, x) => a + x, 0) / r.length : null;
}
/* підозріло велика зміна від попереднього заміру — скоріше помилка стрічки, коми чи ваг */
const SUS = {weight: [2.5, 'кг', 'Вага'], waist: [3, 'см', 'Талія'], hips: [3, 'см', 'Стегна'], chest: [3.5, 'см', 'Груди'], thigh: [2, 'см', 'Стегно'], biceps: [1.5, 'см', 'Біцепс']};
function mSuspicious(){
  const M = [...S.measurements].sort((a, b) => a.date.localeCompare(b.date)), n = M.length; if (n < 2) return [];
  const last = M[n - 1], out = [];
  Object.entries(SUS).forEach(([k, [lim, u, l]]) => {
    if (last[k] == null) return; let j = n - 2; while (j >= 0 && M[j][k] == null) j--; if (j < 0) return;
    const wk = Math.max(1, (new Date(last.date) - new Date(M[j].date)) / 6048e5), d = last[k] - M[j][k];
    if (Math.abs(d) >= lim * (1 + .3 * (Math.min(wk, 4) - 1))) out.push({k, l, u, d});
  });
  return out;
}
function mInsight(){
  const M = [...S.measurements].sort((a, b) => a.date.localeCompare(b.date)); const n = M.length; if (!n) return null;
  const sus = mSuspicious().map(x => x.k);
  if (sus.length){ const c = Object.assign({}, M[n - 1]); sus.forEach(k => { delete c[k]; }); M[n - 1] = c; }   // помилку не аналізуємо
  const last = M[n - 1], seed = last.date + person, goal = GOALS[person] || 'keep';
  if (n === 1) return {t: 'first', tom: 'first', h: 'Точка відліку є', p: ph('first', 'Наступного тижня Томек уже порівнюватиме.', M[0].date)};
  const avg = (arr, k) => { const v = arr.map(m => m[k]).filter(x => x != null); return v.length ? v.reduce((a, x) => a + x, 0) / v.length : null; };
  const prev = M.slice(Math.max(0, n - 3), n - 1);           // до двох попередніх
  const D = {}, T = {}, F = {};
  ['weight','chest','biceps','waist','hips','thigh'].forEach(k => {
    if (last[k] == null){ D[k] = T[k] = NaN; F[k] = 0; return; }   // немає заміру — нічого про нього не стверджуємо
    const p = avg(prev, k); D[k] = p != null ? last[k] - p : 0;
    const w = M.slice(Math.max(0, n - 4)), h = Math.floor(w.length / 2), a = avg(w.slice(0, h), k), b = avg(w.slice(h), k); T[k] = n >= 3 && a != null && b != null ? b - a : D[k];
    const f = M.find(m => m[k] != null); F[k] = f && last[k] != null && f !== last ? last[k] - f[k] : 0;
  });
  // небажана зміна підтверджена: два заміри поспіль у той самий бік або ≥ 1 см / 0,6 кг
  const p1 = M[n - 2], p2 = M[n - 3];
  const twice = (k, sign) => p1 && p2 && last[k] != null && p1[k] != null && p2[k] != null && sign * (last[k] - p1[k]) > 0 && sign * (p1[k] - p2[k]) > 0;
  const badW = (k, s, lim) => s * T[k] >= lim * 2 || (s * D[k] >= lim && twice(k, s));
  const t0 = new Date(M[Math.max(0, n - 4)].date).getTime(), t1 = new Date(last.date).getTime();
  const sLeg = strengthTrend(LEGS, t0, t1), sUp = strengthTrend(UPPER, t0, t1);
  const legUp = sLeg != null && sLeg >= .04, upUp = sUp != null && sUp >= .04;
  const legs = Math.max(T.thigh || 0, T.hips || 0), legK = (T.thigh || 0) >= (T.hips || 0) ? 'стегні' : 'стегнах';
  const upper = Math.max(T.chest || 0, T.biceps || 0);
  let r;
  if (goal === 'gain'){
    if (legs >= CM && T.waist <= -CM) r = {t: 'good', tom: 'proud', h: `Ноги ${fmtD(legs, 'см')}, талія ${fmtD(T.waist, 'см')}`, p: 'Ноги ростуть, талія меншає. Рекомпозиція мрії.'};
    else if (T.waist <= -CM && (T.weight <= -KG || D.weight <= -KG)) r = {t: 'ok', tom: 'shake', h: `Талія ${fmtD(T.waist, 'см')}`, p: 'Підсушуєшся — гарно. Але вага теж іде, тож не забувай їсти: мʼязам потрібне будівельне.'};
    else if (T.waist <= -CM && Math.abs(legs) < CM) r = {t: 'good', tom: 'smug', h: `Талія ${fmtD(T.waist, 'см')}`, p: 'Підсушуєшся при тій самій вазі. Стрункішає талія — виразніші ноги.'};
    else if (legs >= CM && isNaN(T.waist)) r = {t: 'good', tom: 'smug', h: `${fmtD(legs, 'см')} у ${legK}`, p: 'Ноги ростуть. Талію цього разу не враховано.'};
    else if (legs >= CM && T.waist <= .25) r = {t: 'good', tom: 'proud', h: seedPick([`${fmtD(legs, 'см')} у ${legK}, талія на місці`, `Ноги ростуть, талія тримається`], seed), p: legUp ? 'І сила в ногах росте. Томек підтверджує: це мʼязи.' : 'Саме так виглядає набір мʼязів.'};
    else if (legs >= CM && T.waist <= legs * .5) r = {t: 'good', tom: 'smug', h: `${fmtD(legs, 'см')} у ${legK}`, p: 'Талія трохи підросла, але повільніше за ноги. Нормальний набір.'};
    else if (legs > 0 && T.waist >= CM && T.waist >= legs) r = legUp ? {t: 'meh', tom: 'loaf', h: 'Росте все, разом із талією', p: 'Сила росте, тож частина — мʼязи. Але темп трохи завеликий.'}
      : {t: 'meh', tom: 'wig', h: 'Росте все, разом із талією', p: 'Схоже, з будівельним матеріалом перебір. Томек пропонує трохи менше літерки «В».'};
    else if (Math.abs(legs) < CM && legUp) r = {t: 'ok', tom: 'smug', h: 'Сила в ногах росте', p: 'Сантиметри наздоженуть: мʼязи спершу міцніють, потім ростуть.'};
    else if (legs <= -CM * 2 || badW('weight', -1, KG)) r = {t: 'meh', tom: 'shake', h: 'Мінус у вазі', p: 'Мʼязам потрібне будівельне. Томек радить перекус — і шейк.'};
    else if (D.weight >= KG && D.waist < CM) r = {t: 'good', tom: 'smug', h: `${fmtD(D.weight, 'кг')} без талії`, p: 'Набір у правильний бік.'};
  } else if (goal === 'loss'){
    if (T.weight <= -KG && T.waist <= -CM) r = {t: 'good', tom: 'proud', h: `${fmtD(T.waist, 'см')} у талії і ${fmtD(T.weight, 'кг')}`, p: ph('ideal', 'Ідеально. Томек шукає тобі пасок на дірочку менший.', seed)};
    else if (Math.abs(T.weight) < KG && T.waist <= -CM) r = {t: 'good', tom: 'proud', h: `Вага та сама, а талія ${fmtD(T.waist, 'см')}`, p: ph('recomp', 'Жир іде, мʼязи приходять. Найкраща новина.', seed)};
    else if (D.waist <= -CM) r = {t: 'good', tom: 'smug', h: `${fmtD(D.waist, 'см')} у талії`, p: ph('waist', seedPick(['Мінус сантиметр — це вже видно в дзеркалі.','Сантиметр за сантиметром. Томек аплодує.'], seed), seed)};
    else if (D.weight <= -KG) r = {t: 'good', tom: 'smug', h: `${fmtD(D.weight, 'кг')}`, p: ph('weight', seedPick(['Пів кіло — як пачка масла. Тільки краще: її більше немає.','Стрілка вагів рушила. Так тримати.'], seed), seed)};
    else if (D.weight >= KG && D.waist <= -CM) r = {t: 'ok', tom: 'loaf', h: 'Вага вгору, талія вниз', p: ph('updown', 'Це мʼязи або вода. Не страшно.', seed)};
    else if (badW('weight', 1, KG) && T.waist >= 0) r = {t: 'meh', tom: 'wig', h: 'Вага росте другий тиждень', p: ph('vv', 'Схоже, літерка «В» трохи розгулялась. Томек не судить — Томек спостерігає.', seed)};
    else if (D.weight >= KG) r = {t: 'ok', tom: 'loaf', h: `${fmtD(D.weight, 'кг')}`, p: ph('up1', 'Буває: вода, сіль, гормони. Дивимось на наступний тиждень.', seed)};
  } else {
    if (upper >= CM && T.waist <= .25) r = {t: 'good', tom: 'proud', h: `${fmtD(upper, 'см')} у ${(T.biceps || 0) >= (T.chest || 0) ? 'біцепсі' : 'грудях'}`, p: upUp ? 'Верх росте, талія на місці, сила теж. Класика рекомпозиції.' : 'Верх росте, талія на місці. Класика рекомпозиції.'};
    else if (upper >= CM && badW('waist', 1, CM)) r = {t: 'meh', tom: 'wig', h: 'Росте все, разом із талією', p: 'Трохи стежимо за літеркою «В».'};
    else if (T.waist <= -CM && Math.abs(T.weight) < KG * 2) r = {t: 'good', tom: 'smug', h: `${fmtD(T.waist, 'см')} у талії`, p: 'Підсушуєшся при тій самій вазі. Чудово.'};
    else if (D.biceps >= CM || D.chest >= CM) r = {t: 'good', tom: 'smug', h: `${fmtD(Math.max(D.biceps || 0, D.chest || 0), 'см')} у ${(D.biceps || 0) >= (D.chest || 0) ? 'біцепсі' : 'грудях'}`, p: 'Плечі й спина працюють не дарма.'};
    else if (badW('waist', 1, CM)) r = {t: 'meh', tom: 'wig', h: 'Талія підросла', p: 'Два заміри поспіль. Трохи стежимо за літеркою «В».'};
  }
  if (!r) r = {t: 'ok', tom: 'loaf', h: seedPick(['Стабільно','Тримаєш форму','Без різких рухів'], seed), p: ph('stable', 'Коливання до 0,5 — це вода й сніданок. Дивись на тенденцію за 3–4 тижні.', seed)};
  // накопичене від старту — у добрий бік для цієї цілі
  const good = goal === 'gain' ? [['thigh', 1, 'стегно'], ['hips', 1, 'стегна'], ['weight', 1, 'вага']] : goal === 'loss' ? [['waist', -1, 'талія'], ['weight', -1, 'вага'], ['hips', -1, 'стегна']] : [['biceps', 1, 'біцепс'], ['chest', 1, 'груди'], ['waist', -1, 'талія']];
  const best = good.map(([k, s, l]) => ({k, l, v: F[k], ok: s * F[k] >= (k === 'weight' ? .5 : 1)})).filter(x => x.ok);
  if (best.length) r.start = `Від першого заміру: ${best.map(x => `${x.l} ${fmtD(x.v, x.k === 'weight' ? 'кг' : 'см')}`).join(', ')}`;
  if (person === 'p3' && last.waist != null && n >= 2){ const f = F.waist, tgt = Math.min(-.5, Math.floor((f - 1e-6) / .5) * .5); r.next = `Наступна ціль: талія ${fmtD(tgt, 'см')} від старту — лишилось ${fmt(Math.round((f - tgt) * 10) / 10)} см`; }
  return r;
}
/* добрий напрямок заміру для цілі людини: 1 — ріст добре, −1 — зменшення добре, 0 — байдуже */
const mDir = k => ({gain: {weight: 1, thigh: 1, hips: 1, waist: -1}, keep: {chest: 1, biceps: 1, waist: -1}, loss: {weight: -1, waist: -1, hips: -1, thigh: -1, chest: -1}}[GOALS[person] || 'keep'][k] || 0);
function mInsightCard(){
  const r = mInsight(); if (!r) return '';
  const sus = mSuspicious(), M = [...S.measurements].sort((a, b) => a.date.localeCompare(b.date)), ld = M.length ? M[M.length - 1].date : '';
  const warn = sus.length ? `<div class="minsight meh">${tom('trio', 'tomins')}<div><b>Інспектори просять перевірити</b><p>${sus.map(x => `${x.l} ${fmtD(x.d, x.u)}`).join(', ')} — за такий час так не буває. Схоже на помилку стрічки, коми чи ваг. Поки цей замір не враховується.</p><button class="btn" style="margin-top:8px" data-act="editm" data-date="${ld}">${ic('pencil')} Змінити</button></div></div>` : '';
  return warn + `<div class="minsight ${r.t}">${tom(r.tom, 'tomins')}<div><b>${esc(r.h)}</b><p>${esc(r.p)}</p>${r.start ? `<small>${esc(r.start)}</small>` : ''}${r.next ? `<small class="next">${ic('flag')} ${esc(r.next)}</small>` : ''}</div></div>`;
}

/* ---------- заміри ---------- */
const MF = [['weight','Вага','кг'],['chest','Груди','см'],['biceps','Біцепс','см'],['waist','Талія','см'],['hips','Стегна (обхват)','см'],['thigh','Стегно','см']];
/* правдоподібні межі: усе поза ними — найпевніше, друкарська помилка */
const MRANGE = {weight: [30, 250], chest: [50, 200], biceps: [15, 70], waist: [40, 200], hips: [50, 200], thigh: [25, 110]};
const M_MIN_DATE = '2020-01-01';
function measureScreen(){
  const M = [...S.measurements].sort((a, b) => a.date.localeCompare(b.date));
  const last = M[M.length - 1], prev = M[M.length - 2];
  const pts = M.filter(m => m[mKey] != null).map(m => ({x: new Date(m.date).getTime(), y: m[mKey]}));
  const mf = MF.find(f => f[0] === mKey);
  return `<div class="top"><h1>Заміри</h1>${gear()}</div>
    <button class="big" data-act="addm">${ic('plus')} Додати заміри</button>
    ${last ? mInsightCard() : ''}
    ${last ? `<div class="card" style="margin-top:12px"><h3>Останні · ${dShort(new Date(last.date).getTime())}</h3>
      ${MF.map(([k, l, u]) => { const v = last[k], p = prev ? prev[k] : null; const dlt = v != null && p != null ? v - p : null;
        return `<div class="mrow"><span>${l}</span><span>${p != null && v != null ? `${fmt(p)} → ` : ''}<b>${fmt(v)}</b> ${u}${dlt ? ` <span class="${mDir(k) * dlt > 0 ? 'dn' : mDir(k) * dlt < 0 ? 'upc' : 'muted'}">${dlt > 0 ? '↑' : '↓'}${fmt(Math.abs(dlt))}</span>` : ''}</span></div>`; }).join('')}</div>
      <div class="card"><h3>Графік</h3><select data-act="mkey" aria-label="Замір">${MF.map(([k, l]) => `<option value="${k}" ${k === mKey ? 'selected' : ''}>${l}</option>`).join('')}</select>${lineChart(pts, mf[1] + ', ' + mf[2])}
      <p class="muted small" style="margin-top:6px">Дивись на тенденцію за 3–4 тижні, а не на різницю між двома тижнями.</p></div>
      <div class="card"><h3>Усі записи</h3><p class="muted small" style="margin:-4px 0 6px">Натисни на запис, щоб змінити.</p>${[...M].reverse().map(m => `<button class="mitem" data-act="editm" data-date="${m.date}"><span>${dShort(new Date(m.date).getTime())}</span><span class="small muted">${MF.filter(([k]) => m[k] != null).map(([k]) => fmt(m[k])).join(' · ')}</span>${ic('right')}</button>`).join('')}</div>`
      : `<div class="empty">${tom('loaf','tomempty')}Вноси заміри раз на тиждень, вранці натщесерце — тут зʼявляться зміни й графіки.</div>`}
    ${tabbar()}`;
}
function addMeasureSheet(editDate){
  const M = [...S.measurements].sort((a, b) => a.date.localeCompare(b.date)); const last = M[M.length - 1] || {};
  const cur = editDate ? S.measurements.find(x => x.date === editDate) : null;
  openSheet(`<h2>${cur ? 'Змінити заміри' : 'Нові заміри'}</h2><p>Порожні поля можна пропустити.</p>
    <div class="field" style="margin-bottom:10px"><label for="mdate">Дата</label><input type="date" id="mdate" min="${M_MIN_DATE}" max="${iso(new Date())}" value="${cur ? cur.date : iso(new Date())}"><small class="ferr" id="mdate_err" hidden></small></div>
    <div class="mgrid">${MF.map(([k, l, u]) => `<div class="field"><label for="m_${k}">${l}, ${u}</label><input id="m_${k}" inputmode="decimal" value="${cur && cur[k] != null ? fmt(cur[k]) : ''}" placeholder="${!cur && last[k] != null ? fmt(last[k]) : ''}"></div>`).join('')}</div>
    <button class="big" style="margin-top:14px" data-act="savem" data-orig="${cur ? cur.date : ''}">Зберегти</button>
    ${cur ? `<button class="danger" data-act="delm" data-date="${cur.date}">${ic('trash')} Видалити запис</button>` : ''}`);
}

/* ---------- налаштування й резервна копія ---------- */
function settingsSheet(){
  const s = S.settings;
  openSheet(`<h2>Налаштування</h2>
    <p>Тривалість тренування</p>
    <div class="seg" role="group" aria-label="Тривалість">${[90, 75].map(v => `<button data-dur="${v}" aria-pressed="${s.duration === v}">${v} хв</button>`).join('')}</div>
    <p style="margin-top:14px">Фрази Томека під час тренування</p>
    <div class="seg" role="group" aria-label="Фрази">${[['often','Часто'],['normal','Помірно'],['pr','Лише рекорди']].map(([k, l]) => `<button data-fun="${k}" aria-pressed="${(s.fun || 'normal') === k}">${l}</button>`).join('')}</div>
    <p style="margin-top:14px">Тема</p>
    <div class="themes">${THEMES.map(([k, l, bg, ac]) => `<button data-theme="${k}" aria-pressed="${curTheme() === k}" style="background:${bg};color:${ac}"><i><b style="background:${ac}"></b><b style="background:${bg};outline:1px solid ${ac}"></b></i>${l}</button>`).join('')}</div>
    <p style="margin-top:14px">Таймер відпочинку</p>
    <div class="seg" role="group" aria-label="Таймер відпочинку">${[[true,'Увімкнено'],[false,'Вимкнено']].map(([v, l]) => `<button data-reston="${v ? 1 : 0}" aria-pressed="${(s.restOn !== false) === v}">${l}</button>`).join('')}</div>
    <p class="small muted" style="margin-top:6px">${s.restOn === false ? 'Відпочинок рахуєш сама, наприклад годинником. Таймер для планок працює як завжди.' : 'Після кожного підходу внизу зʼявиться відлік.'}</p>
    <p style="margin-top:14px">Відпочинок між підходами${s.restOn === false ? ' <span class="small muted">(для оцінки часу тренування)</span>' : ''}</p>
    <div class="opts">
      ${[['restHeavy','Важкі базові (5–8 повторів)',[120,150,180]],['restMain','Інші базові (8–12)',[90,120,150]],['restIso','Ізоляція',[60,90,120]],['restCore','Кор',[30,45,60]]].map(([k, l, vals]) => `<div style="padding:4px 0"><div class="small muted" style="margin-bottom:4px">${l}</div><span class="seg">${vals.map(v => `<button data-rest="${k}:${v}" aria-pressed="${s[k] === v}">${v >= 60 ? (v / 60).toString().replace('.', ',') + ' хв' : v + ' с'}</button>`).join('')}</span></div>`).join('')}
    </div>
    <p style="margin-top:14px">Дані</p>
    <div class="opts">
      <button data-act="backup">${ic('save')} Зберегти резервну копію<small>${S.lastBackup ? 'Остання: ' + dShort(S.lastBackup) : 'Ще не було'}</small></button>
      <button data-act="restore">${ic('folder')} Відновити з копії<small>Замінить поточні дані</small></button>
      <button data-act="newblock">${ic('repeat')} Почати новий блок<small>Лічильник тижнів почнеться з сьогодні</small></button>
      
    </div>
    <p class="muted small" style="margin-top:14px">Порада: якщо екран гасне посеред тренування — Параметри iPhone → «Екран і яскравість» → «Автоблокування» → довше.</p>
    <p class="muted small" style="margin-top:8px">Версія ${APP_VERSION} · програма від ${esc(P.version)}</p>
    <button class="big" style="margin-top:12px" data-act="closesheet">Готово</button>
    <input type="file" id="restorefile" accept="application/json,.json" hidden>`);
}
async function backup(){
  const data = JSON.stringify({app: 'trn', person, exported: Date.now(), data: Object.assign({}, S, {active: null})});
  const name = `zal-${P.people[person]}-${iso(new Date())}.json`;
  try {
    const file = new File([data], name, {type: 'application/json'});
    if (navigator.canShare && navigator.canShare({files: [file]})){ await navigator.share({files: [file], title: name}); }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
    S.lastBackup = Date.now(); save(); toast('Резервну копію збережено ✓'); closeSheet(); render();
  } catch(e){ if (e && e.name !== 'AbortError') toast('Не вдалося зберегти копію'); }
}
function restoreFrom(file){
  const r = new FileReader();
  r.onload = () => { try { const j = JSON.parse(r.result); if (j.app !== 'trn' || !j.data || !Array.isArray(j.data.workouts)) throw 0;
      openSheet(`<h2>Відновити дані?</h2><p>Копія від ${dShort(j.exported)} (${esc(P.people[j.person] || '')}): ${j.data.workouts.length} тренувань. Поточні дані на цьому телефоні буде замінено.</p>
        <div class="opts"><button data-act="dorestore">Так, відновити</button><button data-act="closesheet">Скасувати</button></div>`);
      restoreFrom.pending = j; } catch(e){ toast('Це не файл резервної копії'); } };
  r.readAsText(file);
}

/* ---------- екран не гасне під час тренування ---------- */
let wake = null, undoBuf = null;
async function requestWake(){ try { if ('wakeLock' in navigator && !wake){ wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } } catch(e){ wake = null; } }
function releaseWake(){ try { wake && wake.release(); } catch(e){} wake = null; }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && screen === 'workout' && S && S.active) requestWake(); });

/* ---------- рендер ---------- */
function render(){
  if (!person){ app.innerHTML = chooseScreen(); return; }
  const map = {home: homeScreen, today: todayScreen, workout: workoutScreen, finish: finishScreen, history: historyScreen, progress: progressScreen, measure: measureScreen};
  app.innerHTML = (map[screen] || todayScreen)();
  app.classList.toggle('inworkout', screen === 'workout');
  const xm = screen === 'today' && typeof advOn === 'function' && advOn();
  document.documentElement.classList.toggle('xmas', xm); if (!xm) document.getElementById('xbgsnow')?.remove();
  if (typeof advMount === 'function') advMount();
  tick();
  if (S && S.active && S.active.hold && !holdIv){ holdIv = setInterval(holdTick, 250); holdTick(); }
}

/* ---------- події ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button, [data-hist]'); if (!t) return;
  const d = t.dataset;
  if (d.tech){ techSheet(d.tech); return; }
  if (d.person){ person = d.person; LS.set('trn:person', person); load(); go('today'); return; }
  if (d.go){ closeSheet(); go(d.go); return; }
  if (d.day && !d.act){ selDay = d.day; selSlot = d.slot ?? null; render(); return; }
  if (d.hist){ histSheet(d.hist); return; }
  if (d.mood){ const w = S.workouts.find(x => x.id === lastFinished.id); if (w){ w.mood = d.mood; save(); app.querySelectorAll('[data-mood]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === d.mood)); } return; }
  if (d.feel && S.active){ const it = S.active.items[S.active.queue[S.active.idx]]; it.feel = it.feel === d.feel ? null : d.feel; save(); render(); return; }
  if (d.home){ const k = iso(new Date()); const a = S.home[k] || []; S.home[k] = a.includes(d.home) ? a.filter(x => x !== d.home) : a.concat(d.home); const fresh = checkAch(); save(); render(); if (fresh.length) sayIco(badge(fresh[0], 'pop'), achById(fresh[0])[5] ? 'Секретна ачівка!' : 'Нова ачівка!', esc(achById(fresh[0])[2]), 'fun', 6500); else if (S.home[k].includes(d.home)) toast('Зараховано ✓'); return; }
  if (d.reston != null){ S.settings.restOn = d.reston === '1'; if (!S.settings.restOn && S.active){ S.active.restEnd = null; } save(); settingsSheet(); if (S.active) render(); return; }
  if (d.fun){ S.settings.fun = d.fun; save(); settingsSheet(); return; }
  if (d.theme){ LS.set('trn:theme', d.theme); applyTheme(); settingsSheet(); return; }
  if (d.dur){ S.settings.duration = +d.dur; S.settings.durTouched = true; save(); settingsSheet(); render(); return; }
  if (d.rest){ const [k, v] = d.rest.split(':'); S.settings[k] = +v; save(); settingsSheet(); return; }
  const A = S && S.active;
  switch (d.act){
    case 'settings': settingsSheet(); break;
    case 'closesheet': closeSheet(); break;
    case 'start': selDay = null; selSlot = null; startWorkout(d.dayv); break;
    case 'dayplan': dayPlanSheet(d.dayv); break;
    case 'planex': exSheet(d.day, d.id); break;
    case 'tech': techOpen = !techOpen; render(); break;
    case 'lvl': { const en = d.en || (A && effStep(A.day, A.queue[A.idx]).en); if (!en) break; setLvl(en, +d.n); sheetEl.querySelectorAll('.lvls button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === lvlOf(en))); if (sheetEl.hidden) render(); toast(`Рівень ${lvlOf(en)} ✓`); break; }
    case 'busy': busySheet(); break;
    case 'queue': queueSheet(); break;
    case 'jump': A.idx = +d.i; techOpen = false; save(); closeSheet(); render(); window.scrollTo(0, 0); break;
    case 'prev': if (A.idx > 0){ A.idx--; techOpen = false; save(); render(); window.scrollTo(0, 0); } break;
    case 'next': if (A.idx < A.queue.length - 1){ A.idx++; techOpen = false; save(); render(); window.scrollTo(0, 0); } break;
    case 'done': markDone(+d.i); break;
    case 'warm': { const it = A.items[A.queue[A.idx]]; it.sets[0].done = !it.sets[0].done; save(); render(); if (it.sets[0].done) setTimeout(() => { if (S.active && A.idx < A.queue.length - 1){ A.idx++; save(); render(); window.scrollTo(0, 0); } }, 350); break; }
    case 'dec': case 'inc': {
      const id = A.queue[A.idx], st = effStep(A.day, id), it = A.items[id], s = it.sets[+d.i], dir = d.act === 'dec' ? -1 : 1;
      const cur = s[d.f] == null ? 0 : s[d.f];
      s[d.f] = d.f === 'w' ? wMove(st.en, cur, dir, +d.s) : Math.max(0, r2(cur + dir * +d.s)); s.t = 1; save();
      const inp = app.querySelector(`.set input[data-i="${d.i}"][data-f="${d.f}"]`); if (inp) inp.value = fmt(s[d.f]); else render();
      break; }
    case 'letterok': S.letterSeen = +d.ws; save(); render(); break;
    case 'hold': holdStart(+d.i); break;
    case 'holdstop': holdStop(true); break;
    case 'holdx': holdStop(false); break;
    case 'rest30': if (A && A.restEnd){ A.restEnd = Math.max(A.restEnd, Date.now()) + 30000; A.restBeeped = false; save(); tick(); } break;
    case 'restx': if (A){ A.restEnd = null; save(); const r = document.getElementById('rest'); if (r){ r.hidden = true; r.innerHTML = ''; } } break;
    case 'usealt': { const id = A.queue[A.idx]; A.items[id].useAlt = true; fillSets(id); save(); closeSheet(); render(); break; }
    case 'usebase': { const id = A.queue[A.idx]; A.items[id].useAlt = false; fillSets(id); save(); closeSheet(); render(); break; }
    case 'toend': { const id = A.queue.splice(A.idx, 1)[0]; const firstExtra = A.queue.findIndex(q => effStep(A.day, q).kind === 'extra'); const lim = firstExtra < 0 ? A.queue.length : firstExtra; A.queue.splice(Math.min(A.idx + 1, lim), 0, id); techOpen = false; save(); closeSheet(); render(); toast(`${esc(nm(effStep(A.day, id).en))} — після цієї вправи`); break; }
    case 'finish': {
      const left = mainLeft();
      if (left.length && !t.dataset.confirmed && !t.closest('.sh')){
        openSheet(`<h2>Завершити тренування?</h2><p>Лишилось ${left.length} ${left.length === 1 ? 'вправа' : left.length < 5 ? 'вправи' : 'вправ'}. Збережеться те, що зроблено.</p>
          <div class="opts"><button data-act="finish" data-confirmed="1">${ic('check')} Завершити</button><button data-act="closesheet">Продовжити тренування</button></div>`);
      } else finishWorkout();
      break; }
    case 'cancelw': openSheet(`<h2>Скасувати тренування?</h2><p>Нічого з сьогоднішнього не збережеться.</p><div class="opts"><button data-act="docancel">Так, скасувати</button><button data-act="closesheet">Ні, продовжити</button></div>`); break;
    case 'docancel': S.active = null; save(); closeSheet(); releaseWake(); go('today'); break;
    case 'savefin': { const w = S.workouts.find(x => x.id === lastFinished.id); const n = document.getElementById('wnote'); if (w && n){ w.note = n.value.trim(); save(); } toast('Збережено ✓'); go('today'); break; }
    case 'delw': openSheet(`<h2>Видалити тренування?</h2><p>Це не можна скасувати.</p><div class="opts"><button data-act="dodelw" data-id="${d.id}">${ic('trash')} Видалити</button><button data-act="closesheet">Ні</button></div>`); break;
    case 'dodelw': { const gone = S.workouts.find(w => w.id === d.id); S.workouts = S.workouts.filter(w => w.id !== d.id); undoBuf = {kind: 'w', item: gone, ach: Object.assign({}, S.ach)}; const lostW = recheckAch(); save(); closeSheet(); render(); toast(`Тренування видалено${lostW.length ? ` · ачівок знято: ${lostW.length}` : ''} <button class="undo" data-act="undo">Повернути</button>`, '', 7000); break; }
    case 'addm': addMeasureSheet(); break;
    case 'savem': {
      const shake = el => { if (!el) return; const b = el.closest('.field') || el; b.classList.remove('err'); void b.offsetWidth; b.classList.add('err'); };
      document.querySelectorAll('#sheet .field.err').forEach(x => x.classList.remove('err'));
      const dEl = document.getElementById('mdate'), dErr = document.getElementById('mdate_err'), today = iso(new Date());
      const date = dEl.value || today; dErr.hidden = true;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today || date < M_MIN_DATE){ dErr.textContent = date > today ? 'Майбутнє Томек ще не бачив — обери сьогодні або минулу дату' : 'Перевір дату'; dErr.hidden = false; shake(dEl); break; }
      const m = {date}; let any = false, bad = null;
      MF.forEach(([k]) => { const el = document.getElementById('m_' + k), raw = el.value.trim(); if (!raw) return; const v = num(raw);
        const [lo, hi] = MRANGE[k]; if (v == null || v < lo || v > hi){ bad = bad || el; shake(el); return; } m[k] = Math.round(v * 100) / 100; any = true; });
      if (bad){ bad.focus(); toast('Схоже на друкарську помилку — перевір підсвічене поле'); break; }
      if (!any){ toast('Заповни хоча б одне поле'); break; }
      /* на цю дату вже є заміри (і це не той самий запис) — доповнюємо, а не затираємо */
      const other = S.measurements.find(x => x.date === date && x.date !== d.orig);
      const merged = other ? Object.assign({}, other, m) : m;
      S.measurements = S.measurements.filter(x => x.date !== date && x.date !== d.orig); S.measurements.push(merged);
      if (other) setTimeout(() => toast(`Додано до замірів за ${date.slice(8)}.${date.slice(5, 7)}`), 2700);
      const fresh = checkAch(); save(); closeSheet(); render();
      window.scrollTo(0, 0); if (fresh.length) sayIco(badge(fresh[0], 'pop'), achById(fresh[0])[5] ? 'Секретна ачівка!' : 'Нова ачівка!', esc(achById(fresh[0])[2]), 'fun', 6500); else toast('Заміри збережено ✓'); break; }
    case 'editm': addMeasureSheet(d.date); break;
    case 'delm': { if (!t.classList.contains('armed')){ t.classList.add('armed'); t.innerHTML = `${ic('trash')} Точно видалити? Натисни ще раз`; break; }
      const gone = S.measurements.find(x => x.date === d.date); S.measurements = S.measurements.filter(x => x.date !== d.date); undoBuf = {kind: 'm', item: gone, ach: Object.assign({}, S.ach)}; recheckAch(); save(); closeSheet(); render();
      toast(`Запис видалено <button class="undo" data-act="undo">Повернути</button>`, '', 7000); break; }
    case 'undo': if (undoBuf){ if (undoBuf.kind === 'm') S.measurements.push(undoBuf.item); if (undoBuf.kind === 'w'){ S.workouts.push(undoBuf.item); S.workouts.sort((a, b) => a.start - b.start); } if (undoBuf.ach) S.ach = undoBuf.ach; undoBuf = null; save(); render(); toast('Повернуто ✓'); } break;
    case 'editw': editWorkoutSheet(d.id); break;
    case 'saveew': { const w = S.workouts.find(x => x.id === d.id); if (!w) break;
      sheetEl.querySelectorAll('[data-ew]').forEach(inp => { const [wi, si, f] = inp.dataset.ew.split(':'); const it = w.items[+wi]; if (it && it.sets[+si]) it.sets[+si][f] = num(inp.value); });
      w.tonnage = tonnageOf(w.items); recheckAch(); checkAch(); save(); closeSheet(); render(); toast('Тренування оновлено ✓'); break; }
    case 'zoom': openSheet(`<img class="zoomimg" src="${esc(d.src)}" alt="Фото тренажера">`); break;
    case 'minimize': closeSheet(); releaseWake(); selDay = null; selSlot = null; go('today'); break;
    case 'resume': startWorkout(S.active.day); break;
    case 'backup': backup(); break;
    case 'restore': { if (S.active){ toast('Спершу заверши тренування'); break; } const f = document.getElementById('restorefile'); f.onchange = () => f.files[0] && restoreFrom(f.files[0]); f.click(); break; }
    case 'dorestore': { const j = restoreFrom.pending; if (j){ person = j.person in P.people ? j.person : person; LS.set('trn:person', person); S = Object.assign(blank(), j.data); save(); toast('Дані відновлено ✓'); } closeSheet(); go('today'); break; }
    case 'newblock': S.blockStart = Date.now(); S.blockLen = 8; save(); closeSheet(); render(); toast('Новий блок: тиждень 1 з 8'); break;
    case 'extend': S.blockLen = Math.min(12, blockLen() + 2); save(); closeSheet(); render(); toast(`Блок продовжено: ${blockLen()} тижнів`); break;
    case 'blockend': blockEndSheet(); break;
    case 'cert': certificate(); break;
    case 'cpok': S.cpSeen[d.k] = 1; save(); render(); break;
    case 'homehow': { const h = HOME[person].find(x => x.id === d.id); if (h) openSheet(`<h2>${esc(h.title)}</h2><p style="white-space:pre-line">${esc(h.desc)}</p><p class="muted small">${esc(h.freq)}</p>`); break; }
    case 'missok': S.missSeen[d.k] = 1; save(); render(); break;
    case 'deload': S.deloadUntil = Date.now() + 7 * 864e5; save(); render(); say('Легкий тиждень: вага −25% на 7 днів', 'fun', 'Томек схвалює', 'back'); break;
    case 'deloadlater': S.deloadSnooze = Date.now() + 7 * 864e5; save(); render(); break;
    case 'mnote': { const id = S.active.queue[S.active.idx], st = effStep(S.active.day, id);
      openSheet(`<h2>Налаштування тренажера</h2><p>${esc(nm(st.en))} — що виставляти, щоб не підбирати щоразу.</p>
        <textarea id="mnotetxt" placeholder="Напр.: сидіння 4, спинка 2, стопи вгорі платформи">${esc(S.mnotes[st.en] || '')}</textarea>
        <div class="opts" style="margin-top:12px"><button class="btn acc" style="text-align:center" data-act="savemnote" data-en="${esc(st.en)}">Зберегти</button></div>`); break; }
    case 'savemnote': { const v = document.getElementById('mnotetxt').value.trim(); if (v) S.mnotes[d.en] = v; else delete S.mnotes[d.en]; save(); closeSheet(); render(); break; }
    case 'switchp': if (S.active){ toast('Спершу заверши тренування'); break; } person = null; LS.set('trn:person', null); closeSheet(); render(); break;
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.matches('input[data-f]') && S && S.active){ const it = S.active.items[S.active.queue[S.active.idx]]; const s = it.sets[+t.dataset.i]; if (s){ s[t.dataset.f] = num(t.value); s.t = 1; save(); } }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.matches('input[data-f]') && S && S.active){
    const it = S.active.items[S.active.queue[S.active.idx]]; const s = it.sets[+t.dataset.i]; s[t.dataset.f] = num(t.value); save(); return;
  }
  if (t.dataset.act === 'chartex'){ chartEx = t.value; render(); }
  if (t.dataset.act === 'mkey'){ mKey = t.value; render(); }
});

/* ---------- старт ---------- */
(function(){ const seen = LS.get('trn:version', null); if (seen && seen !== APP_VERSION) setTimeout(() => toast(`Застосунок оновлено ✓ версія ${APP_VERSION}`), 600); LS.set('trn:version', APP_VERSION); })();
load();
if (S && S.active) screen = 'workout';
render();
