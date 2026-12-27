(() => {
'use strict';

const D = window.DANI || {};
// У зібраному Наш_рік.html фото й відео вбудовані як data:...;base64.
// Переводимо їх у blob-посилання: Chrome не відкриває data-посилання, довші за 2 МБ (а відео швидко до цього доростають),
// і запам'ятовуємо, які з них відео, бо розширення .mp4 у такому посиланні вже немає.
const VIDEO_BLOB = new Set();
function doBlob(s) {
  const m = /^data:([^;,]+);base64,/.exec(s);
  if (!m) return s;
  try {
    const b = atob(s.slice(m[0].length)), u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([u], { type: m[1] }));
    if (/^video\//i.test(m[1])) VIDEO_BLOB.add(url);
    return url;
  } catch (e) { return s; }
}
(function obiyty(o) {
  for (const k in o) {
    const v = o[k];
    if (typeof v === 'string') { if (v.startsWith('data:')) o[k] = doBlob(v); }
    else if (v && typeof v === 'object') obiyty(v);
  }
})(D);
const RIK = D.rik || new Date().getFullYear();
const IM1 = D.imya1 || 'Він';
const IM2 = D.imya2 || 'Вона';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FONT = "'Tiny5', ui-monospace, monospace";

function rng(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const LS = 'nash-rik-' + RIK + '-' + IM1 + '-' + IM2;
const stan = { vidv: {}, buv: {}, lang: 'ua', tut: 0, muz: true, zv: true };
try { const s = JSON.parse(localStorage.getItem(LS)); if (s && typeof s === 'object') { if (s.lang === 'en') stan.lang = 'en'; if (s.muz === false) stan.muz = false; if (s.zv === false) stan.zv = false; } } catch (e) {}
const zberegty = () => { try { localStorage.setItem(LS, JSON.stringify(stan)); } catch (e) {} };

const MIS = {
  ua: ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
const MIS_K = {
  ua: ['СІЧ', 'ЛЮТ', 'БЕР', 'КВІ', 'ТРА', 'ЧЕР', 'ЛИП', 'СЕР', 'ВЕР', 'ЖОВ', 'ЛИС', 'ГРУ'],
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
};
const MIS_R = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const TYZH = { ua: ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'НД'], en: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'] };
const DNI = {
  ua: ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
};
function slovo(n) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return 'спогад';
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'спогади';
  return 'спогадів';
}
const TX = {
  ua: {
    pochaty: 'ПОЧАТИ', pidzag: `гра про наш ${RIK}`, zav: n => `завантажено ${n} ${slovo(n)} · ${K} ${slovoR(K)}`,
    pryvit: 'Підемо згадувати наш рік?', vdorogu: m => `В ДОРОГУ: ${m}`, dopod: 'ДО ПОДАРУНКА',
    misyatsi: 'МІСЯЦІ', pereg: (a, b) => `переглянуто ${a} з ${b}`, nakartu: 'НА КАРТУ', golos: 'ГОЛОСОВЕ',
    dali: m => `Далі — ${m.toLowerCase()}!`, svitytsya: 'Ой, а що це там світиться?', spochatku: 'СПОЧАТКУ',
    porozhn: 'Цього місяця спогадів поки немає', mova: 'EN', znovu: 'Ще раз?',
    pidk: 'WASD — ходити · ПРОБІЛ — пірнути в місяць', pidkDotyk: 'Підійди до скрині й тисни «ПІРНУТИ»',
    pidkMis: m => (DOTYK ? `«ПІРНУТИ» — і ми в місяці ${m}` : `ПРОБІЛ — пірнути в ${m}`),
    tele: m => `Телепортуватися: ${m}`,
    pidkOkr: 'Клікай по скринях з місяцями — герой сам піде до них', pidkOkrDotyk: 'Торкнись скрині з місяцем — герой піде до неї',
    spershuObydva: n => `Спершу ${n} має пройти свої місяці`, spershu: m => `Спершу — ${m.toLowerCase()}!`,
    spershuSvoi: 'Спершу відкрий усі свої місяці!', doZustr: n => `Мої місяці пройдено! Тепер ${n} проходить свої — і зустрінемось у червні ♥`,
    razom: 'Нарешті разом! Далі — червень ♥', pryvitOkr: n => `Привіт! Це я, ${n}. Пройдімо мій рік?`, razomH: 'РАЗОМ',
    pidkGift: () => (DOTYK ? '«ПІРНУТИ» — відкрити подарунок' : 'ПРОБІЛ — відкрити подарунок'),
    klav: 'ПРОБІЛ', pirn: 'ПІРНУТИ', zabr: 'ЗАБРАТИ', ulyub: 'УЛЮБЛЕНЦІ',
    pidkUl: n => (DOTYK ? `«ЗАБРАТИ» — ${n}` : `ПРОБІЛ — забрати: ${n}`),
    noviy: 'НОВИЙ ДРУГ!', dalee: 'ДАЛІ', lich: (a, b) => `улюбленці: ${a} з ${b}`, zNamy: n => `${n} тепер з нами!`,
    vsiZibr: 'Усі зібрались!'
  },
  en: {
    pochaty: 'START', pidzag: `a game about our ${RIK}`, zav: n => `${n} memories loaded · ${K} chapters`,
    pryvit: 'Shall we look back at our year?', vdorogu: m => `LET'S GO: ${m}`, dopod: 'TO THE GIFT',
    misyatsi: 'MONTHS', pereg: (a, b) => `viewed ${a} of ${b}`, nakartu: 'TO THE MAP', golos: 'VOICE NOTE',
    dali: m => `Next up — ${m}!`, svitytsya: 'Oh, what is glowing over there?', spochatku: 'RESTART',
    porozhn: 'No memories this month yet', mova: 'UA', znovu: 'One more time?',
    pidk: 'WASD — walk · SPACE — dive into a month', pidkDotyk: 'Walk up to a chest and tap DIVE',
    pidkMis: m => (DOTYK ? `DIVE — into ${m}` : `SPACE — dive into ${m}`),
    tele: m => `Teleport: ${m}`,
    pidkOkr: 'Click the month chests — the hero walks there', pidkOkrDotyk: 'Tap a month chest — the hero walks there',
    spershuObydva: n => `First ${n} has to finish their months`, spershu: m => `First — ${m}!`,
    spershuSvoi: 'Open all your months first!', doZustr: n => `My months are done! Now ${n} walks through theirs — see you in June ♥`,
    razom: 'Together at last! Next — June ♥', pryvitOkr: n => `Hi! It's me, ${n}. Shall we walk through my year?`, razomH: 'TOGETHER',
    pidkGift: () => (DOTYK ? 'DIVE — open the gift' : 'SPACE — open the gift'),
    klav: 'SPACE', pirn: 'DIVE', zabr: 'TAKE', ulyub: 'PETS',
    pidkUl: n => (DOTYK ? `TAKE — ${n}` : `SPACE — take ${n}`),
    noviy: 'NEW FRIEND!', dalee: 'NEXT', lich: (a, b) => `pets: ${a} of ${b}`, zNamy: n => `${n} is with us now!`,
    vsiZibr: 'Everyone is here!'
  }
};
const L = () => (stan.lang === 'en' ? 'en' : 'ua');
const tx = () => TX[L()];
const misN = m => MIS[L()][m];

const dnivMis = m => new Date(RIK, m + 1, 0).getDate();
const VIDEO_RE = /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i;
const jeVideo = f => !!f && (VIDEO_BLOB.has(f) || /^data:video\//i.test(f) || VIDEO_RE.test(f));
const obmM = (v, d) => Math.max(0, Math.min(11, (Math.round(+v) || d) - 1));
const M0 = obmM(D.vidMisyatsya, 1), M1 = Math.max(M0, obmM(D.doMisyatsya, 12));
const MISYATSI = Array.from({ length: M1 - M0 + 1 }, (_, i) => M0 + i);
const OKR_DO = Math.max(0, Math.min(12, Math.round(+D.okremoDo) || 0));
const ROZ = [null];
for (const hto of ['vin', 'vona']) for (const m of MISYATSI) if (m < OKR_DO) ROZ.push({ m, hto });
for (const m of MISYATSI) if (m >= OKR_DO) ROZ.push({ m, hto: '' });
ROZ.forEach((r, v) => {
  if (!r) return;
  const mm = (D.misyatsi || [])[r.m] || {};
  r.md = (r.hto && mm[r.hto]) || mm;
  const arr = (r.md.spogady || []).flatMap((s, i) => {
    const spys = [].concat(s.foto || [], s.video || []).filter(Boolean).map(f => ({ f, vid: f === s.video || jeVideo(f) }));
    if (!spys.length) spys.push({ f: '', vid: false });
    const fn = spys.length;
    return spys.map(({ f, vid }, fk) => ({ m: r.m, r: v, i: fn > 1 ? i + '.' + fk : i, i0: i, fk, fn, den: Math.round(+s.den) || 1,
      foto: vid ? '' : f, video: vid ? f : '', poster: vid ? s.poster || '' : '', tekst: s.tekst || '', povne: !!s.povne }));
  }).filter(s => s.den >= 1 && s.den <= dnivMis(r.m));
  arr.sort((a, b) => a.den - b.den || a.i0 - b.i0 || a.fk - b.fk);
  r.sp = arr;
});
const K = ROZ.length - 1, GIFT = K + 1;
const OKREMO = ROZ.some(r => r && r.hto);
const VSI = ROZ.flatMap(r => (r ? r.sp : []));function slovoR(n) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return 'розділ';
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'розділи';
  return 'розділів';
}
const kl = s => s.r + '-' + s.i;

function sprite(rows, pal) {
  const w = Math.max(...rows.map(r => r.length)), h = rows.length;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  rows.forEach((r, y) => { for (let i = 0; i < r.length; i++) { const col = pal[r[i]]; if (col) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } } });
  return c;
}
function dzerkalo(c) {
  const f = document.createElement('canvas'); f.width = c.width; f.height = c.height;
  const x = f.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0);
  return f;
}
function kolo(ctx, cx, cy, r, col) {
  ctx.fillStyle = col;
  for (let dy = -r; dy <= r; dy++) { const w = Math.floor(Math.sqrt(r * r - dy * dy + r * 0.6)); ctx.fillRect(cx - w, cy + dy, w * 2 + 1, 1); }
}
function elips(ctx, cx, cy, rx, ry, col) {
  ctx.fillStyle = col;
  for (let dy = -ry; dy <= ry; dy++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry + 0.5)))); ctx.fillRect(cx - w, cy + dy, w * 2 + 1, 1); }
}

const TREE_P = { w: '#f4f7fb', G: '#2f6b4f', g: '#214d39', T: '#5b3b26' };
const YAL_V = ['......w......', '.....wGw.....', '....wGGGw....', '....GGgGG....', '...wwGGGww...', '...GGGGgGG...',
  '..wGGgGGGGw..', '..wwGGGGGww..', '.GGGGGGgGGGG.', '.wGGgGGGGGGw.', 'wwGGGGGGGgGww', 'GGGGgGGGGGGGG',
  'gGGGGGGGgGGGg', '.ggggggggggg.', '.....TTT.....', '.....TTT.....'];
const YAL_M = ['....w....', '...wGw...', '..wGGGw..', '..GGgGG..', '.wwGGGww.', '.GGGGgGG.', 'wGGgGGGGw', 'gGGGGGGGg', '....T....', '....T....'];
const HATA_R = ['....wwwwwwwwww....', '..wwwwwwwwwwwwww..', '.wwwwwwwwwwwwwwww.', 'wRRRRRRRRRRRRRRRRw', 'RRRRRRRRRRRRRRRRRR',
  '.rrrrrrrrrrrrrrrr.', '.BBBBBBBBBBBBBBBB.', '.BBYYBBBBBBBBYYBB.', '.BBYYBBBDDBBBYYBB.', '.BBBBBBBDDBBBBBBB.',
  '.BBBBBBBDDBBBBBBB.', '.bbbbbbbDDbbbbbbb.'];
const HATA_P = { w: '#f4f7fb', R: '#8f3b3b', r: '#6c2a2a', B: '#c48a58', b: '#8e5f3a', Y: '#ffd77a', D: '#5a3622' };
const SPR = {
  yalynka: sprite(YAL_V, TREE_P),
  yalynka2: sprite(YAL_M, TREE_P),
  lihtar: sprite([
    '.KKK.', 'KYYYK', 'KYYYK', '.KKK.', '..K..', '..K..', '..K..', '..K..', '..K..', '..K..', '..K..', '..K..', '..K..', '.KKK.', 'KKKKK'
  ], { K: '#2a2c38', Y: '#ffe28a' }),
  hata: sprite(HATA_R, HATA_P),
  snigovyk: sprite([
    '...KKK...', '..KKKKK..', '..wwwww..', '..wKwKw..', '..wwOww..', '..RRRRR..', '.wwwRwww.', 'wwwwKwwww', 'wwwwwwwww',
    'wwwwKwwww', '.wwwwwww.', '..sssss..'
  ], { K: '#22242c', w: '#f7f9fc', O: '#f08a2e', R: '#c83b3b', s: '#aeb8c6' }),
  skrynya: sprite([
    '.CCCCCCCCCC.', 'CBBBBBBBBBBC', 'CBbBBBBBBbBC', 'CCCCCYYCCCCC', 'CBBBBYYBBBBC', 'CBbBBBBBBbBC', 'CBBBBBBBBBBC', 'CCCCCCCCCCCC'
  ], { C: '#4a2d16', B: '#b0713a', b: '#8a5428', Y: '#ffcf3f' }),
  skrynyaV: sprite([
    '.CCCCCCCCCC.', 'CbbbbbbbbbbC', 'CCCCCCCCCCCC', 'CYYgYYYYgYYC', 'CCCCCYYCCCCC', 'CBBBBYYBBBBC', 'CBbBBBBBBbBC', 'CCCCCCCCCCCC'
  ], { C: '#4a2d16', B: '#b0713a', b: '#8a5428', Y: '#ffcf3f', g: '#fff6c0' }),
  podarunok: sprite([
    '...YY....YY...', '..Y..Y..Y..Y..', '...YY.YY.YY...', '......YY......', 'RRRRRRYYRRRRRR', 'RRRRRRYYRRRRRR',
    'YYYYYYYYYYYYYY', 'rRRRRRYYRRRRRr', 'rRRRRRYYRRRRRr', 'rRRRRRYYRRRRRr', 'rRRRRRYYRRRRRr', 'rRRRRRYYRRRRRr', 'rrrrrrYYrrrrrr'
  ], { Y: '#ffd23f', R: '#e0343c', r: '#a8232a' }),
  sertse: sprite(['.RR.RR.', 'RRRRRRR', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'], { R: '#ff4d64' })
};
const SEZ_M = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 5];
const zymaK = s => (s < 1 ? 1 - s : s > 4 ? s - 4 : 0);
const DER_V = ['....LLLLL....', '..LLLlLLLLL..', '.LLlllLLLLLL.', 'LLLlLLLLlLLLL', 'LLLLLLLLLLLLL', 'LLLLLLlLLLLdL', 'LdLLLLLLLLLLL',
  '.LLLdLLLLLdL.', '.LdLLLLdLLLL.', '..dLLdLLLLd..', '...ddLLLdd...', '.....TTT.....', '.....TTT.....', '.....TTT.....', '....TTTTT....'];
const DER_M = ['..LLLLL..', '.LLlLLLL.', 'LLlllLLLL', 'LLLlLLlLL', 'LdLLLLLLL', '.LLLdLLd.', '..ddLdd..', '....T....', '....T....', '...TTT...'];
const GOL_V = ['..b...b...b..', '...b..b..b...', '.b..b.b.b..b.', '..b..bbb..b..', 'o..b..T..b...', '....bbTbb..o.', 'b.....T.....b',
  '.bb...T...bb.', '...bb.T.bb...', '.....bTb.....', '......T......', '.....TTT.....', '.....TTT.....', '.....TTT.....', '....TTTTT....'];
const GOL_M = ['.b..b..b.', '..b.b.b..', 'b..bbb..b', '.b..T..b.', '..bbTbb..', '....T....', '....T....', '....T....', '...TTT...'];
const LYST = [
  { L: '#3f8a3a', l: '#5aa84a', d: '#2c6a2c', T: '#5b3b26' },
  { L: '#d9822b', l: '#f0a83c', d: '#a85a1e', T: '#5b3b26' },
  { L: '#c2452d', l: '#e0663a', d: '#8e2f22', T: '#5b3b26' },
  { L: '#d9b42b', l: '#f0d050', d: '#a8861e', T: '#5b3b26' },
  { L: '#f2b3c6', l: '#ffd9e4', d: '#d68aa2', T: '#5b3b26' },
  { L: '#ecefe2', l: '#ffffff', d: '#c6cbb8', T: '#5b3b26' },
  { L: '#5cae46', l: '#7cc85c', d: '#3f8c34', T: '#5b3b26' }];
const GOL_P = { b: '#6b4a35', T: '#5b3b26', o: '#c46a2a' };
const SOSNA_P = { w: '#3c7d5a', G: '#2f6b4f', g: '#214d39', T: '#5b3b26' };
const SOSNA_V = sprite(YAL_V, SOSNA_P), SOSNA_M = sprite(YAL_M, SOSNA_P);
const DEREVA = [
  { v: [SPR.yalynka], m: [SPR.yalynka2] },
  { v: [4, 4, 5, 6].map(i => sprite(DER_V, LYST[i])).concat(SOSNA_V), m: [4, 5, 6].map(i => sprite(DER_M, LYST[i])).concat(SOSNA_M) },
  { v: [sprite(DER_V, LYST[0]), SOSNA_V], m: [sprite(DER_M, LYST[0]), SOSNA_M] },
  { v: [1, 2, 3].map(i => sprite(DER_V, LYST[i])).concat(SOSNA_V), m: [1, 2, 3].map(i => sprite(DER_M, LYST[i])).concat(SOSNA_M) },
  { v: [sprite(GOL_V, GOL_P), sprite(GOL_V, GOL_P), SOSNA_V], m: [sprite(GOL_M, GOL_P), SOSNA_M] },
  { v: [SPR.yalynka], m: [SPR.yalynka2] }];
const HATA_BEZ = sprite(HATA_R, Object.assign({}, HATA_P, { w: '#a54545' }));
const HATA_LITO = sprite(HATA_R.map((r, i) => i === 9 ? '.BfgfgBBDDBBfgfgB.' : r), Object.assign({}, HATA_P, { w: '#a54545', f: '#ff6f91', g: '#3f8a3a' }));
const HATY_S = [SPR.hata, HATA_LITO, HATA_LITO, HATA_BEZ, HATA_BEZ, SPR.hata];
const KVITY_SPR = sprite(['..gFgYg..', '.gGgGgFg.', 'gYgGgGgGg', 'gGgFgGgYg', '.gGgGgGg.', '..ggggg..'], { g: '#2f6b35', G: '#3f8a3a', F: '#ff7aa0', Y: '#ffe14d' });
const DEKOR = [
  SPR.snigovyk, KVITY_SPR,
  sprite(['..gFgYg..', '.gGgGgFg.', 'gYgGgGgGg', 'gGgFgGgYg', '.gGgGgGg.', '..ggggg..'], { g: '#2f6b35', G: '#3f8a3a', F: '#ff7aa0', Y: '#ffe14d' }),
  sprite(['...q.......', '.OOqOO.....', 'OOoOoOO..q.', 'OOoOoOO.OOO', 'OOoOoOO.OoO', '.OOOOO..OOO'], { O: '#e07a22', o: '#b85a14', q: '#4a6a2a' }),
  sprite(['...oOo...', '.oOdOoOo.', 'OodOOdOoO', 'dOOdOOdOd'], { o: '#a8642e', O: '#8a4f26', d: '#5e3a1e' }),
  SPR.snigovyk];
const LYSTKY = ['#e0782a', '#c9452d', '#e8b23a', '#b0602a'];
const PELYUSTKY = ['#ffc4d6', '#ffffff', '#ffb0c8', '#ffe0ea'];
const BOY_P = { h: '#4a3326', H: '#2e2019', S: '#f0c4a4', s: '#d9a283', K: '#2a2a30', M: '#c27c6a', W: '#241b18', J: '#33281f', j: '#211915', Z: '#b9b9c0', D: '#2b3448', d: '#1f2636', B: '#141416' };
const GIRL_P = { h: '#c98a5a', H: '#a8683f', d: '#7d4a2c', S: '#f6d2b8', s: '#e3b096', K: '#3b4a5a', M: '#d49686', J: '#1c1c22', j: '#2e2e36', W: '#f2f2f0', D: '#262a38', B: '#141416' };
const BOY_TOP = [
  '....hhhh....', '...hHHHHhh..', '..hHHHHHHHH.', '..HHHHHHHHH.', '..HSSSSSSHH.', '..SSKSSKSS..', '..SSSSSSSS..', '..sSSMMSSs..',
  '...sSSSSs...', '..WJJssJJW..', '.WJJJZJJJJW.', 'JJJJJZJJJJJJ', 'JJjJJZJJJjJJ', 'JJjJJZJJJjJJ', 'SjjJJZJJJjjS', '.jjJJZJJJjj.',
  '..JJJJJJJJ..', '..DDDDDDDD..', '..DDDddDDD..'];
const GIRL_TOP = [
  '....hhhh....', '...hHHHHh...', '..hHHddHHh..', '..HHSSSSHH..', '.HHSSSSSSHH.', '.HHSKSSKSHH.', '.HHSSSSSSHH.', '.HHsSMMSsHH.',
  '.HHHsSSsHHH.', '.HHJJWWJJHH.', '.HHJJWWJJHH.', 'JHHJJWWJJHHJ', 'JdHJJWWJJHdJ', 'JJdJJWWJJdJJ', 'SJJJJWWJJJJS', '.JJJJWWJJJJ.',
  '..JJJJJJJJ..', '..DDDDDDDD..', '..DDDDDDDD..'];
const NOGY_A = ['..DDD..DDD..', '..DDD..DDD..', '..BBB..BBB..'];
const NOGY_B = ['..DDD...DDD.', '.DDD.....DD.', '.BBB....BBB.'];
const HLOP = [sprite(BOY_TOP.concat(NOGY_A), BOY_P), sprite(BOY_TOP.concat(NOGY_B), BOY_P)];
const DIVCH = [sprite(GIRL_TOP.concat(NOGY_A), GIRL_P), sprite(GIRL_TOP.concat(NOGY_B), GIRL_P)];
const LH = 22, LW = 12;
const HLOP_L = HLOP.map(dzerkalo), DIVCH_L = DIVCH.map(dzerkalo);
const SERTSE_URL = SPR.sertse.toDataURL();
const VIN_URL = HLOP[0].toDataURL(), VONA_URL = DIVCH[0].toDataURL();
const PARA_URL = (() => {
  const c = document.createElement('canvas'); c.width = 25; c.height = 22;
  const x = c.getContext('2d'); x.drawImage(HLOP[0], 0, 0); x.drawImage(DIVCH[0], 13, 0);
  return c.toDataURL();
})();

const ZAG_KOL = [['#1d2b53', '#6f8fd8'], ['#3b1f4a', '#d77fb0'], ['#1f3d4a', '#7fc7d8'], ['#24452f', '#9fd88a'], ['#4a3a1f', '#f2c46b'], ['#1f2f5a', '#f29b6b'],
  ['#14385a', '#58c3f0'], ['#2a1f4a', '#b18cf2'], ['#4a2a1f', '#e8a25a'], ['#3d1f1f', '#e86b4a'], ['#262a36', '#9aa6c2'], ['#1a3326', '#e85a5a']];
function zmish(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')';
}
const zagKesh = {};
function zaglushka(s, video) {
  const key = kl(s) + (video ? 'v' : '');
  if (zagKesh[key]) return zagKesh[key];
  const c = document.createElement('canvas'); c.width = 60; c.height = 80;
  const x = c.getContext('2d'); const r = rng(s.m * 97 + (s.i0 + s.fk * 5) * 13 + 7); const [a, b] = ZAG_KOL[s.m];
  for (let y = 0; y < 80; y += 4) { x.fillStyle = zmish(a, b, y / 80); x.fillRect(0, y, 60, 4); }
  x.fillStyle = 'rgba(255,255,255,.85)';
  for (let k = 0; k < 16; k++) x.fillRect(r() * 60 | 0, r() * 46 | 0, 1, 1);
  kolo(x, 44, 14, 5, '#fff6d0'); kolo(x, 46, 12, 4, zmish(a, b, 0.15));
  const ss = SEZ_M[s.m];
  x.fillStyle = ['rgba(245,248,252,.95)', 'rgba(130,196,96,.97)', 'rgba(118,178,88,.97)', 'rgba(196,160,82,.97)', 'rgba(128,124,100,.97)', 'rgba(245,248,252,.95)'][ss];
  const f = r() * 6;
  for (let X = 0; X < 60; X++) { const h = 60 + Math.round(Math.sin(X / 9 + f) * 4 + Math.sin(X / 4 + f) * 1.5); x.fillRect(X, h, 1, 80 - h); }
  x.drawImage(DEREVA[ss].m[0], 6 + (r() * 8 | 0), 52);
  x.drawImage(HLOP[0], 18, 46); x.drawImage(DIVCH[0], 30, 46);
  x.drawImage(SPR.sertse, 27, 37);
  if (video) {
    x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, 0, 60, 80);
    x.fillStyle = '#fff';
    for (let i = 0; i < 12; i++) x.fillRect(25, 34 + i, Math.max(1, 12 - Math.abs(6 - i) * 2), 1);
  }
  return (zagKesh[key] = c.toDataURL());
}
const kartynka = s => s.video ? (s.poster || zaglushka(s, true)) : (s.foto || zaglushka(s));
const yeZag = s => s.video ? !s.poster : !s.foto;

const VUZLY = [];
const LANTS = [];
const OKR_N = ROZ.filter(r => r && r.hto === 'vin').length;
const JX = OKREMO ? 200 + OKR_N * 95 + 40 : 170;
const RICH_Y = 282;
let VIN_START = [105, 100], VONA_START = [105, 466];
(() => {
  const vinL = [VIN_START], vonaL = [VONA_START], spilL = [];
  let iv = 0, id = 0, js = 0;
  for (let v = 1; v <= K; v++) {
    const r = ROZ[v];
    if (r.hto === 'vin') { VUZLY[v] = [200 + iv * 95, iv % 2 ? 150 : 95]; vinL.push(VUZLY[v]); iv++; }
    else if (r.hto === 'vona') { VUZLY[v] = [200 + id * 95, id % 2 ? 415 : 470]; vonaL.push(VUZLY[v]); id++; }
    else { VUZLY[v] = [JX + js * 92, js === 0 ? RICH_Y : js % 2 ? 212 : 290]; spilL.push(VUZLY[v]); js++; }
  }
  const last = spilL.length ? spilL[spilL.length - 1] : [JX - 100, RICH_Y];
  VUZLY[GIFT] = [last[0] + 100, 235];
  spilL.push(VUZLY[GIFT]);
  if (!OKREMO) { VUZLY[0] = [70, 300]; spilL.unshift(VUZLY[0]); VIN_START = VONA_START = VUZLY[0]; }
  else {
    VUZLY[0] = VIN_START;
    const jun = spilL[0];
    vinL.push(jun); vonaL.push(jun);
    LANTS.push(vinL, vonaL);
  }
  LANTS.push(spilL);
})();
const SW = VUZLY[GIFT][0] + 90, SH = 540;
const RICH_END = OKREMO ? JX - 45 : -100;
const richY = x => RICH_Y + Math.sin(x / 37) * 5 + Math.sin(x / 13) * 1.5;
const richW = x => (x > RICH_END ? 0 : 11 * Math.min(1, Math.sqrt(Math.max(0, RICH_END - x) / 26)));
const uRichtsi = (x, y, zap) => x < RICH_END + zap && Math.abs(y - richY(Math.min(x, RICH_END))) < richW(Math.min(x, RICH_END - 1)) + zap;
const MEET = { x: JX - 24, y: RICH_Y };
const SIGN = OKREMO ? [62, 238] : [VUZLY[0][0] - 30, VUZLY[0][1] - 10];
function sampl(p) {
  const out = []; out.uzly = [];
  for (let i = 0; i < p.length - 1; i++) {
    out.uzly.push(out.length);
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    const n = Math.max(8, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 2));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push({ x: f(p0[0], p1[0], p2[0], p3[0]), y: f(p0[1], p1[1], p2[1], p3[1]) });
    }
  }
  out.uzly.push(out.length);
  out.push({ x: p[p.length - 1][0], y: p[p.length - 1][1] });
  return out;
}
const PROBY = LANTS.flatMap(sampl);
const LAN_H = OKREMO ? { vin: sampl(LANTS[0]), vona: sampl(LANTS[1]) } : {};
const VV = { vin: [], vona: [] };
for (let v = 1; v <= K; v++) if (ROZ[v].hto) VV[ROZ[v].hto].push(v);
const dodorogy = (x, y) => { let m = 1e9; for (let i = 0; i < PROBY.length; i += 3) { const d = Math.hypot(PROBY[i].x - x, PROBY[i].y - y); if (d < m) m = d; } return m; };

const SEZ = new Float32Array(SW + 1);
(() => {
  const t = [];
  for (let v = 1; v <= K; v++) if (!t.some(q => q[0] === VUZLY[v][0])) t.push([VUZLY[v][0], SEZ_M[ROZ[v].m]]);
  t.sort((a, b) => a[0] - b[0]);
  for (let X = 0; X <= SW; X++) {
    let s = t[t.length - 1][1];
    if (X < t[0][0]) s = t[0][1];
    else for (let i = 0; i < t.length - 1; i++) if (X < t[i + 1][0]) {
      const [ax, as] = t[i], [bx, bs] = t[i + 1];
      const u = Math.max(0, Math.min(1, ((X - ax) / (bx - ax) - 0.15) / 0.7));
      s = as + (bs - as) * u * u * (3 - 2 * u); break;
    }
    SEZ[X] = s;
  }
})();
const sezX = x => SEZ[Math.max(0, Math.min(SW, Math.round(x)))];
const sezI = (x, r) => Math.max(0, Math.min(5, Math.round(sezX(x) + (r() - 0.5) * 0.8)));
const PAL_KESH = new Map();
function kolS(pal, s) {
  let P = PAL_KESH.get(pal);
  if (!P) { P = pal.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))); PAL_KESH.set(pal, P); }
  const i = Math.min(P.length - 2, Math.max(0, Math.floor(s))), f = Math.max(0, Math.min(1, s - i));
  return 'rgb(' + P[i].map((v, j) => Math.round(v + (P[i + 1][j] - v) * f)).join(',') + ')';
}
const KOL = {
  trava: ['#c9cfda', '#79bd57', '#6da84e', '#a59a4c', '#7f7c62', '#c9cfda'],
  travaS: ['#d3d9e2', '#8ccd68', '#7cb75a', '#b8a956', '#8b886c', '#d3d9e2'],
  travaT: ['#bfc6d2', '#67ab49', '#5e9643', '#8f8540', '#706d55', '#bfc6d2'],
  plyama: ['#e2e7ee', '#98d672', '#86c464', '#d0843a', '#7d93a6', '#e2e7ee'],
  plyamaT: ['#afb8c6', '#64a646', '#558b3c', '#a85e28', '#55687a', '#afb8c6'],
  krai: ['#aab3c1', '#9c7a4a', '#9c7a4a', '#90714a', '#6a5b46', '#aab3c1'],
  stezh: ['#e5e9ef', '#d4b27c', '#d1b07a', '#c6a473', '#9a8768', '#e5e9ef'],
  stezhT: ['#d5dbe3', '#c2a06a', '#bf9d68', '#b39264', '#8a785b', '#d5dbe3'],
  maid: ['#d6dbe3', '#c8a670', '#c4a26e', '#b9986a', '#8f7d60', '#d6dbe3'],
  fon: ['#b9c0cc', '#68a64a', '#5f9444', '#958b45', '#726f58', '#b9c0cc'],
  voda: ['#cfe3f0', '#5b9fd4', '#4f90c4', '#4a7fa8', '#566f88', '#cfe3f0'],
  vodaS: ['#f2f8fc', '#a6d2f0', '#94c2e6', '#86b0cf', '#7d93a6', '#f2f8fc'],
  bereg: ['#9fb3c6', '#6f6248', '#6f6248', '#6a5a40', '#5a5040', '#9fb3c6']
};
const TINT = [[0, 0, 40, 0], [255, 225, 235, 0.05], [255, 210, 130, 0.07], [255, 140, 50, 0.08], [45, 58, 82, 0.2], [0, 0, 40, 0]];

const STAT = [];
const K_DER = 1.5, K_HATA = 1.5, K_DEKOR = 1.5, K_LIHT = 1.35;
const LIHTARI = [];
const zemlya = document.createElement('canvas');
(() => {
  zemlya.width = SW; zemlya.height = SH;
  const x = zemlya.getContext('2d'); const r = rng(2026);
  for (let X = 0; X < SW; X++) { x.fillStyle = kolS(KOL.trava, SEZ[X]); x.fillRect(X, 0, 1, SH); }
  for (let k = 0; k < 7000; k++) { const X = r() * SW | 0, Y = r() * SH | 0; x.fillStyle = kolS(r() < 0.5 ? KOL.travaS : KOL.travaT, SEZ[X]); x.fillRect(X, Y, 1, 1); }
  for (let k = 0; k < 2200; k++) {
    const X = r() * SW | 0, Y = r() * SH | 0, s = SEZ[X], zel = Math.min(1, s - 0.7, 3.6 - s);
    if (zel > 0 && r() < zel) { x.fillStyle = kolS(KOL.travaT, s); x.fillRect(X, Y, 1, 2); x.fillRect(X + 1, Y + 1, 1, 1); }
  }
  const KVITY = ['#fff4f4', '#ffd84a', '#ff8fb0', '#c9b2ff'];
  for (let k = 0; k < 3200; k++) {
    const X = r() * SW | 0, Y = r() * SH | 0, s = SEZ[X], q = r(), c = r() * 4 | 0;
    if (dodorogy(X, Y) < 11) continue;
    if (s > 0.8 && s < 2.6 && q < 0.35) { x.fillStyle = KVITY[c]; x.fillRect(X, Y, 1, 1); }
    else if (s > 2.5 && s < 4.2 && q < 0.5) { x.fillStyle = LYSTKY[c]; x.fillRect(X, Y, 1, 1); }
  }
  for (let k = 0; k < 90; k++) {
    const cx = r() * SW | 0, cy = r() * SH | 0;
    if (dodorogy(cx, cy) < 20) continue;
    const rx = 4 + (r() * 9 | 0), ry = 2 + (r() * 3 | 0), s = SEZ[cx];
    elips(x, cx, cy + 1, rx, ry, kolS(KOL.plyamaT, s)); elips(x, cx, cy, rx, ry, kolS(KOL.plyama, s));
    if (s > 3.6 && s < 4.4) { x.fillStyle = 'rgba(205,220,235,.7)'; x.fillRect(cx - (rx >> 1), cy - 1, 3, 1); }
  }
  for (let X = 0; X <= RICH_END; X++) {
    const c = richY(X), w = richW(X), s = SEZ[X];
    if (w < 0.5) continue;
    x.fillStyle = kolS(KOL.bereg, s); x.fillRect(X, Math.round(c - w - 2), 1, Math.round(w * 2 + 5));
    x.fillStyle = kolS(KOL.voda, s); x.fillRect(X, Math.round(c - w), 1, Math.round(w * 2 + 1));
  }
  for (let k = 0; k < 260; k++) {
    const X = r() * RICH_END | 0, w = richW(X); if (w < 3) continue;
    const Y = Math.round(richY(X) + (r() * 2 - 1) * (w - 2));
    x.fillStyle = kolS(KOL.vodaS, SEZ[X]); x.fillRect(X, Y, 2 + (r() * 3 | 0), 1);
  }
  for (const p of PROBY) kolo(x, Math.round(p.x), Math.round(p.y), 9, kolS(KOL.krai, sezX(p.x)));
  for (const p of PROBY) kolo(x, Math.round(p.x), Math.round(p.y), 7, kolS(KOL.stezh, sezX(p.x)));
  for (let i = 0; i < PROBY.length; i += 5) { const p = PROBY[i]; x.fillStyle = kolS(KOL.stezhT, sezX(p.x)); x.fillRect(Math.round(p.x + (r() * 8 - 4)), Math.round(p.y + (r() * 6 - 3)), 2, 1); }
  for (let i = 0; i < PROBY.length; i += 19) {
    const p = PROBY[i], s = sezX(p.x), ox = Math.round(p.x + r() * 6 - 3), oy = Math.round(p.y + r() * 4 - 2);
    if (s > 3.6 && s < 4.5) { elips(x, ox, oy, 3, 1, '#6f8396'); x.fillStyle = 'rgba(205,220,235,.7)'; x.fillRect(ox - 1, oy, 2, 1); }
  }
  for (let v = 1; v < VUZLY.length; v++) elips(x, VUZLY[v][0], VUZLY[v][1] + 1, 15, 6, kolS(KOL.maid, sezX(VUZLY[v][0])));

  const vilneDlya = (px, py, zap) => px > 12 && px < SW - 20 && py > 20 && py < SH - 4 && dodorogy(px, py - 4) > zap && dodorogy(px, py - 16) > zap - 6 && !uRichtsi(px, py, 22);
  const HATY = [[95, 32], [300, 40], [520, 30], [90, 222], [300, 232], [470, 230], [200, 352], [420, 345], [90, 528], [300, 530], [545, 525],
    [700, 70], [1000, 100], [1250, 110], [760, 505], [960, 470], [1180, 485], [1340, 420], [1400, 130]];
  const STAVL = [];
  for (const [hx, hy] of HATY) if (vilneDlya(hx, hy, 30)) { STAT.push({ s: HATY_S[sezI(hx, r)], x: hx, y: hy, typ: 'hata', k: K_HATA }); STAVL.push([hx, hy]); }
  for (const [sx, sy] of [[180, 40], [420, 45], [60, 185], [385, 200], [240, 215], [150, 360], [350, 372], [525, 385], [205, 522], [465, 520],
    [700, 385], [860, 175], [960, 370], [1130, 120], [1240, 380], [780, 130], [1320, 300], [1060, 470]]) {
    if (!vilneDlya(sx, sy, 22) || STAVL.some(([hx, hy]) => Math.hypot(hx - sx, hy - sy) < 34)) continue;
    STAT.push({ s: DEKOR[sezI(sx, r)], x: sx, y: sy, typ: 'dekor', k: K_DEKOR });
  }
  for (const lan of LANTS) for (let i = OKREMO && lan !== LANTS[LANTS.length - 1] ? 1 : 0; i < lan.length - 1; i += 2) {
    const a = lan[i], b = lan[i + 1];
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    const sg0 = i % 4 === 0 ? 1 : -1;
    let lx = 0, ly = 0, ok = false;
    for (const sg of [sg0, -sg0]) for (const vid of [18, 22, 26]) {
      if (ok) break;
      lx = Math.round(mx - dy / l * vid * sg); ly = Math.round(my + dx / l * vid * sg);
      ok = dodorogy(lx, ly) > 13 && !uRichtsi(lx, ly, 14) && ly > 20 && ly < SH - 4;
    }
    if (!ok) continue;
    STAT.push({ s: SPR.lihtar, x: lx, y: ly, typ: 'lihtar', k: K_LIHT }); LIHTARI.push([lx, ly - Math.round(13 * K_LIHT)]);
  }
  const zayn = [...STAT.map(o => [o.x, o.y - 4, o.typ === 'hata' ? 24 : 18]), ...VUZLY.map(v => [v[0], v[1], 26]), [SIGN[0], SIGN[1], 22], [MEET.x, MEET.y, 26], [VIN_START[0], VIN_START[1], 22], [VONA_START[0], VONA_START[1], 22]];
  let n = 0;
  for (let k = 0; k < 5000 && n < 260; k++) {
    const tx0 = 4 + r() * (SW - 8) | 0, ty = 10 + r() * (SH - 4) | 0;
    if (dodorogy(tx0, ty) < 22 || dodorogy(tx0, ty - 14) < 18 || uRichtsi(tx0, ty, 12)) continue;
    if (zayn.some(([zx, zy, zr]) => Math.hypot(zx - tx0, zy - ty) < zr)) continue;
    const mal = r() < 0.35, nab = DEREVA[sezI(tx0, r)][mal ? 'm' : 'v'];
    STAT.push({ s: nab[r() * nab.length | 0], x: tx0, y: ty, typ: mal ? 'm' : 'v', k: K_DER });
    zayn.push([tx0, ty, mal ? 10 : 13]); n++;
  }
})();
const cv = $('#svit'), cx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1, Z = 3;
let snig = [];
function rozmir() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  Z = Math.max(2, Math.min(6, Math.round(Math.min(W / 400, H / 250))));
  const r = rng(7);
  snig = Array.from({ length: Math.round(W * H / 7000) }, () => ({ x: r() * W, y: r() * H, v: 12 + r() * 28, s: r() < 0.25 ? 2 : 1, f: r() * 6.28, u: r(), u2: r(), c: r() * 4 | 0 }));
}
addEventListener('resize', rozmir);
rozmir();

let pochato = false;
let rezhym = 'hra';
let anim = null;
stan.razom = !OKREMO;
let aktyv = 'vin';
let gx = VIN_START[0], gy = VIN_START[1];
let inshyi = { x: VONA_START[0], y: VONA_START[1], napr: 1, ide: false };
const HERO = { vin: { x: VIN_START[0], y: VIN_START[1], napr: 1, pz: 0, cil: null, poV: 0, ide: false }, vona: { x: VONA_START[0], y: VONA_START[1], napr: 1, pz: 0, cil: null, poV: 0, ide: false } };
function tochkaH(h, pz) {
  const s = LAN_H[h], i = Math.max(0, Math.min(s.length - 1, Math.floor(pz))), j = Math.min(s.length - 1, i + 1), f = pz - i;
  return { x: s[i].x + (s[j].x - s[i].x) * f, y: s[i].y + (s[j].y - s[i].y) * f };
}
function postavyty(h, pz) {
  const H = HERO[h], p = tochkaH(h, pz);
  H.pz = pz; H.x = p.x; H.y = p.y; H.cil = null; H.ide = false;
  if (h === aktyv) { gx = H.x; gy = H.y; } else { inshyi = { x: H.x, y: H.y, napr: H.napr, ide: false }; }
}
const pzBilya = (h, v) => Math.max(0, LAN_H[h].uzly[VV[h].indexOf(v) + 1] - 5);
function onovytyHeroiv(dt) {
  if (stan.razom || rezhym !== 'hra' || !pochato) return;
  for (const h of ['vin', 'vona']) {
    const H = HERO[h];
    H.ide = false;
    if (H.cil == null || modalVidkr()) continue;
    const d = H.cil - H.pz, st = 42 * dt;
    const x0 = H.x;
    H.pz += Math.sign(d) * Math.min(Math.abs(d), st);
    const p = tochkaH(h, H.pz); H.x = p.x; H.y = p.y; H.ide = true;
    if (Math.abs(H.x - x0) > 0.05) H.napr = H.x > x0 ? 1 : -1;
    if (Math.abs(H.cil - H.pz) < 0.01) {
      H.cil = null; H.ide = false;
      if (H.poV > 0 && h === aktyv) { const v = H.poV; H.poV = 0; gx = H.x; gy = H.y; pirnutyV(v); return; }
      if (H.poV === -1) H.gotZ = true;
    }
  }
  const A = HERO[aktyv], B = HERO[insh(aktyv)];
  gx = A.x; gy = A.y; napr = A.napr; ide = A.ide;
  inshyi = { x: B.x, y: B.y, napr: B.napr, ide: B.ide };
  if (A.ide || B.ide) { krokT += dt; if (krokT > 0.13) { krokT = 0; kadr = 1 - kadr; } }
  if (A.gotZ && B.gotZ) { A.gotZ = B.gotZ = false; A.poV = B.poV = 0; pochatyZustrich(); }
}
function klikSkrynya(v) {
  if (stan.razom || rezhym !== 'hra' || !pochato || modalVidkr() || zbirT > 0) return false;
  const h = ROZ[v] && ROZ[v].hto;
  if (!h) {
    if (!gotovyi(aktyv)) { bulbKey = 'z'; bulb = tx().spershuSvoi; return true; }
    if (!gotovyi(insh(aktyv))) { bulbKey = 'z'; bulb = tx().spershuObydva(imyaH(insh(aktyv))); return true; }
    ityDoZustrichi(); return true;
  }
  if (h !== aktyv) peremknuty(h);
  const k = VV[h].indexOf(v), nxt = VV[h].findIndex(q => !stan.buv[q]);
  if (nxt >= 0 && k > nxt) { bulbKey = 'z'; bulb = tx().spershu(misN(ROZ[VV[h][nxt]].m)); return true; }
  const H = HERO[h];
  bulb = '';
  if (Math.abs(H.pz - pzBilya(h, v)) < 1.5) { pirnutyV(v); return true; }
  H.cil = pzBilya(h, v); H.poV = v; H.gotZ = false;
  return true;
}
// Обидва героя йдуть своїми стежками до червня; коли обидва дійдуть — pochatyZustrich().
function ityDoZustrichi() {
  for (const hh of ['vin', 'vona']) { const H = HERO[hh]; H.cil = Math.max(0, LAN_H[hh].length - 14); H.poV = -1; H.gotZ = false; }
  bulb = '';
}
// Якщо обидва пройшли свої місяці — зустріч починається сама, без кліку на серце.
function avtoZustrich() {
  if (!OKREMO || stan.razom || !pochato || rezhym !== 'hra' || modalVidkr()) return;
  if (gotovyi('vin') && gotovyi('vona')) ityDoZustrichi();
}
function skrynyaPid(w) {
  for (let v = 1; v <= GIFT; v++) if (Math.hypot(VUZLY[v][0] - w.x, VUZLY[v][1] - 5 - w.y) < 12) return v;
  if (!stan.razom && Math.hypot(MEET.x - w.x, MEET.y - 10 - w.y) < 12) return VV.vin.length + VV.vona.length + 1;
  return 0;
}
let napr = 1, krokT = 0, kadr = 0, chas = 0, ide = false;
let bulb = '';
let camX = gx, camY = gy - 10, zum = 1, iris = 0;
let iskry = [];
let AC = null;
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
function ton(f, t0, d, typ, gn, f2) {
  const a = audio(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
  o.type = typ || 'square';
  o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gn || 0.05, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.03);
}
const ZVUKY = {
  pirn: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, i * 0.07, 0.13, 'square', 0.045)),
  vyn: () => ton(988, 0, 0.22, 'triangle', 0.05, 392),
  ulub: () => [784, 988, 1175, 1568, 1175, 1568].forEach((f, i) => ton(f, i * 0.085, 0.15, 'square', 0.04)),
  tele: () => { ton(260, 0, 0.4, 'sine', 0.07, 1500); ton(1500, 0.42, 0.35, 'sine', 0.05, 330); },
  klik: () => ton(700, 0, 0.05, 'square', 0.025),
  sertse: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => ton(f, i * 0.13, 0.32, 'triangle', 0.06)),
  bum: () => { ton(150, 0, 0.35, 'triangle', 0.05, 45); ton(2400, 0.02, 0.25, 'square', 0.008, 600); },
  fynal: () => [392, 523, 659, 784, 659, 784, 1047].forEach((f, i) => { ton(f, i * 0.16, 0.38, 'triangle', 0.06); ton(f / 2, i * 0.16, 0.38, 'square', 0.02); })
};
function zv(n) { if (stan.zv === false || !pochato) return; try { ZVUKY[n](); } catch (e) {} }
const slidy = [], slidOst = {};
function slid1(id, x, y) {
  const o = slidOst[id];
  if (!o) { slidOst[id] = { x, y, b: 1 }; return; }
  if (Math.hypot(x - o.x, y - o.y) < 6) return;
  o.x = x; o.y = y; o.b = -o.b;
  if (zymaK(sezX(x)) < 0.45 || uRichtsi(x, y, 0)) return;
  slidy.push({ x: Math.round(x + o.b * 2), y: Math.round(y), t: 0 });
  if (slidy.length > 260) slidy.shift();
}
const rakety = [];
let salT = 1.5;
function raketa(x, y, zatr) { rakety.push({ x: x + (Math.random() * 40 - 20), y, vy: -(52 + Math.random() * 18), t: -(zatr || 0), kol: [['#ff4d64', '#ffd23f', '#ffffff'], ['#7fd0ff', '#ffffff', '#c9a0ff'], ['#ffd23f', '#ff8fa3', '#fff6c0'], ['#8cff9a', '#ffffff', '#ffd23f']][Math.random() * 4 | 0] }); }
function onovytyRakety(dt) {
  for (let i = rakety.length - 1; i >= 0; i--) {
    const p = rakety[i]; p.t += dt; if (p.t < 0) continue;
    p.y += p.vy * dt; p.vy += 55 * dt;
    if (p.t > 0.75) {
      for (let k = 0; k < 34; k++) { const a = k / 34 * Math.PI * 2 + Math.random() * 0.2, s = 30 + Math.random() * 28; iskry.push({ x: p.x, y: p.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, z: 0.9 + Math.random() * 0.6, c: p.kol[k % p.kol.length], sal: true }); }
      if (Math.hypot(p.x - gx, p.y - gy) < 260) zv('bum');
      rakety.splice(i, 1);
    }
  }
}
const klav = {};
const DOTYK = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
if (DOTYK) document.body.classList.add('dotyk');
const RUH = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };

const insh = h => (h === 'vin' ? 'vona' : 'vin');
const imyaH = h => (h === 'vin' ? IM1 : IM2);
const gotovyi = h => ROZ.every((r, v) => !r || r.hto !== h || stan.buv[v]);
const nastupnyi = () => {
  if (!stan.razom) { for (let v = 1; v <= K; v++) if (ROZ[v].hto === aktyv && !stan.buv[v]) return v; return 0; }
  for (let v = 1; v <= K; v++) if (!ROZ[v].hto && !stan.buv[v]) return v;
  for (let v = 1; v <= K; v++) if (!stan.buv[v]) return v;
  return GIFT;
};
const tsilXY = n => (n ? VUZLY[n] : [MEET.x, MEET.y + 6]);
const zona = (h, x, y) => stan.razom || (x <= JX + 30 && (h === 'vin' ? y <= RICH_Y - 8 : y >= RICH_Y + 10));
const modalVidkr = () => !$('#misyats').hidden || !$('#spogad').hidden || !$('#fynal').hidden || !$('#ulyub').hidden;
const obm = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;

function blyzko() {
  let best = 0, bd = 30;
  for (let v = 1; v < VUZLY.length; v++) {
    if (!stan.razom && (v === GIFT || ROZ[v].hto !== aktyv)) continue;
    const d = Math.hypot(VUZLY[v][0] - gx, VUZLY[v][1] - 4 - gy);
    if (d < bd) { bd = d; best = v; }
  }
  return best;
}

if (!stan.ul || typeof stan.ul !== 'object') stan.ul = {};
if (!Array.isArray(stan.ulPor)) stan.ulPor = [];
const UL = (D.ulyubleni && D.ulyubleni.spysok) || [];
const STOVP = [Math.min(SW - 40, JX + 235), 140];
for (let i = STAT.length - 1; i >= 0; i--) {
  const o = STAT[i];
  if ((o.typ === 'v' || o.typ === 'm') && Math.hypot(o.x - STOVP[0], o.y - STOVP[1]) < 26) STAT.splice(i, 1);
}

const PEREPONY = [];
for (const o of STAT) {
  if (o.typ === 'hata') PEREPONY.push([o.x, o.y - 6, 15]);
  else if (o.typ === 'v') PEREPONY.push([o.x, o.y - 2, 5]);
  else if (o.typ === 'm') PEREPONY.push([o.x, o.y - 1, 4]);
  else if (o.typ === 'dekor') PEREPONY.push([o.x, o.y - 2, 6]);
  else if (o.typ === 'lihtar') PEREPONY.push([o.x, o.y - 1, 2]);
}
for (let v = 1; v < VUZLY.length; v++) PEREPONY.push([VUZLY[v][0], VUZLY[v][1] - 3, 5]);
PEREPONY.push([SIGN[0], SIGN[1] - 1, 3], [STOVP[0], STOVP[1] - 1, 2]);
function vilno(x, y, sh) {
  sh = sh || (stan.razom ? 11 : 7);
  if (uRichtsi(x, y, 3)) return false;
  for (const [px, py, r] of PEREPONY) { const a = (px - x) / (r + sh), b = (py - y) / (r + 3); if (a * a + b * b < 1) return false; }
  return true;
}

const KOT_P = { D: '#3d2a22', d: '#2b1c16', E: '#f2b33a', n: '#9a6a5a' };
const KOT_VERH = ['.........ddd.', '........DDDDD', 'D.......DDEDD', 'D.......DDDDn', '.D.DDDDDDDDD.', '..DDDDDDDDDD.', '..DDDDDDDDD..'];
const KOT = [sprite(KOT_VERH.concat(['..D.D...D.D..', '..D.D...D.D..']), KOT_P), sprite(KOT_VERH.concat(['..D.D...D.D..', '.D...D.D...D.']), KOT_P)];
const KOSH_P = { K: '#121215', e: '#cfd86a', n: '#d98a9a' };
const KOSH_VERH = ['......K.K', '......KKK', 'K.....KKe', '.K.KKKKKn', '..KKKKKK.'];
const KOSH = [sprite(KOSH_VERH.concat(['..K.K.K.K']), KOSH_P), sprite(KOSH_VERH.concat(['.K.K...KK'])
  , KOSH_P)];
const PAP_SYD = ['...OO..', '..OOKO.', '..OOOOB', '.YYYOO.', 'YYYYY..', 'tYYY...', '..p....'];
const PAP_LIT = ['.Y.OO..', 'YYOOKO.', '.YOOOOB', '.YYYOO.', 'YYYYY..', 'tt.....', '.......'];
const PAP_P1 = { O: '#ff6a3d', Y: '#f6d23a', B: '#efe3cc', K: '#111111', t: '#e8b52a', p: '#9aa0a8' };
const PAP_P2 = { O: '#ff6a3d', Y: '#4fb33a', B: '#efe3cc', K: '#111111', t: '#3a7bd5', p: '#9aa0a8' };
const PAPUGY = { s1: sprite(PAP_SYD, PAP_P1), s2: sprite(PAP_SYD, PAP_P2), l1: sprite(PAP_LIT, PAP_P1), l2: sprite(PAP_LIT, PAP_P2) };
const STOVP_SPR = sprite(['wwwwwwwwwwwww', 'BBBBBBBBBBBBB', 'bbbbbbBbbbbbb', '......B......', '......B......', '......B......', '......B......', '......B......',
  '......B......', '......B......', '......B......', '......B......', '......B......', '......B......', '......B......', '......B......', '......B......',
  '......B......', '.....BBB.....', '....bbbbb....'], { w: '#f4f7fb', B: '#8a5428', b: '#5c3819' });
const SPR_DZ = new Map();
const dz = s => { if (!SPR_DZ.has(s)) SPR_DZ.set(s, dzerkalo(s)); return SPR_DZ.get(s); };

function vilnoMale(x, y) {
  if (x < 8 || x > SW - 8 || y < 14 || y > SH - 4 || uRichtsi(x, y, 3)) return false;
  for (const [px, py, r] of PEREPONY) { const a = (px - x) / (r + 4), b = (py - y) / (r + 2); if (a * a + b * b < 1) return false; }
  return true;
}
function vilneMisce(x, y) {
  if (vilnoMale(x, y)) return [x, y];
  for (let rad = 4; rad < 90; rad += 4) for (let a = 0; a < 6.28; a += 0.4) {
    const nx = x + Math.cos(a) * rad, ny = y + Math.sin(a) * rad;
    if (vilnoMale(nx, ny)) return [nx, ny];
  }
  return [x, y];
}
const DIM = { malyi: [Math.min(SW - 40, JX + 120), 420], doroslyi: [Math.min(SW - 40, JX + 400), 410], papugy: STOVP };
const AKV_SPR = (() => {
  const c = document.createElement('canvas'); c.width = 24; c.height = 22; const x = c.getContext('2d');
  const f = (k, a, b, w, h) => { x.fillStyle = k; x.fillRect(a, b, w, h); };
  f('#5e3a1e', 1, 15, 22, 7); f('#9a6236', 1, 15, 22, 1); f('#7a4a24', 2, 16, 20, 5); f('#5e3a1e', 11, 16, 1, 5);
  f('#d9b36a', 9, 18, 1, 1); f('#d9b36a', 14, 18, 1, 1); f('#3e2614', 2, 21, 2, 1); f('#3e2614', 20, 21, 2, 1);
  f('#16161c', 0, 0, 24, 15); f('#2a2a30', 1, 1, 22, 1);
  for (let y = 2; y < 14; y++) f(zmish('#3f7a62', '#1d4038', (y - 2) / 11), 1, y, 22, 1);
  f('#a8d8b8', 1, 2, 22, 1);
  f('#e9dfcb', 1, 11, 22, 3);
  const r = rng(11);
  for (let k = 0; k < 16; k++) f(['#c9b79a', '#f7f1e6', '#b89a70'][k % 3], 1 + (r() * 22 | 0), 11 + (r() * 3 | 0), 1, 1);
  for (let y = 3; y < 11; y++) { f('#4f8f3c', 4, y, 1, 1); f('#7cc85c', y % 2 ? 3 : 5, y, 1, 1); }
  for (let y = 5; y < 11; y++) { f('#4f8f3c', 7, y, 1, 1); if (y % 2) f('#7cc85c', 6, y, 1, 1); }
  for (let y = 4; y < 11; y++) { f('#5aa84a', 9, y, 1, 1); if (y > 5) f('#3f8a3a', 10, y, 1, 1); f('#5aa84a', 11, y + 1 > 10 ? 10 : y + 1, 1, 1); }
  for (let y = 6; y < 11; y++) { f('#4f8f3c', 15, y, 1, 1); if (y % 2 === 0) f('#7cc85c', 16, y, 1, 1); }
  f('#b8b4a6', 4, 10, 5, 2); f('#d2cec2', 5, 9, 3, 1); f('#3a3a34', 6, 10, 1, 1);
  f('#b8b4a6', 13, 10, 5, 2); f('#d2cec2', 14, 9, 3, 1); f('#3a3a34', 15, 10, 1, 1);
  f('#f2f2ee', 19, 2, 3, 7); f('#bdbdb8', 19, 6, 3, 1); f('#bdbdb8', 19, 8, 3, 1); f('#f2f2ee', 18, 2, 1, 1);
  x.globalAlpha = 0.28; f('#ffffff', 2, 3, 1, 6); x.globalAlpha = 1;
  return c;
})();
const RYBKY = [
  { c: '#ff7a2a', t: '#ffb060', w: 3, y: 9, sp: 0.7, ph: 0 }, { c: '#ff7a2a', t: '#ffb060', w: 3, y: 6, sp: 0.5, ph: 2 },
  { c: '#141414', t: '#141414', w: 2, y: 8, sp: 0.6, ph: 1 }, { c: '#141414', t: '#141414', w: 2, y: 5, sp: 0.45, ph: 4 },
  { c: '#3ad1ff', t: '#e03040', w: 2, y: 4, sp: 0.9, ph: 3 }, { c: '#3ad1ff', t: '#e03040', w: 2, y: 5, sp: 0.9, ph: 3.4 }, { c: '#3ad1ff', t: '#e03040', w: 2, y: 4, sp: 0.9, ph: 3.8 }];
const AKV_MISCE = (() => {
  const x0 = Math.min(SW - 40, JX + 260), y0 = 485;
  for (let rad = 0; rad < 160; rad += 6) for (let a = 0; a < 6.28; a += 0.5) {
    const x = Math.round(x0 + Math.cos(a) * rad), y = Math.round(y0 + Math.sin(a) * rad * 0.6);
    if (x < 20 || x > SW - 20 || y < 30 || y > SH - 6) continue;
    if (dodorogy(x, y) < 24 || dodorogy(x, y - 20) < 16 || uRichtsi(x, y, 16)) continue;
    if ([DIM.malyi, DIM.doroslyi, STOVP].some(([px, py]) => Math.hypot(px - x, py - y) < 45)) continue;
    return [x, y];
  }
  return [x0, y0];
})();
if (UL.some(u => u.typ === 'akvarium')) {
  for (let i = STAT.length - 1; i >= 0; i--) if (Math.hypot(STAT[i].x - AKV_MISCE[0], STAT[i].y - AKV_MISCE[1] + 6) < 24) STAT.splice(i, 1);
  for (let i = PEREPONY.length - 1; i >= 0; i--) if (Math.hypot(PEREPONY[i][0] - AKV_MISCE[0], PEREPONY[i][1] - AKV_MISCE[1] + 6) < 24) PEREPONY.splice(i, 1);
  PEREPONY.push([AKV_MISCE[0], AKV_MISCE[1] - 4, 12]);
}
const posliduvachi = () => stan.ulPor.filter(i => ULUB[i] && ULUB[i].typ !== 'akvarium');
const ULUB = UL.map((u, i) => {
  const typ = u.typ || ['malyi', 'doroslyi', 'papugy'][i] || 'malyi';
  const [hx, hy] = typ === 'papugy' ? STOVP : typ === 'akvarium' ? AKV_MISCE : vilneMisce(...(DIM[typ] || DIM.malyi));
  const zibr = !!stan.ul[i];
  const p = { u, i, typ, imya: u.imya || '', hx, hy, x: hx, y: hy, tx: hx, ty: hy, napr: 1, kadr: 0, krT: 0, chekaty: Math.random() * 2, hop: 0, ide: false, zibr };
  if (zibr) { p.x = gx - 14 - i * 8; p.y = gy + 4; p.tx = p.x; p.ty = p.y; }
  return p;
});
const PREDZAV = [];
for (const f of [...UL.map(u => u.foto), D.ulyubleni && D.ulyubleni.nagoroda && D.ulyubleni.nagoroda.foto]) {
  if (f && !jeVideo(f)) { const im = new Image(); im.src = f; PREDZAV.push(im); }
}
stan.ulPor = stan.ulPor.filter(i => ULUB[i] && ULUB[i].zibr);
ULUB.forEach(p => { if (p.zibr && !stan.ulPor.includes(p.i)) stan.ulPor.push(p.i); });
const slid = [];
let zbirT = 0;

function onovytyUlub(dt) {
  if (rezhym === 'hra') {
    const l = slid[0];
    if (!l || Math.hypot(l.x - gx, l.y - gy) >= 2) { slid.unshift({ x: gx, y: gy }); if (slid.length > 160) slid.pop(); }
  }
  for (const p of ULUB) {
    p.krT += dt; p.hop = Math.max(0, p.hop - dt);
    if (p.typ === 'akvarium') continue;
    if (p.typ === 'papugy' && !p.zibr) continue;
    const x0 = p.x;
    if (p.zibr) {
      const k = posliduvachi().indexOf(p.i);
      const tp = slid[Math.min(slid.length - 1, (k + 1) * 10)] || { x: gx - 14, y: gy };
      const d = Math.hypot(tp.x - p.x, tp.y - p.y);
      p.ide = d > 3;
      if (p.ide) { const sp = Math.min(150, 25 + d * 2.4) * dt; p.x += (tp.x - p.x) / d * Math.min(d, sp); p.y += (tp.y - p.y) / d * Math.min(d, sp); }
    } else {
      p.chekaty -= dt;
      const d = Math.hypot(p.tx - p.x, p.ty - p.y);
      if (Math.hypot(gx - p.x, gy - p.y) < 40) {
        p.tx = p.x; p.ty = p.y; p.ide = false; p.chekaty = 1;
        p.napr = gx > p.x ? 1 : -1; continue;
      }
      if (d < 1.5) {
        p.ide = false;
        if (p.chekaty <= 0) {
          for (let k = 0; k < 12; k++) {
            const a = Math.random() * 6.28, r = 10 + Math.random() * 45;
            const nx = p.hx + Math.cos(a) * r, ny = p.hy + Math.sin(a) * r * 0.6;
            if (vilnoMale(nx, ny)) { p.tx = nx; p.ty = ny; break; }
          }
          p.chekaty = 1.5 + Math.random() * 3.5;
        }
      } else {
        const sp = (p.typ === 'malyi' ? 24 : 16) * dt;
        const nx = p.x + (p.tx - p.x) / d * Math.min(d, sp), ny = p.y + (p.ty - p.y) / d * Math.min(d, sp);
        if (vilnoMale(nx, ny)) { p.x = nx; p.y = ny; p.ide = true; } else { p.tx = p.x; p.ty = p.y; p.ide = false; }
      }
    }
    if (Math.abs(p.x - x0) > 0.01) p.napr = p.x > x0 ? 1 : -1;
    if ((p.ide || p.typ === 'papugy') && p.krT > (p.typ === 'papugy' ? 0.09 : p.typ === 'malyi' ? 0.1 : 0.15)) { p.krT = 0; p.kadr = 1 - p.kadr; }
  }
}
function blyzkoUl() {
  if (rezhym !== 'hra' || zbirT > 0) return null;
  let best = null, bd = 24;
  for (const p of ULUB) {
    if (p.zibr) continue;
    const d = Math.hypot(p.x - gx, p.y - gy);
    if (d < bd) { bd = d; best = p; }
  }
  return best;
}
function zibraty(p) {
  vidpustyty();
  p.zibr = true; p.hop = 0.6; zbirT = 0.75; bulb = ''; zv('ulub');
  stan.ul[p.i] = true; if (!stan.ulPor.includes(p.i)) stan.ulPor.push(p.i); zberegty();
  iskrytysya(p.x, p.y - (p.typ === 'papugy' ? 22 : p.typ === 'akvarium' ? 16 : 8), ['#ff4d64', '#ff8fa3', '#ffd23f', '#ffffff']);
  if (p.typ === 'papugy') { p.y = STOVP[1] + 2; }
  setTimeout(() => vidkrytyUlub(p), 650);
}
function malyuvatyUlub(dyn, hra) {
  const bu = hra ? blyzkoUl() : null;
  const sertse = (x, y) => { const s = 0.5 + 0.5 * Math.sin(chas * 5); cx.globalAlpha = 0.65 + s * 0.35; cx.drawImage(SPR.sertse, Math.round(x - 3), Math.round(y - 6 - s * 2)); cx.globalAlpha = 1; };
  const papNaStovpi = ULUB.find(p => p.typ === 'papugy' && !p.zibr);
  dyn.push({
    y: STOVP[1], d: () => {
      const [sx, sy] = STOVP;
      cx.drawImage(STOVP_SPR, sx - 6, sy - 20);
      if (papNaStovpi) {
        const b = Math.sin(chas * 3) > 0.7 ? -1 : 0;
        cx.drawImage(PAPUGY.s1, sx - 7, sy - 27 + b);
        cx.drawImage(PAPUGY.s2, sx - 1, sy - 27);
        if (bu === papNaStovpi) klavisha(sx, sy - 44, DOTYK ? tx().zabr : tx().klav); else sertse(sx, sy - 30);
      }
    }
  });
  for (const p of ULUB) {
    if (p.typ === 'akvarium') {
      dyn.push({
        y: p.y, d: () => {
          const ox = Math.round(p.x) - 12, oy = Math.round(p.y) - 22;
          cx.fillStyle = 'rgba(60,70,95,.25)'; cx.fillRect(ox, oy + 21, 24, 1);
          cx.drawImage(AKV_SPR, ox, oy);
          for (const rb of RYBKY) {
            const f = chas * rb.sp + rb.ph, vpr = Math.cos(f) > 0 ? 1 : -1;
            const fx = ox + 2 + Math.round((Math.sin(f) * 0.5 + 0.5) * (16 - rb.w)), fy = oy + rb.y + Math.round(Math.sin(chas * 1.3 + rb.ph) * 0.6);
            cx.fillStyle = rb.c; cx.fillRect(fx, fy, rb.w, 1);
            cx.fillStyle = rb.t; cx.fillRect(vpr > 0 ? fx - 1 : fx + rb.w, fy, 1, 1);
          }
          cx.fillStyle = '#cfeee0'; cx.fillRect(ox + 18, oy + 9 - Math.floor((chas * 4) % 7), 1, 1); cx.fillRect(ox + 17, oy + 9 - Math.floor((chas * 4 + 3.5) % 7), 1, 1);
          if (!p.zibr) { if (bu === p) klavisha(p.x, p.y - 38, DOTYK ? tx().zabr : tx().klav); else sertse(p.x, p.y - 24); }
        }
      });
      continue;
    }
    if (p.typ === 'papugy') {
      if (!p.zibr) continue;
      dyn.push({
        y: p.y, d: () => {
          const v = 15 + Math.sin(chas * 4 + p.i) * 2;
          cx.fillStyle = 'rgba(60,70,95,.18)'; cx.fillRect(Math.round(p.x) - 6, Math.round(p.y) - 1, 12, 1);
          const a = p.kadr ? PAPUGY.l1 : PAPUGY.s1, b2 = p.kadr ? PAPUGY.s2 : PAPUGY.l2;
          const f = s => (p.napr < 0 ? dz(s) : s);
          cx.drawImage(f(a), Math.round(p.x) - 8, Math.round(p.y - v - 7));
          cx.drawImage(f(b2), Math.round(p.x) + 1, Math.round(p.y - v - 5 + Math.sin(chas * 5) * 1.5));
        }
      });
      continue;
    }
    const kad = p.typ === 'doroslyi' ? KOT : KOSH;
    dyn.push({
      y: p.y, d: () => {
        const s0 = kad[p.ide ? p.kadr : 0], s = p.napr < 0 ? dz(s0) : s0;
        const hop = p.hop > 0 ? Math.round(Math.sin((0.6 - p.hop) / 0.6 * Math.PI * 2) * 6) : 0;
        cx.fillStyle = 'rgba(60,70,95,.22)'; cx.fillRect(Math.round(p.x) - (s.width >> 1), Math.round(p.y) - 1, s.width, 1);
        cx.drawImage(s, Math.round(p.x) - (s.width >> 1), Math.round(p.y) - s.height - Math.abs(hop));
        if (!p.zibr) { if (bu === p) klavisha(p.x, p.y - s.height - 16, DOTYK ? tx().zabr : tx().klav); else sertse(p.x, p.y - s.height - 2); }
      }
    });
  }
}

const ikonka = s => { const c = document.createElement('canvas'); c.width = s.width; c.height = s.height; c.getContext('2d').drawImage(s, 0, 0); return c.toDataURL(); };
const IKONKY = { akvarium: ikonka(AKV_SPR), malyi: ikonka(KOSH[0]), doroslyi: ikonka(KOT[0]), papugy: (() => { const c = document.createElement('canvas'); c.width = 13; c.height = 7; const x = c.getContext('2d'); x.drawImage(PAPUGY.s1, 0, 0); x.drawImage(PAPUGY.s2, 6, 0); return c.toDataURL(); })() };
const nagZag = (() => {
  const c = document.createElement('canvas'); c.width = 96; c.height = 64; const x = c.getContext('2d');
  for (let y = 0; y < 64; y += 4) { x.fillStyle = zmish('#1d2b53', '#c98ab8', y / 64); x.fillRect(0, y, 96, 4); }
  x.fillStyle = 'rgba(255,255,255,.8)'; const r = rng(5); for (let k = 0; k < 24; k++) x.fillRect(r() * 96 | 0, r() * 34 | 0, 1, 1);
  x.fillStyle = '#f4f7fb'; for (let X = 0; X < 96; X++) { const h = 46 + Math.round(Math.sin(X / 10) * 2); x.fillRect(X, h, 1, 64 - h); }
  x.drawImage(SPR.yalynka, 4, 32); x.drawImage(SPR.yalynka2, 82, 40);
  x.drawImage(HLOP[0], 36, 26); x.drawImage(DIVCH[0], 48, 26);
  x.drawImage(KOT[0], 18, 41); x.drawImage(dz(KOSH[0]), 62, 44);
  x.drawImage(PAPUGY.l1, 28, 12); x.drawImage(PAPUGY.l2, 60, 14);
  x.drawImage(SPR.sertse, 45, 15);
  return c.toDataURL();
})();

function vidkrytyUlub(p, nagoroda) {
  const m = $('#ulyub');
  const n = ULUB.filter(q => q.zibr).length, vsogo = ULUB.length;
  const ng = (D.ulyubleni && D.ulyubleni.nagoroda) || {};
  let media, zag, imya, tekst;
  if (nagoroda) {
    const f = ng.foto || '';
    media = jeVideo(f) ? `<video src="${esc(f)}" controls playsinline autoplay></video>` : `<img src="${esc(f || nagZag)}" class="${f ? '' : 'zag'}" alt="">`;
    zag = esc(ng.zagolovok || tx().vsiZibr); imya = ''; tekst = esc(ng.tekst || '');
  } else {
    const f = p.u.foto || '';
    media = jeVideo(f) ? `<video src="${esc(f)}" controls playsinline autoplay muted loop></video>` : `<img src="${esc(f || IKONKY[p.typ])}" class="${f ? '' : 'zag'}" alt="" onerror="this.onerror=null;this.src='${IKONKY[p.typ]}';this.classList.add('zag')">`;
    zag = tx().noviy; imya = esc(p.imya); tekst = esc(p.u.tekst || '');
  }
  const r = rng((chas * 1000) | 0);
  const konf = Array.from({ length: 34 }, () => {
    const kol = ['#ff4d64', '#ff8fa3', '#ffd23f', '#ffffff', '#7fd0ff'][r() * 5 | 0];
    return `<i style="left:${(r() * 100).toFixed(1)}%;background:${kol};animation-delay:${(r() * 1.6).toFixed(2)}s;animation-duration:${(2.2 + r() * 2).toFixed(2)}s;--obr:${(r() * 720 - 360) | 0}deg"></i>`;
  }).join('');
  m.innerHTML = `<div class="konfeti">${konf}</div>
    <div class="vitannya${nagoroda ? ' nag' : ''}" role="dialog" aria-modal="true">
      <div class="promeni"></div>
      <h2 class="ul-zag">${zag}</h2>
      <div class="ul-foto">${media}</div>
      ${imya ? `<h3 class="ul-imya"><img src="${IKONKY[p.typ]}" alt="">${imya}</h3>` : ''}
      ${tekst ? `<p class="ul-tekst">${tekst}</p>` : ''}
      <div class="ul-niz"><span>${tx().lich(n, vsogo)}</span><button class="knopka" data-dali>${tx().dalee}</button></div>
    </div>`;
  m.hidden = false;
  m.dataset.nag = nagoroda ? '1' : '';
  onovytyPanel(); onovytyDii();
}
function zakrytyUlub() {
  const m = $('#ulyub');
  const v = m.querySelector('video'); if (v) v.pause();
  const bulaNag = m.dataset.nag === '1';
  m.hidden = true; m.innerHTML = '';
  const vsi = ULUB.length && ULUB.every(q => q.zibr);
  if (vsi && !bulaNag && !stan.ulNag) { stan.ulNag = true; zberegty(); setTimeout(() => vidkrytyUlub(null, true), 250); return; }
  const ost = ULUB[stan.ulPor[stan.ulPor.length - 1]];
  bulbKey = 'ul'; bulb = vsi ? tx().vsiZibr : (ost ? tx().zNamy(ost.imya) : '');
  onovytyDii();
}
$('#ulyub').addEventListener('click', e => { if (e.target.closest('[data-dali]')) zakrytyUlub(); });
function ruh(dt) {
  let dx = 0, dy = 0;
  for (const k in RUH) if (klav[k]) { dx += RUH[k][0]; dy += RUH[k][1]; }
  dx = Math.sign(dx); dy = Math.sign(dy);
  ide = !!(dx || dy);
  if (!ide) return;
  bulb = '';
  const l = Math.hypot(dx, dy), sp = 80 * dt;
  if (dx) napr = dx;
  const nx = Math.max(10, Math.min(SW - 10, gx + dx / l * sp)), ny = Math.max(18, Math.min(SH - 4, gy + dy / l * sp));
  if (vilno(nx, gy) && zona(aktyv, nx, gy)) gx = nx;
  if (vilno(gx, ny) && zona(aktyv, gx, ny)) gy = ny;
  krokT += dt; if (krokT > 0.13) { krokT = 0; kadr = 1 - kadr; }
}
const vidpustyty = () => { for (const k in klav) klav[k] = false; ide = false; document.querySelectorAll('#pult .nat').forEach(b => b.classList.remove('nat')); };

function pirnutyV(v) {
  vidpustyty();
  rezhym = 'pirn'; anim = { v, t: 0, x0: gx, y0: gy, isk: false }; bulb = '';
  napr = VUZLY[v][0] >= gx ? 1 : -1;
  onovytyDii();
}
function pirnuty() {
  if (rezhym !== 'hra' || !pochato || modalVidkr() || zbirT > 0) return;
  const ul = blyzkoUl(); if (ul) { zibraty(ul); return; }
  const v = blyzko(); if (!v) return;
  vidpustyty();
  rezhym = 'pirn'; anim = { v, t: 0, x0: gx, y0: gy, isk: false }; bulb = '';
  napr = VUZLY[v][0] >= gx ? 1 : -1;
  onovytyDii();
}
function vynyrnuty(v) {
  const [vx, vy] = VUZLY[v];
  let lx = vx, ly = vy + 16;
  if (!vilno(lx, ly) || !zona(aktyv, lx, ly)) {
    for (const [ox, oy] of [[0, 22], [-22, 8], [22, 8], [-22, -6], [22, -6], [0, -20]]) if (vilno(vx + ox, vy + oy) && zona(aktyv, vx + ox, vy + oy)) { lx = vx + ox; ly = vy + oy; break; }
  }
  gx = lx; gy = ly;
  if (!stan.razom && ROZ[v] && ROZ[v].hto === aktyv) postavyty(aktyv, pzBilya(aktyv, v));
  rezhym = 'vyn'; anim = { v, t: 0, isk: false };
  stan.tut = v; zberegty();
}
function iskrytysya(x, y, kol) {
  const r = rng((chas * 1000) | 0);
  kol = kol || ['#ffd23f', '#ffd23f', '#fff6c0', '#ff8fa3'];
  for (let i = 0; i < 26; i++) {
    const a = r() * Math.PI * 2, s = 25 + r() * 50;
    iskry.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 45, z: 0.6 + r() * 0.6, c: kol[r() * kol.length | 0] });
  }
}

function onovytyAnim(dt) {
  if (rezhym === 'pirn') {
    anim.t += dt / 1.15;
    const t = anim.t;
    if (t >= 0.5 && !anim.isk) { anim.isk = true; iskrytysya(VUZLY[anim.v][0], VUZLY[anim.v][1] - 7); zv('pirn'); }
    zum = 1 + 1.7 * Math.pow(obm((t - 0.4) / 0.6), 2);
    iris = obm((t - 0.58) / 0.42);
    if (t >= 1) {
      rezhym = 'vseredyni'; iris = 1;
      const v = anim.v; stan.tut = v; zberegty();
      if (v === GIFT) vidkrytyFynal(); else vidkrytyMisyats(v);
    }
  } else if (rezhym === 'vyn') {
    anim.t += dt / 1.0;
    const t = anim.t;
    iris = 1 - obm(t / 0.4);
    zum = 1 + 1.7 * Math.pow(1 - obm(t / 0.55), 2);
    if (t >= 0.25 && !anim.isk) { anim.isk = true; iskrytysya(VUZLY[anim.v][0], VUZLY[anim.v][1] - 7); zv('vyn'); }
    if (t >= 1) { rezhym = 'hra'; zum = 1; iris = 0; onovytyDii(); avtoZustrich(); }
  } else if (rezhym === 'vseredyni') iris = 1;
  iskry = iskry.filter(p => (p.z -= dt) > 0);
  for (const p of iskry) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.sal ? 28 : 130) * dt; if (p.sal) { p.vx *= 1 - 1.2 * dt; p.vy *= 1 - 1.2 * dt; } }
}

function paraStan() {
  if (rezhym === 'pirn') {
    const [vx, vy] = VUZLY[anim.v], u = obm(anim.t / 0.5);
    if (u >= 1) return null;
    return { x: lerp(anim.x0, vx, u), y: lerp(anim.y0, vy - 4, u) - Math.sin(Math.PI * u) * 24, s: 1 - 0.85 * u * u, sx: Math.cos(u * Math.PI * 3) };
  }
  if (rezhym === 'vyn') {
    if (anim.t < 0.25) return null;
    const [vx, vy] = VUZLY[anim.v], w = obm((anim.t - 0.25) / 0.6);
    return { x: lerp(vx, gx, w), y: lerp(vy - 4, gy, w) - Math.sin(Math.PI * w) * 24, s: 0.15 + 0.85 * w, sx: Math.cos(w * Math.PI * 2) };
  }
  if (rezhym === 'tele' && tele) {
    const t = tele.t;
    if (t < T_ZN) { const u = t / T_ZN; return { x: tele.x0, y: tele.y0 - u * u * 8, s: 1 + 0.5 * u, sx: 1 - u }; }
    if (t > T_ZN + T_LIT) { const u = obm((t - T_ZN - T_LIT) / T_ZN), w = 1 - u; return { x: gx, y: gy - w * w * 8, s: 1 + 0.5 * w, sx: u }; }
    return null;
  }
  if (rezhym === 'vseredyni' || rezhym === 'vstup' || !pochato) return null;
  return { x: gx, y: gy, s: 1, sx: 1 };
}

let tele = null;
const T_ZN = 0.4, T_LIT = 0.65;
const TELE_KOL = ['#bfe9ff', '#ffffff', '#ffd23f', '#ff8fa3'];
function peremknuty(h) {
  if (stan.razom || h === aktyv || rezhym !== 'hra' || !pochato || modalVidkr()) return false;
  aktyv = h;
  const A = HERO[aktyv], B = HERO[insh(aktyv)];
  gx = A.x; gy = A.y; napr = A.napr; inshyi = { x: B.x, y: B.y, napr: B.napr, ide: B.ide };
  vidpustyty();
  bulb = ''; iskrytysya(gx, gy - 14, ['#ffffff', '#ffd23f', '#bfe9ff']); zv('klik');
  onovytyPanel(); onovytyDii();
  return true;
}
function teleport(v) {
  if (rezhym !== 'hra' || !pochato || modalVidkr() || zbirT > 0 || !VUZLY[v]) return;
  if (!stan.razom) { if (!ROZ[v] || !ROZ[v].hto) return; if (ROZ[v].hto !== aktyv) peremknuty(ROZ[v].hto); }
  let x1 = VUZLY[v][0] - 16, y1 = VUZLY[v][1] + 14;
  if (!stan.razom) { const p = tochkaH(aktyv, pzBilya(aktyv, v)); x1 = p.x; y1 = p.y; HERO[aktyv].cil = null; }
  if (Math.hypot(x1 - gx, y1 - gy) < 6) return;
  vidpustyty(); bulb = '';
  tele = { t: 0, v, x0: gx, y0: gy, x1, y1, pere: false, isk: false };
  rezhym = 'tele';
  iskrytysya(gx, gy - 12, TELE_KOL); zv('tele');
  onovytyDii();
}
function onovytyTele(dt) {
  if (rezhym !== 'tele' || !tele) return;
  tele.t += dt;
  if (!tele.pere && tele.t >= T_ZN) {
    tele.pere = true;
    napr = tele.x1 >= tele.x0 ? 1 : -1;
    gx = tele.x1; gy = tele.y1;
    if (!stan.razom) { HERO[aktyv].napr = napr; postavyty(aktyv, pzBilya(aktyv, tele.v)); }
    slid.length = 0;
    posliduvachi().forEach((i, k) => { const p = ULUB[i]; if (p) { p.x = gx - napr * 14 * (k + 1); p.y = gy + (k % 2 ? 4 : -2); p.ide = false; } });
  }
  if (!tele.isk && tele.t >= T_ZN + T_LIT) { tele.isk = true; iskrytysya(gx, gy - 12, TELE_KOL); }
  if (tele.t >= T_ZN * 2 + T_LIT) { rezhym = 'hra'; tele = null; onovytyDii(); avtoZustrich(); }
}
function malyuvatyPromin(x, y, a) {
  if (a <= 0) return;
  const g = cx.createLinearGradient(0, y - 70, 0, y);
  g.addColorStop(0, 'rgba(190,230,255,0)'); g.addColorStop(0.6, `rgba(200,235,255,${(0.45 * a).toFixed(3)})`); g.addColorStop(1, `rgba(255,255,255,${(0.7 * a).toFixed(3)})`);
  cx.fillStyle = g; cx.fillRect(x - 9, y - 70, 18, 72);
  cx.fillStyle = `rgba(255,255,255,${(0.5 * a).toFixed(3)})`; cx.fillRect(x - 3, y - 70, 6, 72);
}

let vstup = null;
let V_T1 = 1.9, V_T2 = 3.8;
function pochatyVstup() {
  if (OKREMO) return;
  const mx = gx, my = gy;
  V_T1 = 1.9; V_T2 = V_T1 + 1.9;
  vstup = { t: 0, mx, my, isk: false,
    bx0: Math.max(12, mx - 72), by0: Math.min(SH - 6, my + 22),
    dx0: Math.min(SW - 12, mx + 72), dy0: Math.min(SH - 6, my + 26) };
  rezhym = 'vstup';
}
function pochatyZustrich() {
  vidpustyty(); bulb = '';
  const vin = aktyv === 'vin' ? { x: gx, y: gy } : inshyi, vona = aktyv === 'vona' ? { x: gx, y: gy } : inshyi;
  gx = MEET.x; gy = MEET.y;
  const dl = Math.max(Math.hypot(vin.x - gx, vin.y - gy), Math.hypot(vona.x - gx, vona.y - gy));
  V_T1 = Math.max(0.6, Math.min(1.6, dl / 45)); V_T2 = V_T1 + 1.9;
  vstup = { t: 0, mx: gx, my: gy, isk: false, zustrich: true, bx0: vin.x, by0: vin.y, dx0: vona.x, dy0: vona.y };
  rezhym = 'vstup';
  onovytyDii();
}
function zavershytyVstup() {
  if (rezhym !== 'vstup') return;
  const zu = vstup && vstup.zustrich;
  rezhym = 'hra'; zum = 1; napr = 1; vstup = null;
  if (zu) {
    stan.razom = true; aktyv = 'vin'; gx = MEET.x; gy = MEET.y; slid.length = 0;
    bulbKey = 'razom'; bulb = tx().razom;
    for (let k = 0; k < 4; k++) raketa(MEET.x, MEET.y - 10, k * 0.45);
    onovytyPanel();
  }
  onovytyDii();
}
function onovytyVstup(dt) {
  if (rezhym !== 'vstup' || !vstup) return;
  vstup.t += dt;
  const k = obm((vstup.t - V_T1) / (V_T2 - V_T1));
  if (k > 0.18 && !vstup.isk) { vstup.isk = true; iskrytysya(vstup.mx, vstup.my - 16, ['#ff4d64', '#ff8fa3', '#ffd0dc', '#ffffff']); zv('sertse'); }
  const z = k <= 0 ? 0 : k < 0.2 ? k / 0.2 : k > 0.8 ? (1 - k) / 0.2 : 1;
  zum = 1 + 0.55 * z * z * (3 - 2 * z);
  if (vstup.t < V_T1) { krokT += dt; if (krokT > 0.13) { krokT = 0; kadr = 1 - kadr; } }
  if (vstup.t >= V_T2 + 0.15) zavershytyVstup();
}
function malyuvatyVstup(dyn) {
  const v = vstup, e = obm(v.t / V_T1), ee = 1 - Math.pow(1 - e, 2), ide1 = e < 1;
  const k = obm((v.t - V_T1) / (V_T2 - V_T1)), lean = k > 0.12 && k < 0.85 ? 1 : 0;
  const b = { x: lerp(v.bx0, v.mx - 6, ee) + lean, y: lerp(v.by0, v.my, ee), n: 1, dy: 0, arr: HLOP, arrL: HLOP_L, im: IM1, f: kadr };
  const d = { x: lerp(v.dx0, v.mx + 6, ee) - lean, y: lerp(v.dy0, v.my, ee), n: -1, dy: -lean, arr: DIVCH, arrL: DIVCH_L, im: IM2, f: 1 - kadr };
  for (const o of [b, d]) {
    dyn.push({
      y: o.y + 0.5, d: () => {
        const px = Math.round(o.x), py = Math.round(o.y), f = ide1 ? o.f : 0;
        cx.fillStyle = 'rgba(60,70,95,.25)'; cx.fillRect(px - 6, py - 1, 12, 2);
        cx.drawImage(o.n > 0 ? o.arr[f] : o.arrL[f], px - 6, py - LH + o.dy);
        if (k <= 0) tekstObv(px, py - LH - 3, o.im, 4.5, '#2a2f3d', 'rgba(240,244,250,.85)');
      }
    });
  }
  if (k > 0.15) {
    const s = 1 + (k - 0.15) * 1.6, al = 1 - obm((k - 0.6) / 0.4);
    dyn.push({
      y: v.my + 1, d: () => {
        cx.save(); cx.globalAlpha = al;
        cx.translate(v.mx, v.my - LH - 7 - (k - 0.15) * 16); cx.scale(s, s);
        cx.drawImage(SPR.sertse, -3.5, -3);
        cx.restore();
      }
    });
  }
}

let pidkKey = '';
function onovytyDii() {
  const b = $('#dii'), p = $('#pult');
  const aktyvno = pochato && rezhym === 'hra' && !modalVidkr();
  p.hidden = !(aktyvno && DOTYK && stan.razom);
  if (!aktyvno) { b.hidden = true; pidkKey = ''; return; }
  const ul = blyzkoUl(), v = ul ? 0 : blyzko();
  const key = L() + v + (ul ? 'u' + ul.i : '') + (stan.razom ? 'r' : aktyv);
  if (key === pidkKey && !b.hidden) return;
  pidkKey = key;
  const zag = stan.razom ? (DOTYK ? tx().pidkDotyk : tx().pidk) : (DOTYK ? tx().pidkOkrDotyk : tx().pidkOkr);
  b.textContent = ul ? tx().pidkUl(ul.imya) : v ? (v === GIFT ? tx().pidkGift() : tx().pidkMis(misN(ROZ[v].m).toUpperCase())) : zag;
  b.classList.toggle('aktyv', !!(v || ul));
  $('#kn-pirn').classList.toggle('aktyv', !!(v || ul));
  $('#kn-pirn').textContent = ul ? tx().zabr : tx().pirn;
  b.hidden = false;
}
function onovytyPanel() {
  $('#imena').innerHTML = stan.razom
    ? `${esc(IM2)} <img src="${SERTSE_URL}" alt="♥"> ${esc(IM1)}`
    : `<button type="button" data-hto="vona" class="${aktyv === 'vona' ? 'akt' : ''}">${esc(IM2)}</button> <img src="${SERTSE_URL}" alt="♥"> <button type="button" data-hto="vin" class="${aktyv === 'vin' ? 'akt' : ''}">${esc(IM1)}</button>`;
  $('#imena').classList.toggle('okr', !stan.razom);
  const n = nastupnyi(), k = ROZ.filter((r, v) => r && stan.buv[v]).length;
  const li = v => {
    const m = ROZ[v].m, nm = misN(m) + (ROZ[v].hto ? ' · ' + imyaH(ROZ[v].hto) : '');
    return stan.buv[v]
      ? `<li class="buv"><button type="button" data-v="${v}" title="${esc(tx().tele(nm))}">${MIS_K[L()][m]}</button></li>`
      : `<li class="${n === v ? 'tsil' : ''}"><span>${MIS_K[L()][m]}</span></li>`;
  };
  const grupa = (h, zag) => { const vv = []; for (let v = 1; v <= K; v++) if (ROZ[v].hto === h) vv.push(v); return vv.length ? (zag ? `<h4>${esc(zag)}</h4>` : '') + '<ul>' + vv.map(li).join('') + '</ul>' : ''; };
  $('#spysok').innerHTML = `<h3><span>${tx().misyatsi}</span><span>${k}/${K}</span></h3>` +
    (OKREMO ? grupa('vin', IM1) + grupa('vona', IM2) + grupa('', tx().razomH) : grupa('', ''));
  const ut = $('#ul-tab');
  ut.hidden = !ULUB.length;
  ut.innerHTML = `<span>${tx().ulyub} ${ULUB.filter(p => p.zibr).length}/${ULUB.length}</span><span class="ikonky">` +
    ULUB.map(p => `<img src="${IKONKY[p.typ]}" class="${p.zibr ? 'ye' : ''}" alt="${esc(p.imya)}" title="${esc(p.imya)}">`).join('') + '</span>';
}
$('#spysok').addEventListener('click', e => {
  if (e.target.closest('h3')) { $('#spysok').classList.toggle('vidkr'); return; }
  const b = e.target.closest('button[data-v]');
  if (b) { b.blur(); teleport(+b.dataset.v); }
});
$('#imena').addEventListener('click', e => {
  const b = e.target.closest('button[data-hto]');
  if (b) { b.blur(); peremknuty(b.dataset.hto); }
});

addEventListener('keydown', e => {
  if (!$('#ulyub').hidden) {
    if (['Space', 'Enter', 'Escape'].includes(e.code) && !e.repeat) { e.preventDefault(); zakrytyUlub(); }
    return;
  }
  if (rezhym === 'vstup') {
    if (['Space', 'Enter', 'Escape'].includes(e.code)) { e.preventDefault(); if (!e.repeat) zavershytyVstup(); }
    return;
  }
  if (!pochato || modalVidkr()) return;
  if (e.code === 'Tab' && !stan.razom) { e.preventDefault(); if (!e.repeat) peremknuty(insh(aktyv)); return; }
  if (RUH[e.code]) { klav[e.code] = true; e.preventDefault(); }
  else if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') { e.preventDefault(); if (!e.repeat) pirnuty(); }
});
addEventListener('keyup', e => { if (RUH[e.code]) klav[e.code] = false; });
addEventListener('blur', vidpustyty);
document.querySelectorAll('#pult [data-k]').forEach(b => {
  const on = e => { e.preventDefault(); klav[b.dataset.k] = true; b.classList.add('nat'); };
  const off = () => { klav[b.dataset.k] = false; b.classList.remove('nat'); };
  b.addEventListener('pointerdown', on);
  b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
  b.addEventListener('contextmenu', e => e.preventDefault());
});
$('#kn-pirn').addEventListener('click', pirnuty);

const doSvitu = (ex, ey) => ({ x: (ex - W / 2) / (Z * zum) + camX, y: (ey - H / 2) / (Z * zum) + camY });
const naInshomu = w => !stan.razom && Math.abs(w.x - inshyi.x) < 8 && w.y > inshyi.y - LH - 4 && w.y < inshyi.y + 3;
cv.addEventListener('click', e => {
  if (!pochato || modalVidkr() || rezhym !== 'hra') return;
  const w = doSvitu(e.clientX, e.clientY), v = blyzko();
  if (naInshomu(w)) { peremknuty(insh(aktyv)); return; }
  if (!stan.razom) { const sv = skrynyaPid(w); if (sv) klikSkrynya(sv); return; }
  if (v && Math.hypot(VUZLY[v][0] - w.x, VUZLY[v][1] - 6 - w.y) < 16) pirnuty();
});
cv.addEventListener('mousemove', e => {
  if (!pochato || rezhym !== 'hra') { cv.style.cursor = 'default'; return; }
  const w = doSvitu(e.clientX, e.clientY), v = blyzko();
  cv.style.cursor = naInshomu(w) || (!stan.razom && skrynyaPid(w)) || (v && Math.hypot(VUZLY[v][0] - w.x, VUZLY[v][1] - 6 - w.y) < 16) ? 'pointer' : 'default';
});

function tekstObv(x, y, s, size, col, obv) {
  cx.font = `${size}px ${FONT}`; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
  if (obv) { cx.lineWidth = size / 3.5; cx.strokeStyle = obv; cx.lineJoin = 'round'; cx.strokeText(s, x, y); }
  cx.fillStyle = col; cx.fillText(s, x, y);
}
function bulbashka(x, y, s) {
  cx.font = `6px ${FONT}`;
  const slova = s.split(' '); const ryad = []; let cur = '';
  for (const w of slova) { const t = cur ? cur + ' ' + w : w; if (cx.measureText(t).width > 74 && cur) { ryad.push(cur); cur = w; } else cur = t; }
  if (cur) ryad.push(cur);
  const w = Math.ceil(Math.max(...ryad.map(r => cx.measureText(r).width))) + 10, h = ryad.length * 8 + 6;
  const bx = Math.round(x - w / 2), by = Math.round(y - h - 5);
  cx.fillStyle = '#1d2238'; cx.fillRect(bx - 1, by, w + 2, h); cx.fillRect(bx, by - 1, w, h + 2);
  cx.fillStyle = '#fffdf3'; cx.fillRect(bx, by, w, h);
  cx.fillStyle = '#1d2238'; cx.fillRect(Math.round(x) - 3, by + h, 7, 1); cx.fillRect(Math.round(x) - 2, by + h + 1, 5, 1); cx.fillRect(Math.round(x) - 1, by + h + 2, 3, 2);
  cx.fillStyle = '#fffdf3'; cx.fillRect(Math.round(x) - 2, by + h - 1, 5, 1); cx.fillRect(Math.round(x) - 1, by + h, 3, 1); cx.fillRect(Math.round(x), by + h + 1, 1, 1);
  cx.fillStyle = '#1d2238'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
  ryad.forEach((r, i) => cx.fillText(r, x, by + 8 + i * 8));
}
function klavisha(x, y, s) {
  cx.font = `5px ${FONT}`;
  const w = Math.ceil(cx.measureText(s).width) + 8, bx = Math.round(x - w / 2), by = Math.round(y);
  cx.fillStyle = '#2a1a05'; cx.fillRect(bx - 1, by - 1, w + 2, 11);
  cx.fillStyle = '#c99a1a'; cx.fillRect(bx, by, w, 9);
  cx.fillStyle = '#ffd23f'; cx.fillRect(bx, by, w, 7);
  cx.fillStyle = '#2a1a05'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic'; cx.fillText(s, x, by + 5.5);
}

function malyuvaty() {
  const zz = Z * zum, k = zz * DPR;
  cx.setTransform(1, 0, 0, 1, 0, 0);
  cx.fillStyle = kolS(KOL.fon, sezX(camX)); cx.fillRect(0, 0, cv.width, cv.height);
  const ox = Math.round(cv.width / 2 - camX * k), oy = Math.round(cv.height / 2 - camY * k);
  cx.setTransform(k, 0, 0, k, ox, oy);
  cx.imageSmoothingEnabled = false;
  cx.drawImage(zemlya, 0, 0);
  for (const s of slidy) { cx.fillStyle = `rgba(96,114,150,${(0.7 * (1 - s.t / 9)).toFixed(3)})`; cx.fillRect(s.x, s.y, 2, 1); cx.fillRect(s.x, s.y - 1, 1, 1); }

  const n = nastupnyi();
  const hra = pochato && rezhym === 'hra';
  const bl = hra ? blyzko() : 0;
  const dyn = [];
  for (let v = 1; v <= K; v++) {
    const [vx, vy] = VUZLY[v], m = ROZ[v].m;
    const tsya = anim && anim.v === v && rezhym !== 'hra';
    const vidk = !!stan.buv[v] || (tsya && (rezhym !== 'pirn' || anim.t > 0.2));
    dyn.push({
      y: vy, d: () => {
        if (hra && v === n) {
          const pl = 0.5 + 0.5 * Math.sin(chas * 4);
          cx.strokeStyle = `rgba(255,214,90,${0.45 + pl * 0.4})`; cx.lineWidth = 1;
          cx.beginPath(); cx.ellipse(vx, vy, 13 + pl * 2, 5.5 + pl, 0, 0, 6.29); cx.stroke();
          if (bl !== v) {
            const ay = Math.round(vy - 17 - pl * 3);
            cx.fillStyle = '#ffd23f'; cx.fillRect(vx - 3, ay, 7, 1); cx.fillRect(vx - 2, ay + 1, 5, 1); cx.fillRect(vx - 1, ay + 2, 3, 1); cx.fillRect(vx, ay + 3, 1, 1);
          }
        }
        const tr = tsya && rezhym === 'pirn' && anim.t > 0.45 ? Math.round(Math.sin(chas * 70)) : 0;
        cx.drawImage(vidk ? SPR.skrynyaV : SPR.skrynya, vx - 6 + tr, vy - 8);
        tekstObv(vx, vy + 9, MIS_K[L()][m], 5, stan.buv[v] ? '#2b7a44' : '#4a5468', 'rgba(240,244,250,.9)');
        if (bl === v) klavisha(vx, Math.round(vy - 22 - Math.abs(Math.sin(chas * 3)) * 2), DOTYK ? tx().pirn : tx().klav);
      }
    });
  }
  {
    const [gx0, gy0] = VUZLY[GIFT];
    dyn.push({
      y: gy0, d: () => {
        const pl = 0.5 + 0.5 * Math.sin(chas * 2.5);
        cx.strokeStyle = `rgba(255,200,210,${0.35 + pl * 0.35})`; cx.lineWidth = 1;
        cx.beginPath(); cx.ellipse(gx0, gy0, 20 + pl * 3, 9 + pl * 1.5, 0, 0, 6.29); cx.stroke();
        cx.beginPath(); cx.ellipse(gx0, gy0, 27 + pl * 3, 12 + pl * 1.5, 0, 0, 6.29); cx.stroke();
        cx.drawImage(SPR.podarunok, gx0 - 7, Math.round(gy0 - 14 - pl * 2));
        tekstObv(gx0, gy0 + 11, String(RIK + 1), 6, '#c42a35', 'rgba(255,255,255,.9)');
        if (bl === GIFT) klavisha(gx0, Math.round(gy0 - 30 - Math.abs(Math.sin(chas * 3)) * 2), DOTYK ? tx().pirn : tx().klav);
      }
    });
  }
  {
    const [sx, sy] = SIGN;
    dyn.push({
      y: sy, d: () => {
        cx.fillStyle = '#4a2d16'; cx.fillRect(sx - 1, sy - 16, 2, 16);
        cx.fillStyle = '#3a2210'; cx.fillRect(sx - 12, sy - 23, 24, 10);
        cx.fillStyle = '#8a5428'; cx.fillRect(sx - 11, sy - 22, 22, 8);
        if (zymaK(sezX(sx)) > 0.5) { cx.fillStyle = '#f4f7fb'; cx.fillRect(sx - 12, sy - 24, 24, 2); }
        tekstObv(sx, sy - 15.5, String(RIK), 6, '#fff3d0', null);
      }
    });
  }
  if (!stan.razom && rezhym !== 'vstup' && pochato) {
    const pl = 0.5 + 0.5 * Math.sin(chas * 3);
    dyn.push({
      y: MEET.y - 2, d: () => {
        cx.strokeStyle = `rgba(255,120,150,${0.35 + pl * 0.4})`; cx.lineWidth = 1;
        cx.beginPath(); cx.ellipse(MEET.x, MEET.y, 14 + pl * 2, 6 + pl, 0, 0, 6.29); cx.stroke();
        cx.save(); cx.translate(MEET.x, Math.round(MEET.y - 12 - pl * 2)); cx.scale(1.4, 1.4); cx.drawImage(SPR.sertse, -3.5, -3); cx.restore();
      }
    });
    const o = inshyi, h = insh(aktyv), arr = h === 'vin' ? (o.napr > 0 ? HLOP : HLOP_L) : (o.napr > 0 ? DIVCH : DIVCH_L), fo = o.ide ? 1 - kadr : 0;
    dyn.push({
      y: o.y + 0.5, d: () => {
        const px = Math.round(o.x), py = Math.round(o.y);
        cx.fillStyle = 'rgba(60,70,95,.25)'; cx.fillRect(px - 6, py - 1, 12, 2);
        cx.drawImage(arr[fo], px - 6, py - LH);
        if (rezhym === 'hra') tekstObv(px, py - LH - 3, imyaH(h), 4.5, '#5a6276', 'rgba(240,244,250,.75)');
      }
    });
  }
  const ps = paraStan();
  if (ps && !stan.razom) {
    const bob = ide || rezhym !== 'hra' ? 0 : (Math.sin(chas * 2.2) > 0.85 ? -1 : 0);
    dyn.push({
      y: ps.y + 0.5, d: () => {
        cx.save();
        cx.translate(Math.round(ps.x), Math.round(ps.y));
        const sx = Math.abs(ps.sx) < 0.08 ? 0.08 * Math.sign(ps.sx || 1) : ps.sx;
        cx.scale(ps.s * sx, ps.s);
        if (rezhym === 'hra') { cx.fillStyle = 'rgba(60,70,95,.25)'; cx.fillRect(-6, -1, 12, 2); }
        const f = ide ? kadr : 0, arr = aktyv === 'vin' ? (napr > 0 ? HLOP : HLOP_L) : (napr > 0 ? DIVCH : DIVCH_L);
        cx.drawImage(arr[f], -6, -LH + bob);
        cx.restore();
        if (rezhym === 'hra') {
          const px = Math.round(ps.x), py = Math.round(ps.y), ay = py - LH - 12 - Math.round(Math.abs(Math.sin(chas * 3)) * 2);
          tekstObv(px, py - LH - 3, imyaH(aktyv), 4.5, '#2a2f3d', 'rgba(240,244,250,.9)');
          cx.fillStyle = '#ffd23f'; cx.fillRect(px - 2, ay, 5, 1); cx.fillRect(px - 1, ay + 1, 3, 1); cx.fillRect(px, ay + 2, 1, 1);
        }
      }
    });
  }
  if (ps && stan.razom) {
    const bob = ide || rezhym !== 'hra' ? 0 : (Math.sin(chas * 2.2) > 0.85 ? -1 : 0);
    dyn.push({
      y: ps.y + 0.5, d: () => {
        cx.save();
        cx.translate(Math.round(ps.x), Math.round(ps.y));
        const sx = Math.abs(ps.sx) < 0.08 ? 0.08 * Math.sign(ps.sx || 1) : ps.sx;
        cx.scale(ps.s * sx, ps.s);
        if (rezhym === 'hra') { cx.fillStyle = 'rgba(60,70,95,.25)'; cx.fillRect(-13, -1, 26, 2); }
        const f1 = ide ? kadr : 0, f2 = ide ? 1 - kadr : 0;
        const hl = napr > 0 ? HLOP[f1] : HLOP_L[f1], dv = napr > 0 ? DIVCH[f2] : DIVCH_L[f2];
        const lx = napr > 0 ? -12 : 0, rx = napr > 0 ? 0 : -12;
        cx.drawImage(hl, lx, -LH + bob);
        cx.drawImage(dv, rx, -LH + bob);
        cx.restore();
        if (rezhym === 'hra') {
          const px = Math.round(ps.x), py = Math.round(ps.y);
          tekstObv(px, py - LH - 3, napr > 0 ? `${IM1}   ${IM2}` : `${IM2}   ${IM1}`, 4.5, '#2a2f3d', 'rgba(240,244,250,.85)');
        }
      }
    });
  }

  if (rezhym === 'vstup' && vstup) malyuvatyVstup(dyn);
  malyuvatyUlub(dyn, hra);
  const vse = STAT.concat(dyn).sort((a, b) => a.y - b.y);
  for (const o of vse) {
    if (o.d) o.d();
    else if (o.k) { const w = Math.round(o.s.width * o.k), h = Math.round(o.s.height * o.k); cx.drawImage(o.s, o.x - (w >> 1), o.y - h, w, h); }
    else cx.drawImage(o.s, o.x - (o.s.width >> 1), o.y - o.s.height);
  }

  for (const p of rakety) if (p.t >= 0) { cx.fillStyle = '#fff6c0'; cx.fillRect(Math.round(p.x), Math.round(p.y), 1, 2); cx.fillStyle = 'rgba(255,200,120,.5)'; cx.fillRect(Math.round(p.x), Math.round(p.y) + 2, 1, 2); }
  for (const p of iskry) { cx.globalAlpha = Math.min(1, p.z * 2); cx.fillStyle = p.c; const w = p.sal && p.z > 0.9 ? 2 : 1; cx.fillRect(Math.round(p.x), Math.round(p.y), w, w); }
  cx.globalAlpha = 1;

  cx.globalCompositeOperation = 'lighter';
  for (const [lx, ly] of LIHTARI) {
    const g = cx.createRadialGradient(lx, ly, 1, lx, ly, 38);
    g.addColorStop(0, 'rgba(255,205,120,.38)'); g.addColorStop(0.4, 'rgba(255,180,90,.12)'); g.addColorStop(1, 'rgba(255,170,80,0)');
    cx.fillStyle = g; cx.fillRect(lx - 38, ly - 38, 76, 76);
  }
  {
    const [gx0, gy0] = VUZLY[GIFT];
    const g = cx.createRadialGradient(gx0, gy0 - 8, 2, gx0, gy0 - 8, 45);
    g.addColorStop(0, 'rgba(255,150,170,.35)'); g.addColorStop(1, 'rgba(255,120,150,0)');
    cx.fillStyle = g; cx.fillRect(gx0 - 45, gy0 - 53, 90, 90);
  }
  if (rezhym === 'tele' && tele) {
    const t = tele.t;
    malyuvatyPromin(tele.x0, tele.y0, t < T_ZN ? Math.sin(Math.PI * t / T_ZN * 0.5 + 0.2) : 1 - obm((t - T_ZN) / 0.25));
    malyuvatyPromin(gx, gy, t < T_ZN + T_LIT - 0.25 ? 0 : t < T_ZN + T_LIT ? (t - T_ZN - T_LIT + 0.25) / 0.25 : 1 - obm((t - T_ZN - T_LIT) / T_ZN));
  }
  if (anim && (rezhym === 'pirn' || rezhym === 'vyn' || rezhym === 'vseredyni')) {
    const [vx, vy] = VUZLY[anim.v];
    const g = cx.createRadialGradient(vx, vy - 7, 1, vx, vy - 7, 26);
    g.addColorStop(0, 'rgba(255,225,130,.55)'); g.addColorStop(1, 'rgba(255,200,90,0)');
    cx.fillStyle = g; cx.fillRect(vx - 26, vy - 33, 52, 52);
  }
  cx.globalCompositeOperation = 'source-over';

  if (bulb && hra && !modalVidkr() && ps) bulbashka(ps.x, ps.y - LH - (stan.razom ? 6 : 14), bulb);

  cx.setTransform(1, 0, 0, 1, 0, 0);
  const sc = sezX(camX), sb = Math.min(5, Math.floor(sc)), sf = sc - sb;
  {
    const ti = Math.min(4, sb), tf = sc - ti, A = TINT[ti], B = TINT[ti + 1], m = j => A[j] + (B[j] - A[j]) * tf;
    if (m(3) > 0.004) { cx.fillStyle = `rgba(${m(0) | 0},${m(1) | 0},${m(2) | 0},${m(3).toFixed(3)})`; cx.fillRect(0, 0, cv.width, cv.height); }
  }
  const vg = cx.createRadialGradient(cv.width / 2, cv.height / 2, Math.min(cv.width, cv.height) * 0.3, cv.width / 2, cv.height / 2, Math.max(cv.width, cv.height) * 0.75);
  vg.addColorStop(0, 'rgba(12,14,30,0)'); vg.addColorStop(1, 'rgba(12,14,30,.62)');
  cx.fillStyle = vg; cx.fillRect(0, 0, cv.width, cv.height);
  const psn = Math.max(1, Math.round(Z * DPR * 0.7));
  for (const f of snig) {
    const typ = Math.min(5, f.u < sf ? sb + 1 : sb), X = Math.round(f.x * DPR), Y = Math.round(f.y * DPR);
    if (typ === 0 || typ === 5) { cx.fillStyle = 'rgba(255,255,255,.85)'; cx.fillRect(X, Y, psn * f.s, psn * f.s); }
    else if (typ === 4) { cx.fillStyle = 'rgba(180,200,230,.5)'; cx.fillRect(X, Y, Math.max(1, psn >> 1), psn * 4); }
    else if (typ === 3 || typ === 1) {
      if (f.u2 < (typ === 1 ? 0.3 : 0.4)) { const fl = Math.sin(chas * 3 + f.f) > 0; cx.fillStyle = (typ === 1 ? PELYUSTKY : LYSTKY)[f.c]; cx.fillRect(X, Y, fl ? psn * 2 : psn, fl ? psn : psn * 2); }
    } else if (f.u2 < 0.3) {
      const al = 0.2 + 0.8 * Math.max(0, Math.sin(chas * 2.3 + f.f * 5));
      cx.fillStyle = `rgba(235,255,150,${(al * 0.25).toFixed(2)})`; cx.fillRect(X - psn, Y - psn, psn * 3, psn * 3);
      cx.fillStyle = `rgba(240,255,170,${al.toFixed(2)})`; cx.fillRect(X, Y, psn, psn);
    }
  }

  if (hra && !modalVidkr()) {
    const [tX, tY] = tsilXY(n), sx = (tX - camX) * zz + W / 2, sy = (tY - 6 - camY) * zz + H / 2, mg = 46;
    if (sx < mg || sx > W - mg || sy < mg || sy > H - mg) {
      const ang = Math.atan2(sy - H / 2, sx - W / 2);
      const d = Math.min((W / 2 - mg) / Math.max(1e-6, Math.abs(Math.cos(ang))), (H / 2 - mg) / Math.max(1e-6, Math.abs(Math.sin(ang))));
      const s = DPR * (1 + 0.12 * Math.sin(chas * 6));
      cx.save();
      cx.translate((W / 2 + Math.cos(ang) * d) * DPR, (H / 2 + Math.sin(ang) * d) * DPR);
      cx.rotate(ang); cx.scale(s, s);
      cx.beginPath(); cx.moveTo(14, 0); cx.lineTo(-8, -11); cx.lineTo(-3, 0); cx.lineTo(-8, 11); cx.closePath();
      cx.lineWidth = 3; cx.lineJoin = 'round'; cx.strokeStyle = '#2a1a05'; cx.stroke();
      cx.fillStyle = '#ffd23f'; cx.fill();
      cx.restore();
    }
  }

  if (iris > 0 && anim) {
    const [vx, vy] = VUZLY[anim.v];
    const sx = ((vx - camX) * zz + W / 2) * DPR, sy = ((vy - 6 - camY) * zz + H / 2) * DPR;
    const R = Math.hypot(cv.width, cv.height) * Math.pow(1 - iris, 1.6);
    cx.fillStyle = '#06070d';
    cx.beginPath(); cx.rect(0, 0, cv.width, cv.height);
    if (R > 0.5) cx.arc(sx, sy, R, 0, Math.PI * 2);
    cx.fill('evenodd');
  }
}

let ostannii = performance.now();
function tsykl(tm) {
  const dt = Math.min(0.05, (tm - ostannii) / 1000); ostannii = tm; chas += dt;
  zbirT = Math.max(0, zbirT - dt);
  if (pochato && rezhym === 'hra' && !modalVidkr() && zbirT <= 0 && stan.razom) ruh(dt); else ide = false;
  onovytyHeroiv(dt);
  onovytyAnim(dt);
  onovytyVstup(dt);
  onovytyTele(dt);
  onovytyUlub(dt);
  onovytyRakety(dt);
  for (let i = slidy.length - 1; i >= 0; i--) if ((slidy[i].t += dt) > 9) slidy.splice(i, 1);
  if (pochato && (rezhym === 'hra' || rezhym === 'vstup')) {
    if (stan.razom && rezhym === 'hra') { if (ide) { slid1('p1', gx - 5, gy); slid1('p2', gx + 5, gy); } }
    else if (!stan.razom && rezhym === 'hra') { if (HERO.vin.ide) slid1('vin', HERO.vin.x, HERO.vin.y); if (HERO.vona.ide) slid1('vona', HERO.vona.x, HERO.vona.y); }
  }
  if (pochato && rezhym === 'hra' && stan.razom && (salT -= dt) <= 0) {
    salT = 2.4 + Math.random() * 1.2;
    if (nastupnyi() === GIFT) raketa(VUZLY[GIFT][0], VUZLY[GIFT][1] - 20);
  }
  let tgx = gx, tgy = gy - 10;
  if ((rezhym === 'pirn' || rezhym === 'vyn' || rezhym === 'vseredyni') && anim) { tgx = VUZLY[anim.v][0]; tgy = VUZLY[anim.v][1] - 6; }
  const zz = Z * zum, hw = W / (2 * zz), hh = H / (2 * zz);
  const cxx = SW < hw * 2 ? SW / 2 : Math.max(hw, Math.min(SW - hw, tgx));
  const cyy = SH < hh * 2 ? SH / 2 : Math.max(hh, Math.min(SH - hh, tgy));
  const shv = Math.min(1, dt * (rezhym === 'hra' ? 5 : 7));
  camX += (cxx - camX) * shv; camY += (cyy - camY) * shv;
  const sc = sezX(camX), sb = Math.min(5, Math.floor(sc)), sf = sc - sb;
  for (const f of snig) {
    const typ = Math.min(5, f.u < sf ? sb + 1 : sb);
    if (typ === 0 || typ === 5) { f.y += f.v * dt; f.x += Math.sin(chas + f.f) * 10 * dt; }
    else if (typ === 4) { f.y += (260 + f.v * 4) * dt; f.x -= 30 * dt; }
    else if (typ === 3 || typ === 1) { f.y += (14 + f.v * 0.6) * dt; f.x += (Math.sin(chas * 1.6 + f.f) * 24 + 8) * dt; }
    else { f.y += (Math.sin(chas * 0.8 + f.f * 3) * 9 - 3) * dt; f.x += Math.cos(chas * 0.6 + f.f * 2) * 11 * dt; }
    if (f.y > H) { f.y = -6; f.x = Math.random() * W; }
    if (f.y < -8) { f.y = H; f.x = Math.random() * W; }
    if (f.x > W) f.x -= W; if (f.x < 0) f.x += W;
  }
  malyuvaty();
  onovytyDii();
  requestAnimationFrame(tsykl);
}

const muz = $('#muz');
if (D.muzyka) { muz.src = D.muzyka; muz.volume = 0.5; $('#kn-muz').hidden = false; }
const DYNAMIK = ['...K.....', '..KK.....', 'KKKK.....', 'KKKK.....', 'KKKK.....', '..KK.....', '...K.....'];
const ZV_ON = sprite(DYNAMIK.map((r, i) => r.slice(0, 5) + ['.....', '..K..', '...K.', '.K.K.', '...K.', '..K..', '.....'][i].slice(0, 4)), { K: '#1d2238' });
const ZV_OFF = sprite(DYNAMIK.map((r, i) => r.slice(0, 5) + ['....', '....', '.K.K', '..K.', '.K.K', '....', '....'][i]), { K: '#1d2238' });
function onovytyZvuk() { $('#kn-zvuk').innerHTML = `<img src="${(stan.zv === false ? ZV_OFF : ZV_ON).toDataURL()}" alt="">`; $('#kn-zvuk').classList.toggle('vymk', stan.zv === false); }
$('#kn-zvuk').addEventListener('click', () => { stan.zv = stan.zv === false; zberegty(); onovytyZvuk(); zv('klik'); });
onovytyZvuk();
function onovytyMuz() { $('#kn-muz').classList.toggle('vymk', !stan.muz); }
$('#kn-muz').addEventListener('click', () => {
  stan.muz = !stan.muz; zberegty(); onovytyMuz();
  if (stan.muz) muz.play().catch(() => {}); else muz.pause();
});

function onovytyTeksty() {
  document.documentElement.lang = L() === 'en' ? 'en' : 'uk';
  document.title = `${IM2} ♥ ${IM1} · ${RIK}`;
  $('#nazva').innerHTML = `<span>${esc(IM2)}</span><img src="${SERTSE_URL}" alt="♥"><span>${esc(IM1)}</span>`;
  $('#pidzag').textContent = tx().pidzag;
  $('#kn-start').textContent = tx().pochaty;
  $('#zav').textContent = tx().zav(VSI.filter(s => !s.fk).length);
  $('#kn-mova').textContent = tx().mova; $('#kn-mova2').textContent = tx().mova;
  if (bulb) bulb = bulbTekst();
  onovytyPanel(); onovytyDii();
  if (!$('#misyats').hidden && vidkrM != null) malyuvatyMisyats();
  if (!$('#spogad').hidden && potS) malyuvatySpogad();
}
let bulbKey = 'pryvit';
function bulbTekst() {
  if (bulbKey === 'pryvit') return tx().pryvit;
  if (bulbKey === 'pryvitOkr') return tx().pryvitOkr(imyaH(aktyv));
  if (bulbKey === 'razom') return tx().razom;
  const n = nastupnyi();
  return n === GIFT ? tx().svitytsya : n === 0 ? tx().doZustr(imyaH(insh(aktyv))) : tx().dali(misN(ROZ[n].m));
}
const zminytyMovu = () => { stan.lang = L() === 'en' ? 'ua' : 'en'; zberegty(); onovytyTeksty(); };
$('#kn-mova').addEventListener('click', zminytyMovu);
$('#kn-mova2').addEventListener('click', zminytyMovu);

$('#kn-start').addEventListener('click', () => {
  if (pochato) return;
  pochato = true;
  pochatyVstup();
  if (document.activeElement) document.activeElement.blur();
  $('#zastavka').classList.add('znyk');
  setTimeout(() => { $('#zastavka').hidden = true; }, 700);
  $('#panel').hidden = false; $('#kn-mova').hidden = false; $('#kn-zvuk').hidden = false; audio();
  bulbKey = OKREMO ? 'pryvitOkr' : 'pryvit'; bulb = bulbTekst();
  onovytyPanel(); onovytyDii();
  if (D.muzyka && stan.muz) muz.play().catch(() => {});
});

let vidkrM = null, audioG = null;
function vidkrytyMisyats(v) {
  vidkrM = v;
  $('#dii').hidden = true;
  const md = ROZ[v].md;
  if (audioG) { audioG.pause(); audioG = null; }
  if (md.golosove) {
    audioG = new Audio(md.golosove);
    audioG.addEventListener('timeupdate', onovytyGolos);
    audioG.addEventListener('loadedmetadata', onovytyGolos);
    audioG.addEventListener('ended', () => { onovytyGolos(); if (D.muzyka && stan.muz) muz.volume = 0.5; });
  }
  malyuvatyMisyats();
  $('#misyats').hidden = false;
}
const fmtChas = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function onovytyGolos() {
  const g = $('#misyats .golos'); if (!g || !audioG) return;
  const d = audioG.duration || 0, c = audioG.currentTime || 0;
  const bary = g.querySelectorAll('.hvyli i'); const gr = d ? Math.round(c / d * bary.length) : 0;
  bary.forEach((b, i) => b.classList.toggle('gr', i < gr));
  g.querySelector('.chas').textContent = fmtChas(audioG.paused && !c ? d : c);
  g.querySelector('button').textContent = audioG.paused ? '▶' : '❚❚';
}
function malyuvatyMisyats() {
  const v = vidkrM, R = ROZ[v], m = R.m, md = R.md, arr = R.sp;
  const pershyi = (new Date(RIK, m, 1).getDay() + 6) % 7, dniv = dnivMis(m);
  const poDnyakh = {}; arr.forEach(s => (poDnyakh[s.den] = poDnyakh[s.den] || []).push(s));
  const vidv = arr.filter(s => stan.vidv[kl(s)]).length;
  let paraDen = stan['para' + v];
  if (!poDnyakh[paraDen]) paraDen = arr.length ? arr[0].den : 0;
  const r = rng(m + 31);
  const bary = Array.from({ length: 46 }, () => `<i style="height:${20 + Math.round(r() * 80)}%"></i>`).join('');
  let sitka = '';
  for (let i = 0; i < pershyi; i++) sitka += '<div class="den pust"></div>';
  for (let d = 1; d <= dniv; d++) {
    const dw = (pershyi + d - 1) % 7, vykh = dw >= 5 ? ' vykh' : '';
    const sp = poDnyakh[d];
    const para = d === paraDen ? `<img class="para${R.hto ? ' odyn' : ''}" src="${R.hto === 'vin' ? VIN_URL : R.hto === 'vona' ? VONA_URL : PARA_URL}" alt="">` : '';
    if (sp) {
      const nove = sp.some(s => !stan.vidv[kl(s)]);
      const s0 = sp[0];
      sitka += `<button class="den ye${vykh}" data-d="${d}"><span class="n">${d}</span>` +
        `<span class="mini${yeZag(s0) ? ' zag' : ''}" style="background-image:url('${esc(kartynka(s0))}')"></span>` +
        (nove ? '<i class="krapka"></i>' : '') + (sp.length > 1 ? `<b class="k">×${sp.length}</b>` : '') + para + '</button>';
    } else sitka += `<div class="den${vykh}"><span class="n">${d}</span>${para}</div>`;
  }
  if (!arr.length) sitka += `<p class="porozhn">${tx().porozhn}</p>`;
  $('#misyats').innerHTML = `<div class="bloknot" role="dialog" aria-modal="true">
    <div class="kiltsya">${'<i></i>'.repeat(7)}</div>
    <button class="hrest" data-zakr aria-label="Закрити">✕</button>
    <h2 class="mzag">${esc(misN(m))} <small>${RIK}${R.hto ? ' · ' + esc(imyaH(R.hto)) : ''}</small></h2>
    ${md.pidpys ? `<p class="mpidpys">${esc(md.pidpys)}</p>` : ''}
    ${md.golosove ? `<div class="golos"><button aria-label="Відтворити">▶</button><span class="gm">◂ ${tx().golos}</span><span class="hvyli">${bary}</span><span class="chas">0:00</span></div>` : ''}
    <div class="tyzhden">${TYZH[L()].map(d => `<span>${d}</span>`).join('')}</div>
    <div class="sitka">${sitka}</div>
    <div class="niz"><span>${tx().pereg(vidv, arr.length)}</span><button class="knopka" data-zakr>${tx().nakartu}</button></div>
  </div>`;
  onovytyGolos();
}
$('#misyats').addEventListener('click', e => {
  if (e.target === e.currentTarget || e.target.closest('[data-zakr]')) { zakrytyMisyats(); return; }
  if (e.target.closest('.golos button') && audioG) {
    if (audioG.paused) { audioG.play().catch(() => {}); if (D.muzyka) muz.volume = 0.12; }
    else { audioG.pause(); if (D.muzyka) muz.volume = 0.5; }
    onovytyGolos(); return;
  }
  const d = e.target.closest('.den.ye');
  if (d) {
    const den = +d.dataset.d;
    const sp = ROZ[vidkrM].sp, s = sp.find(x => x.den === den);
    if (s) vidkrytySpogad(sp, sp.indexOf(s));
  }
});
function zakrytyMisyats() {
  if (audioG) { audioG.pause(); audioG = null; if (D.muzyka) muz.volume = 0.5; }
  $('#misyats').hidden = true;
  const m = vidkrM;
  if (vidkrM != null) { stan.buv[vidkrM] = true; zberegty(); }
  vidkrM = null;
  if (m != null && rezhym === 'vseredyni') vynyrnuty(m);
  bulbKey = 'dali'; bulb = bulbTekst();
  onovytyPanel(); onovytyDii();
}

let potSpysok = [], potI = 0, potS = null;
function vidkrytySpogad(spysok, i) {
  potSpysok = spysok; potI = i; potS = spysok[i];
  stan.vidv[kl(potS)] = true; stan['para' + potS.r] = potS.den; zberegty();
  malyuvatySpogad();
  $('#spogad').hidden = false;
  if (vidkrM != null) malyuvatyMisyats();
}
function malyuvatySpogad() {
  const s = potS;
  const dw = new Date(RIK, s.m, s.den).getDay();
  const data = L() === 'en' ? `${MIS.en[s.m]} ${s.den}, ${DNI.en[dw]}` : `${s.den} ${MIS_R[s.m]}, ${DNI.ua[dw]}`;
  const media = s.video
    ? `<video src="${esc(s.video)}" ${s.poster ? `poster="${esc(s.poster)}"` : ''} controls playsinline autoplay></video>`
    : yeZag(s) ? `<img src="${esc(kartynka(s))}" class="zag" alt="">`
    // povne: true у dani.js — фото видно повністю, а порожнє місце заповнює розмита копія цього ж фото
    : s.povne ? `<img src="${esc(s.foto)}" class="fon" alt="" aria-hidden="true"><img src="${esc(s.foto)}" class="povne" alt="">`
    : `<img src="${esc(s.foto)}" alt="">`;
  const bagato = potSpysok.length > 1;
  $('#spogad').innerHTML = `<div class="polaroid" role="dialog" aria-modal="true">
    <div class="skotch"></div>
    <button class="hrest" data-zakr aria-label="Закрити">✕</button>
    <div class="foto">${media}${s.fn > 1 ? `<div class="kadry">${Array.from({ length: s.fn }, (_, k) => `<button data-fk="${k}" class="${k === s.fk ? 'akt' : ''}" aria-label="${k + 1}"></button>`).join('')}</div>` : ''}</div>
    <div class="tekst">
      <p class="ruk">${esc(s.tekst)}</p>
      <p class="data">${esc(data)}</p>
      ${bagato ? `<div class="strilky"><button data-kr="-1" ${potI === 0 ? 'disabled' : ''} aria-label="Назад">◂</button><button data-kr="1" ${potI === potSpysok.length - 1 ? 'disabled' : ''} aria-label="Далі">▸</button><span>${potI + 1} / ${potSpysok.length}</span></div>` : ''}
    </div>
  </div>`;
}
function zakrytySpogad() {
  const v = $('#spogad video'); if (v) v.pause();
  $('#spogad').hidden = true; potS = null;
}
function krokSpogad(k) {
  const j = potI + k;
  if (j < 0 || j >= potSpysok.length) return;
  const v = $('#spogad video'); if (v) v.pause();
  vidkrytySpogad(potSpysok, j);
}
$('#spogad').addEventListener('click', e => {
  if (e.target === e.currentTarget || e.target.closest('[data-zakr]')) { zakrytySpogad(); return; }
  const fkb = e.target.closest('[data-fk]');
  if (fkb && potS) { const j = potSpysok.findIndex(x => x.r === potS.r && x.i0 === potS.i0 && x.fk === +fkb.dataset.fk); if (j >= 0) krokSpogad(j - potI); return; }
  const b = e.target.closest('[data-kr]');
  if (b) krokSpogad(+b.dataset.kr);
});
let dotykX = null;
$('#spogad').addEventListener('touchstart', e => { dotykX = e.touches[0].clientX; }, { passive: true });
$('#spogad').addEventListener('touchend', e => {
  if (dotykX == null) return;
  const dx = e.changedTouches[0].clientX - dotykX; dotykX = null;
  if (Math.abs(dx) > 50 && !e.target.closest('video')) krokSpogad(dx < 0 ? 1 : -1);
});

addEventListener('keydown', e => {
  if (!$('#spogad').hidden) {
    if (e.key === 'Escape') zakrytySpogad();
    else if (e.key === 'ArrowRight') krokSpogad(1);
    else if (e.key === 'ArrowLeft') krokSpogad(-1);
  } else if (!$('#misyats').hidden) {
    if (e.key === 'Escape') zakrytyMisyats();
  } else if (!$('#fynal').hidden) {
    if (e.key === 'Escape') zakrytyFynal();
  } else if (!pochato && (e.key === 'Enter' || e.key === ' ')) {
    $('#kn-start').click();
  }
});

function vidkrytyFynal() {
  $('#dii').hidden = true; zv('fynal');
  const f = $('#fynal');
  const N = Math.max(30, Math.min(70, VSI.length));
  const spys = VSI.length ? Array.from({ length: N }, (_, i) => VSI[i % VSI.length]) : [];
  const sc = Math.min(W * 0.92, H * 0.86) / 34;
  const pw = Math.max(26, Math.round(sc * 3.3));
  const r = rng(99);
  f.style.setProperty('--w', pw + 'px');
  f.innerHTML = spys.map((s, i) => `<div class="mp" data-i="${i}"><img src="${esc(kartynka(s))}" class="${yeZag(s) ? 'zag' : ''}" alt=""></div>`).join('') +
    `<div class="fyn-tekst" style="--tw:${Math.round(sc * 15)}px"><h2>${esc((D.fynal && D.fynal.zagolovok) || '')}</h2><p>${esc((D.fynal && D.fynal.tekst) || '')}</p></div>` +
    `<div class="fyn-niz"><button class="knopka bila" data-dia="karta">${tx().nakartu}</button><button class="knopka" data-dia="znovu">${tx().spochatku}</button></div>`;
  f.hidden = false;
  const mps = [...f.querySelectorAll('.mp')];
  mps.forEach((el, i) => {
    const a = Math.PI * 2 * i / mps.length + Math.PI;
    const x0 = (r() - 0.5) * W * 1.6, y0 = (r() - 0.5) * H * 1.6;
    el.style.transform = `translate(calc(-50% + ${x0}px), calc(-50% + ${y0}px)) rotate(${(r() - 0.5) * 120}deg) scale(.4)`;
    el.dataset.tx = (16 * Math.pow(Math.sin(a), 3)) * sc;
    el.dataset.ty = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * sc - sc * 1.5;
    el.dataset.rot = (r() - 0.5) * 24;
    el.style.transitionDelay = (i * 0.05) + 's';
  });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    mps.forEach(el => {
      el.style.opacity = 1;
      el.style.transform = `translate(calc(-50% + ${el.dataset.tx}px), calc(-50% + ${el.dataset.ty}px)) rotate(${el.dataset.rot}deg)`;
    });
    f.querySelector('.fyn-tekst').classList.add('vydno');
    f.querySelector('.fyn-niz').classList.add('vydno');
  }));
  f.onclick = e => {
    const mp = e.target.closest('.mp');
    if (mp) { const s = spys[+mp.dataset.i], sp = ROZ[s.r].sp; vidkrytySpogad(sp, sp.indexOf(s)); return; }
    const b = e.target.closest('[data-dia]');
    if (!b) return;
    if (b.dataset.dia === 'karta') zakrytyFynal();
    else { stan.vidv = {}; stan.buv = {}; stan.tut = 0; stan.ul = {}; stan.ulPor = []; delete stan.ulNag; for (const k of Object.keys(stan)) if (k.startsWith('para')) delete stan[k]; zberegty(); location.reload(); }
  };
}
function zakrytyFynal() {
  $('#fynal').hidden = true; $('#fynal').innerHTML = '';
  if (rezhym === 'vseredyni') vynyrnuty(GIFT);
  bulbKey = 'dali'; bulb = tx().znovu;
  onovytyDii();
}

onovytyMuz();
onovytyTeksty();
if (document.fonts && document.fonts.load) document.fonts.load(`6px ${FONT}`).catch(() => {});
requestAnimationFrame(tsykl);
})();
