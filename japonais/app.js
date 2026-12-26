{
document.body.insertAdjacentHTML('afterbegin', DEFS);
const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const KEY = 'kon-hiragana-v1';
let S = {style: 0, eye: '#4a7fe0', sp: {}, mic: 0, name: '', hair: '#5b3a2e', lang: 'fr', snd: 1, ch: {}, k: {}, days: {}, art: {}, ink: 0, all: 0, round: null};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const TXT = {
  title: ['Le livre de Kon', 'Книга Кона'], album: ['Album', 'Альбом'], home: ['Accueil', 'Домой'],
  hello: ['Kon a besoin d\'aide !', 'Кону нужна помощь!'],
  intro: ['Tous les mots de son manga se sont envolés. Apprends les signes japonais avec lui, et le manga reviendra page après page.', 'Все слова из его манги улетели. Учи с ним японские знаки, и манга вернётся страница за страницей.'],
  yourname: ['Ton prénom', 'Твоё имя'], hair: ['Tes cheveux dans le manga', 'Твои волосы в манге'], start: ['Ouvrir le livre', 'Открыть книгу'],
  s0: ['Découvrir', 'Узнать'], s1: ['Jouer', 'Играть'], s2: ['Lire', 'Читать'],
  cont: ['Continuer', 'Продолжить'], page: ['Page', 'Страница'], review: ['Révision', 'Повторение'],
  reviewT: ['Kon a peur d\'oublier. On révise un peu ?', 'Кон боится забыть. Повторим немного?'],
  pages: ['Les pages du manga', 'Страницы манги'], fin: ['Le manga est complet !', 'Манга собрана!'], finT: ['Tu lis les hiragana. Révise de temps en temps pour ne rien perdre.', 'Ты читаешь хирагану. Повторяй иногда, чтобы ничего не забыть.'],
  write: ['À toi d\'écrire', 'Теперь напиши'], writeT: ['Écris avec le doigt, en partant du point rouge.', 'Пиши пальцем, начиная с красной точки.'], mem: ['Écris le signe', 'Напиши знак'],
  show: ['Montre-moi', 'Покажи'], next: ['Suivant', 'Дальше'], skip: ['Passer', 'Пропустить'], again: ['Encore une fois', 'Ещё раз'],
  words: ['Avec ces signes, tu sais déjà lire :', 'С этими знаками ты уже читаешь:'], tapw: ['Touche un mot pour l\'écouter.', 'Нажми на слово, чтобы услышать.'],
  qs: ['Quel signe entends-tu ?', 'Какой знак ты слышишь?'], qr: ['Comment se lit ce signe ?', 'Как читается этот знак?'], qrs: ['Quel signe se lit « {x} » ?', 'Какой знак читается «{x}»?'],
  qp: ['Comment <span style="white-space:nowrap">dit-on</span> « {x} » ?', 'Как сказать «{x}»?'], qw: ['Que veut dire ce mot ?', 'Что значит это слово?'], qb: ['Écris « {x} » avec les signes', 'Собери «{x}» из знаков'],
  says: ['se dit', 'читается'], rtl: ['Un vrai manga se lit de droite à gauche. Suis les numéros !', 'Настоящую мангу читают справа налево. Следи за номерами!'],
  whatsay: ['Que dit la bulle ? On veut dire :', 'Что в облачке? Нужно сказать:'], done0: ['Signes découverts !', 'Знаки открыты!'], done1: ['Bien joué !', 'Отлично!'], done2: ['Page retrouvée !', 'Страница найдена!'],
  d0: ['Maintenant, un petit jeu pour les retenir.', 'Теперь небольшая игра, чтобы их запомнить.'], d1: ['La page du manga est prête. Tu peux la lire !', 'Страница манги готова. Можно читать!'], d2: ['Tu viens de lire du vrai japonais.', 'Ты читаешь по-настоящему, по-японски.'], dr: ['Kon se souvient de tout, grâce à toi.', 'Кон всё помнит благодаря тебе.'],
  kana: ['Signes', 'Знаки'], wordsT: ['Mots', 'Слова'], manga: ['Manga', 'Манга'], dak: ['Avec deux petits traits ou un rond', 'С двумя чёрточками или кружком'],
  nowords: ['Les mots arrivent ici dès ta première leçon.', 'Слова появятся здесь после первого урока.'], nomanga: ['Chaque page retrouvée viendra se ranger ici.', 'Каждая найденная страница появится здесь.'],
  par: ['Pour les parents', 'Для родителей'], lk: ['signes bien connus', 'знаков знает хорошо'], ld: ['jours de jeu', 'дней занятий'], lm: ['minutes en tout', 'минут всего'], hard: ['Signes difficiles', 'Трудные знаки'],
  all: ['Ouvrir toutes les pages', 'Открыть все страницы'], reset: ['Tout effacer', 'Стереть всё'], sure: ['Effacer toute la progression ?', 'Стереть весь прогресс?'], yes: ['Oui, effacer', 'Да, стереть'], no: ['Annuler', 'Отмена'], studio: ['Atelier', 'Мастерская'], studioT: ['Choisis une encre et un mot, puis écris-le. Kon garde tes dessins.', 'Выбери чернила и слово, потом напиши его. Кон сохранит твои рисунки.'], mine: ['Mes dessins', 'Мои рисунки'], kept: ['Kon adore ! Ton dessin est gardé.', 'Кон в восторге! Рисунок сохранён.'], other: ['Un autre mot', 'Другое слово'], ink: ['Encre', 'Чернила'],
  qd: ['Écoute, puis dessine le signe', 'Послушай и нарисуй знак'], qv: ['Dessine le mot « {x} »', 'Нарисуй слово «{x}»'],
speak: ['Parler', 'Говорить'], speakT: ['Dis un mot en japonais. Kon t\'écoute et te donne des étoiles.', 'Скажи слово по-японски. Кон послушает и даст звёзды.'],
  tapmic: ['Écoute le mot, puis touche le micro et répète.', 'Послушай слово, нажми на микрофон и повтори.'], mic: ['Parler dans le micro', 'Говорить в микрофон'], hearing: ['Je t\'écoute…', 'Слушаю…'], think: ['Kon réfléchit…', 'Кон думает…'],
  g3: ['Parfait ! Kon a tout compris.', 'Отлично! Кон всё понял.'], g2: ['Presque ! Il manque un tout petit détail.', 'Почти! Не хватает самой мелочи.'], g2b: ['Kon a compris ! Redis-le encore plus clairement pour la 3e étoile.', 'Кон понял! Скажи ещё чётче, и будет третья звезда.'], g1: ['Bon début ! Regarde les signes en rouge.', 'Хорошее начало! Посмотри на красные знаки.'], g0: ['Kon a entendu autre chose. Écoute le mot et réessaie.', 'Кон услышал что-то другое. Послушай слово и попробуй ещё.'],
  heard: ['Kon a entendu', 'Кон услышал'], more: ['Tu as ajouté un son en trop.', 'Здесь есть лишний звук.'], tapred: ['Touche un signe rouge pour l\'écouter.', 'Нажми на красный знак, чтобы его послушать.'],
  cmp: ['Entendre ma voix', 'Послушать себя'], recs: ['Parle maintenant…', 'Говори…'], cmpT: ['D\'abord le modèle, puis toi.', 'Сначала образец, потом ты.'],
  askT: ['Un mot pour tes parents', 'Записка для родителей'], ask: ['Pour noter la prononciation, le jeu utilise la reconnaissance vocale du navigateur. La voix est envoyée à son éditeur (Google pour Chrome, Apple pour Safari), seulement quand on touche le micro. Le jeu ne garde aucun enregistrement.', 'Чтобы оценить произношение, игра использует распознавание речи браузера. Голос отправляется его разработчику (Google для Chrome, Apple для Safari), только когда нажат микрофон. Сама игра записи не хранит.'], agree: ['D\'accord', 'Хорошо'],
  e_perm: ['Le micro est bloqué. Autorise-le dans les réglages du navigateur pour ce site.', 'Микрофон заблокирован. Разреши его для этого сайта в настройках браузера.'], e_none: ['Kon n\'a rien entendu. Approche-toi et parle un peu plus fort.', 'Кон ничего не услышал. Подойди ближе и скажи погромче.'], e_net: ['La reconnaissance vocale a besoin d\'internet. Réessaie plus tard.', 'Распознаванию речи нужен интернет. Попробуй позже.'], e_sup: ['Ce navigateur ne sait pas noter la voix. Ouvre le jeu dans Chrome ou Safari. Tu peux quand même t\'écouter.', 'Этот браузер не умеет оценивать голос. Открой игру в Chrome или Safari. Но послушать себя можно.'],
  me: ['Mon héroïne', 'Моя героиня'], style: ['Sa coiffure', 'Причёска'], eyes: ['Ses yeux', 'Глаза'], ready: ['C\'est parti !', 'Готово!'],
  close: ['Fermer', 'Закрыть'],
  edit: ['Prénom et cheveux', 'Имя и волосы'], sndOn: ['Son activé', 'Звук включён'], sndOff: ['Son coupé', 'Звук выключен'], listen: ['Écouter', 'Слушать'],
  st: ['Commence au point rouge et suis la flèche.', 'Начни с красной точки и веди по стрелке.']
};
// French puts a non-breaking space before ! ? : and inside « »
const nb = s => s.replace(/ (?=[!?:»…])/g, '\u00a0').replace(/« /g, '«\u00a0');
const deep = o => { for (const k in o) if (typeof o[k] === 'string') o[k] = nb(o[k]); else if (o[k] && typeof o[k] === 'object') deep(o[k]); };
[TXT, KANA_ROWS, NOTES].forEach(deep); PAGES.forEach(p => { deep(p.t); p.p.forEach(q => { deep(q.c); q.b[2] = nb(q.b[2]); }); });
const li = () => S.lang === 'ru' ? 1 : 0, t = (k, x) => TXT[k][li()].replace('{x}', x);
const PRAISE = [['Oui !', 'Exact !', 'Bien vu !', 'Super !', 'Bravo !', 'C\'est ça !', 'Kon est épaté !', 'Quelle mémoire !'], ['Да!', 'Верно!', 'Точно!', 'Супер!', 'Браво!', 'Именно!', 'Кон в восторге!', 'Вот это память!']];
const OOPS = [['Presque. Regarde bien :', 'Pas grave, voici une astuce :', 'On réessaie ensemble :'], ['Почти. Посмотри внимательно:', 'Ничего страшного, вот подсказка:', 'Попробуем вместе:']];
let last = -1;
const pick = a => { let i; do i = Math.random() * a.length | 0; while (a.length > 1 && i === last); last = i; return a[i]; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

const KI = {}, WI = {};
KANA_ROWS.forEach((r, c) => r.forEach(k => KI[k[0]] = {k: k[0], rom: k[1], say: [k[2], k[3]], hint: [k[4], k[5]], c}));
WORD_ROWS.forEach((r, c) => r.forEach(w => WI[w[0]] = {k: w[0], tr: [w[2], w[3]], pic: w[4], c}));
const rom = k => k === 'を' ? 'o (wo)' : KI[k].rom;
const pic = n => `<svg viewBox="0 0 32 32" aria-hidden="true">${PICS[n]}</svg>`;
const SPK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9Z" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 9q2.500 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const MIC = `<svg viewBox="0 0 24 24" class="mic" aria-hidden="true"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/><path d="M5 11.5c0 9 14 9 14 0M12 18.5V22M8.5 22h7" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const MUTE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9Z" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.500 9.500l5 5M21.500 9.500l-5 5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></svg>`;

const dress = () => { const c = document.documentElement.style; c.setProperty('--hair', S.hair); c.setProperty('--eye', S.eye); HERO.style = S.style; };
// sound
const player = new Audio();
let ac;
const say = key => { if (!S.snd || !AUDIO[key]) return; player.src = 'data:audio/mpeg;base64,' + AUDIO[key]; player.play().catch(() => {}); };
function chime() {
  if (!S.snd) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    [784, 1175].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), T = ac.currentTime + i * .09; o.frequency.value = f; g.gain.setValueAtTime(.07, T); g.gain.exponentialRampToValueAtTime(.001, T + .25); o.connect(g).connect(ac.destination); o.start(T); o.stop(T + .26); });
  } catch {}
}
const spk = (key, small) => `<button class="play${small ? ' s' : ''}" data-say="${esc(key)}" aria-label="${t('listen')}">${SPK}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say); });

// progress. Box 0 to 5, each with a longer pause before the next review
const dayN = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const GAP = [0, 1, 2, 4, 8, 16];
const ks = k => S.k[k] || (S.k[k] = {b: 0, n: 0, bad: 0, due: dayN()});
function mark(k, ok) { const s = ks(k); s.n++; if (ok) s.b = Math.min(5, s.b + 1); else { s.bad++; s.b = Math.max(1, s.b - 1); } s.due = dayN() + (ok ? GAP[s.b] : 0); }
let tick = Date.now();
function spent() { const n = Date.now(), d = dayN(), s = Math.min(40, (n - tick) / 1000); tick = n; S.days[d] = Math.round((S.days[d] || 0) + s); }
const stg = c => S.ch[c] || [0, 0, 0];
const open = c => c === 0 || S.all || stg(c - 1)[2];
const current = () => { for (let c = 0; c < 11; c++) if (!stg(c)[2]) return c; return -1; };
const learned = () => Object.keys(KI).filter(k => stg(KI[k].c)[0]);
const due = () => learned().filter(k => ks(k).due <= dayN()).sort((a, b) => ks(a).b - ks(b).b);
function finish(c, i) { const a = [...stg(c)]; a[i] = 1; S.ch[c] = a; S.round = null; spent(); save(); }

const LOOK = ['きさち', 'ぬめの', 'ねれわ', 'るろ', 'はほけに', 'いりこに', 'しつんへ', 'おあを', 'うらえ', 'くへて', 'たなに', 'まもほ', 'すむ', 'かがや', 'ばぱは', 'さざ', 'ただ'];
function distract(k, n, pool) {
  const banned = k === 'お' ? 'を' : k === 'を' ? 'お' : '';
  pool = pool.filter(x => x !== k && x !== banned);
  const near = shuffle(pool.filter(x => LOOK.some(g => g.includes(k) && g.includes(x))));
  return [...new Set([...near.slice(0, 2), ...shuffle(pool)])].slice(0, n);
}

// drawing with the finger, stroke by stroke
const S_INK = 'stroke="#22305c" stroke-width="2.4"';
const NS = 'http://www.w3.org/2000/svg';
const mk = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
const sample = (p, n = 24) => { const l = p.getTotalLength(); return Array.from({length: n}, (_, i) => { const q = p.getPointAtLength(l * i / (n - 1)); return [q.x, q.y]; }); };
function resample(P, n = 24) {
  const d = [0]; for (let i = 1; i < P.length; i++) d.push(d[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = d[d.length - 1]; let j = 1;
  return Array.from({length: n}, (_, i) => { const x = L * i / (n - 1); while (j < P.length - 1 && d[j] < x) j++; const f = (x - d[j - 1]) / ((d[j] - d[j - 1]) || 1); return [P[j - 1][0] + (P[j][0] - P[j - 1][0]) * f, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * f]; });
}
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
function animate(svg, k) {
  svg.innerHTML = ''; const id = svg._run = {}; let at = 250;
  STROKES[k].forEach(d => svg.append(mk('path', {d, stroke: '#d3e3f6'})));
  STROKES[k].forEach(d => {
    const p = mk('path', {d, stroke: INK}); svg.append(p); if (still) return;
    const l = p.getTotalLength(), T = 250 + l * 7; p.style.strokeDasharray = `${l} 400`; p.style.strokeDashoffset = l; p.style.visibility = 'hidden';
    setTimeout(() => { if (svg._run !== id) return; p.style.visibility = ''; p.style.transition = `stroke-dashoffset ${T}ms linear`; p.getBoundingClientRect(); p.style.strokeDashoffset = 0; }, at);
    at += T + 160;
  });
  return at;
}
// inks. The last one changes colour with every stroke
const INKS = ['#22305c', '#e23f60', '#2f7fd0', '#1f8a63', '#8a4fd0', 'rainbow'], BOW = ['#e23f60', '#f08a24', '#1f8a63', '#2f7fd0', '#8a4fd0', '#d6489b'];
const inkOf = (i, k = S.ink) => INKS[k] === 'rainbow' ? BOW[i % 6] : INKS[k] || INK;
// smooth line through the points of a finger stroke
const line2d = P => { let d = `M${P[0]}`; for (let i = 1; i < P.length - 1; i++) d += `Q${P[i]} ${(P[i][0] + P[i + 1][0]) / 2} ${(P[i][1] + P[i + 1][1]) / 2}`; return d + `L${P[P.length - 1]}`; };
const inkRow = () => `<div class="row mid" style="gap:5px" role="group" aria-label="${t('ink')}">${INKS.map((c, i) => `<button class="sw ink" data-ink="${i}" aria-label="${t('ink')} ${i + 1}" aria-pressed="${i === S.ink}" style="background:${c === 'rainbow' ? `conic-gradient(${BOW},${BOW[0]})` : c}"></button>`).join('')}</div>`;
const inkBind = () => app.querySelectorAll('[data-ink]').forEach(b => b.onclick = () => { S.ink = +b.dataset.ink; save(); app.querySelectorAll('[data-ink]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
// a whole word, one sign after another. art = one list of strokes per sign
function writer(word, o) {
  const ch = [...word], art = [], sl = app.querySelectorAll('.slots span'); let T;
  const step = () => {
    sl.forEach((e, i) => { e.className = i < art.length ? 'f' : i === art.length ? 'cur' : ''; if (art[i]) e.innerHTML = mini(art[i], S.ink); });
    if (art.length === ch.length) return o.done(art);
    const k = ch[art.length]; T = tracer($('#pad'), k, {blank: o.blank, miss: o.miss, done: (e, own) => { say('l:' + k); art.push(own); setTimeout(() => { if ($('#pad')) step(); }, art.length === ch.length ? 100 : 650); }});
  };
  step(); return {demo: () => T.demo()};
}
const mini = (a, ink) => `<svg viewBox="0 0 109 109" class="mini">${a.map((p, i) => `<path d="${line2d(p)}" stroke="${inkOf(i, ink)}"/>`).join('')}</svg>`;
function tracer(svg, k, o) {
  let n = 0, miss = 0, errs = 0, pts = null, line, busy = 0; const own = [];
  const paths = STROKES[k];
  function draw() {
    svg._run = null; svg.innerHTML = '';
    paths.forEach((d, i) => { if (i < n) svg.append(mk('path', {d: line2d(own[i]), stroke: inkOf(i)})); else if (!o.blank || miss > 1) svg.append(mk('path', {d, stroke: '#d3e3f6'})); });
    if (n < paths.length && (!o.blank || miss > 0)) {
      const g = mk('path', {d: paths[n], stroke: '#8cc3f5'}); svg.append(g); const s = sample(g, 30), a = s[0], b = s[29], c = s[26], an = Math.atan2(b[1] - c[1], b[0] - c[0]);
      svg.append(mk('path', {d: `M${b[0] - Math.cos(an - .6) * 8} ${b[1] - Math.sin(an - .6) * 8}L${b[0]} ${b[1]}L${b[0] - Math.cos(an + .6) * 8} ${b[1] - Math.sin(an + .6) * 8}`, stroke: '#2f7fd0', style: 'stroke-width:2.5'}));
      svg.append(mk('circle', {cx: a[0], cy: a[1], r: 5, fill: '#e23f60', stroke: '#fff', 'stroke-width': 1.5}));
    }
  }
  const pt = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 109, (e.clientY - r.top) / r.height * 109]; };
  svg.onpointerdown = e => { if (busy || n >= paths.length) return; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch {} pts = [pt(e)]; line = mk('path', {stroke: inkOf(n), d: ''}); svg.append(line); };
  svg.onpointermove = e => { if (!pts) return; const p = pt(e); if (dist(p, pts[pts.length - 1]) > .8) { pts.push(p); line.setAttribute('d', 'M' + pts.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')); } };
  svg.onpointercancel = () => { pts = null; draw(); };
  svg.onpointerup = () => {
    if (!pts) return; const P = pts; pts = null; if (P.length < 3) return draw();
    const ref = mk('path', {d: paths[n]}); svg.append(ref); const R = sample(ref), U = resample(P), e = 1 + Math.min(miss, 4) * .3;
    const mean = R.reduce((s, q, i) => s + dist(q, U[i]), 0) / 24;
    const ok = mean < 14 * e && dist(R[0], U[0]) < 20 * e && dist(R[23], U[23]) < 22 * e;
    if (ok) { own.push(U.map(q => q.map(v => Math.round(v)))); n++; miss = 0; draw(); if (n === paths.length) o.done(errs, own); }
    else { miss++; errs++; draw(); svg.classList.remove('shake'); svg.getBoundingClientRect(); svg.classList.add('shake'); o.miss && o.miss(); }
  };
  draw();
  return {demo() { busy = 1; const T = animate(svg, k); setTimeout(() => { if (svg.isConnected) { busy = 0; miss = Math.max(miss, 1); draw(); } }, still ? 1200 : T + 300); }};
}
const pad = `<svg class="pad" id="pad" viewBox="0 0 109 109" aria-label="kana"></svg>`;

// screens
let view = 'home', timer;
function go(v, f) { clearTimeout(timer); if (hearing) try { hearing.abort(); } catch {} spent(); view = v; document.documentElement.lang = S.lang; dress(); header(); f(); window.scrollTo(0, 0); const h = '#' + v; if (location.hash !== h) history.pushState(null, '', h); }
window.addEventListener('popstate', () => { if (!S.name) return; const h = location.hash.slice(1); if (h === 'album') go('album', album); else if (view !== 'home') { view = 'home'; clearTimeout(timer); header(); home(); } });
function header() {
  $('#ttl').textContent = document.title = t('title');
  $('#tools').innerHTML = (S.name ? `<button class="small" id="nav">${view === 'home' ? t('album') : t('home')}</button>` : '') + `<button class="small" id="lang" aria-label="Français / Русский">${S.lang === 'ru' ? 'FR' : 'RU'}</button><button class="small icon" id="snd" aria-label="${S.snd ? t('sndOn') : t('sndOff')}">${S.snd ? SPK : MUTE}</button>`;
  if (S.name) $('#nav').onclick = () => view === 'home' ? go('album', album) : go('home', home);
  $('#lang').onclick = () => { S.lang = S.lang === 'ru' ? 'fr' : 'ru'; save(); redraw(); };
  $('#snd').onclick = () => { S.snd = S.snd ? 0 : 1; if (!S.snd) player.pause(); save(); header(); };
}
let again = null; // redraws the current activity after a language change
function redraw() { document.documentElement.lang = S.lang; header(); if (!S.name) return setup(); if (view === 'home') home(); else if (view === 'album') album(); else if (again) again(); }

const HAIR = ['#5b3a2e', '#2b2b45', '#e0a84a', '#c4572f', '#f08bb0', '#6b8fe8'];
const EYES = ['#4a7fe0', '#3fa06a', '#9a6238', '#8a5fd0', '#d6517f'];
function setup() {
  dress(); const first = !S.name, portrait = () => `<svg viewBox="-75 -50 150 118" preserveAspectRatio="xMidYMin slice">${`<rect x="-150" y="-60" width="300" height="200" fill="#cfe6ff"/><rect x="-150" y="-60" width="300" height="200" fill="url(#tone)" opacity=".5"/>`}${girl('ok')}</svg>`;
  app.innerHTML = `<section class="box hero"><div class="por" id="por">${portrait()}</div><div class="go"><h2>${first ? t('hello') : t('me')}</h2>${first ? `<p>${t('intro')}</p>` : ''}
  <label for="nm"><b>${t('yourname')}</b></label><input type="text" id="nm" maxlength="14" autocomplete="off" value="${esc(S.name || S.draft || '')}">
  <b>${t('style')}</b><div class="row">${[0, 1, 2].map(i => { HERO.style = i; const g = `<button class="sty" data-st="${i}" aria-label="${t('style')} ${i + 1}" aria-pressed="${i === S.style}"><svg viewBox="-50 -48 100 100">${girl('ok')}</svg></button>`; HERO.style = S.style; return g; }).join('')}</div>
  <b>${t('hair')}</b><div class="row" style="gap:6px">${HAIR.map((h, i) => `<button class="sw ink" data-h="${h}" style="background:${h}" aria-label="${t('hair')} ${i + 1}" aria-pressed="${h === S.hair}"></button>`).join('')}</div>
  <b>${t('eyes')}</b><div class="row" style="gap:6px">${EYES.map((h, i) => `<button class="sw ink" data-e="${h}" style="background:${h}" aria-label="${t('eyes')} ${i + 1}" aria-pressed="${h === S.eye}"></button>`).join('')}</div>
  <button class="btn" id="ok">${first ? t('start') : t('ready')}</button></div></section>`;
  $('#nm').oninput = e => S.draft = e.target.value;
  const group = (attr, set) => app.querySelectorAll(`[data-${attr}]`).forEach(b => b.onclick = () => { set(b.dataset[attr]); dress(); $('#por').innerHTML = portrait(); app.querySelectorAll(`[data-${attr}]`).forEach(x => x.setAttribute('aria-pressed', x === b)); if (!first) save(); });
  group('st', v => S.style = +v); group('h', v => S.hair = v); group('e', v => S.eye = v);
  $('#ok').onclick = () => { S.name = $('#nm').value.trim() || S.name || (li() ? 'Хана' : 'Hana'); delete S.draft; save(); go('home', home); };
}
const fill = s => esc(s).replace(/\{n\}/g, esc(S.name));

function home() {
  const c = current(), h = new Date().getHours(), d = due(), R = S.round;
  const g = h < 11 ? 'おはよう！' : h < 18 ? 'こんにちは！' : 'こんばんは！';
  const scene = c < 0 ? 'clap' : PAGES[c].p[0].s;
  const hero = `<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice">${h >= 18 || h < 6 ? night + tiny(26) : bg('#cfe6ff') + cloud(40, 34, .8) + cloud(268, 60, .7)}<path d="M-5 122Q80 104 160 120T315 116V160H-5Z" fill="${h >= 18 || h < 6 ? '#8fb0ea' : '#fff'}" ${S_INK}/>${at(196, 78, .95, girl('happy', {pose: 'up'}))}${at(112, 92, .9, kon('happy', {arm: 1}))}${bubble([0, 0, 0, 0, 110, 25, 112, 62], g, 300)}</svg>`;
  let box;
  if (c >= 0) {
    const s = stg(c), n = s.indexOf(0);
    box = `<h2>${t('page')} ${c + 1} : ${esc(PAGES[c].t[li()])}</h2><p class="jp" style="font-size:30px;letter-spacing:.12em">${KANA_ROWS[c].map(k => k[0]).join('')}</p><div class="steps">${[0, 1, 2].map(i => `<button data-c="${c}" data-s="${i}" class="${s[i] ? 'done' : i === n ? 'now' : ''}" ${i > n && !S.all ? 'disabled' : ''}>${t('s' + i)}</button>`).join('')}</div><button class="btn" data-c="${c}" data-s="${n}">${t('cont')}</button>`;
  } else box = `<h2>${t('fin')}</h2><p>${t('finT')}</p><button class="btn" id="rev2">${t('review')}</button>`;
  const rev = c >= 0 && d.length >= 5 && learned().length > 5 ? `<section class="box row" style="margin-top:12px;justify-content:space-between"><p style="flex:1 1 200px">${t('reviewT')}</p><button class="btn alt" id="rev">${t('review')}</button></section>` : '';
  const atl = `<section class="box row" style="margin-top:12px">${learned().length ? `<button class="btn alt grow" id="spk">${MIC} ${t('speak')}</button><button class="btn alt grow" id="atl">${t('studio')}</button>` : ''}<button class="btn alt grow" id="me">${t('me')}</button></section>`;
  app.innerHTML = `<section class="box hero">${hero}<div class="go">${box}</div></section>${rev}${atl}<div class="sec"><h2>${t('pages')}</h2></div><div class="chs">${PAGES.map((p, i) => open(i)
    ? `<button class="ch" data-open="${i}"><span class="pic">${stg(i)[2] ? `<svg viewBox="0 0 300 150">${SCENES[p.p[0].s]()}</svg>` : `<span class="jp" style="font-size:40px">${KANA_ROWS[i][0][0]}</span>`}</span><b>${i + 1}. ${esc(p.t[li()])}</b><span class="jp">${KANA_ROWS[i].map(k => k[0]).join('')}</span></button>`
    : `<div class="ch lock"><span class="pic"><span>？</span></span><b>${t('page')} ${i + 1}</b><span class="jp">${KANA_ROWS[i].map(k => k[0]).join('')}</span></div>`).join('')}</div>`;
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => stage(+b.dataset.c, +b.dataset.s));
  app.querySelectorAll('[data-open]').forEach(b => b.onclick = () => chapter(+b.dataset.open));
  const r = $('#rev') || $('#rev2'); if (r) r.onclick = review; $('#me').onclick = () => go('heroine', () => { again = setup; setup(); }); if ($('#spk')) $('#spk').onclick = () => go('parler', () => speak()); if ($('#atl')) $('#atl').onclick = () => go('atelier', () => studio());
}
function chapter(c) {
  const s = stg(c); let n = s.indexOf(0); if (n < 0) n = 3;
  dlg.innerHTML = `<h2>${c + 1}. ${esc(PAGES[c].t[li()])}</h2><p class="jp" style="font-size:34px;letter-spacing:.1em">${KANA_ROWS[c].map(k => k[0]).join('')}</p><div class="steps" style="grid-template-columns:1fr;margin:12px 0">${[0, 1, 2].map(i => `<button data-s="${i}" class="${s[i] ? 'done' : i === n ? 'now' : ''}" ${i > n && !S.all ? 'disabled' : ''}>${t('s' + i)}</button>`).join('')}</div><button class="small" id="x">${t('close')}</button>`;
  dlg.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { dlg.close(); stage(c, +b.dataset.s); }); $('#x').onclick = () => dlg.close(); dlg.showModal();
}
const stage = (c, i) => i === 0 ? go('lecon', () => learn(c, 0)) : i === 1 ? go('jeu', () => { const r = S.round; if (r && r.c === c) quiz(r); else quiz(newRound(c)); }) : go('manga', () => read(c));
const bar = p => `<div class="bar"><div role="progressbar" aria-valuenow="${Math.round(p * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p * 100}%"></i></div></div>`;
const konSay = (mood, h) => `<div class="fb"><svg viewBox="-46 -46 112 104">${kon(mood)}</svg><div class="say" aria-live="polite"${h ? '' : ' hidden'}>${h}</div></div>`;

// 1. discover: see it, hear it, trace it
function learn(c, i) {
  again = () => learn(c, i); const row = KANA_ROWS[c], N = row.length * 2 + 1;
  if (i === N - 1) {
    app.innerHTML = `<div class="act">${bar(1)}<section class="box card"><h2>${t('words')}</h2><p class="dim">${t('tapw')}</p>${wordList(WORD_ROWS[c])}<button class="btn" id="n" style="margin-top:auto">${t('next')}</button></section></div>`;
    $('#n').onclick = () => { finish(c, 0); done(c, 0); }; return;
  }
  const k = KI[row[i >> 1][0]], ex = WORD_ROWS.flat().find(w => w[0] === ANCHOR[k.k]);
  if (i % 2 === 0) {
    app.innerHTML = `<div class="act">${bar(i / N)}<section class="box card"><div class="duo">${pad}<div class="row mid">${spk(k.k, 1)}<h2><span style="font-size:34px">${rom(k.k)}</span></h2><span class="dim">${t('says')} « ${esc(k.say[li()])} »</span></div></div>
     <p class="hint">${esc(k.hint[li()])}</p>${NOTES_K[k.k] ? `<p class="dim">${NOTES_K[k.k][li()]}</p>` : ''}${ex ? `<button class="small row mid" style="align-self:center" data-say="${ex[0]}"><span style="width:34px;height:34px">${pic(ex[4])}</span><span class="jp" style="font-size:22px">${ex[0].replace(k.k, `<span style="color:var(--red)">${k.k}</span>`)}</span> ${esc(ex[2 + li()])}</button>` : ''}
     <div class="row mid" style="margin-top:auto"><button class="btn alt" id="a">${t('again')}</button><button class="btn" id="n">${t('write')}</button></div></section></div>`;
    animate($('#pad'), k.k); say(k.k); $('#a').onclick = () => { animate($('#pad'), k.k); say(k.k); };
  } else {
    app.innerHTML = `<div class="act">${bar(i / N)}<section class="box card"><h2>${t('write')} : ${rom(k.k)}</h2>${inkRow()}${pad}<div id="fb">${konSay('ok', t('writeT'))}</div><div class="row mid" style="margin-top:auto"><button class="btn alt" id="a">${t('show')}</button><button class="btn" id="n">${t('skip')}</button></div></section></div>`;
    const T = tracer($('#pad'), k.k, {miss: () => $('#fb').innerHTML = konSay('ok', t('st')), done: () => { chime(); say('l:' + k.k); $('#fb').innerHTML = konSay('happy', pick(PRAISE[li()])); $('#n').textContent = t('next'); $('#a').hidden = true; }});
    inkBind(); $('#a').onclick = () => T.demo();
  }
  $('#n').onclick = () => { spent(); save(); learn(c, i + 1); window.scrollTo(0, 0); };
}
const NOTES_K = {'は': ['Entre deux mots, は se lit aussi « wa ».', 'Между словами は читается ещё и как «ва».'], 'を': ['Il s\'écrit « wo » mais se prononce comme お.', 'Пишется «wo», но читается как お.'], 'し': ['Entre « chi » et « si », tout doux.', 'Мягкое «си», почти «щи».'], 'ら': ['Un « r » léger : la langue touche juste derrière les dents.', 'Лёгкое «р»: язык один раз касается нёба.'], 'が': ['Les deux petits traits changent toute la rangée : か が, き ぎ, く ぐ…', 'Две чёрточки меняют весь ряд: か が, き ぎ, く ぐ…']};
const wordList = a => `<div class="wl">${a.map(w => `<button data-say="${w[0]}">${pic(w[4])}<span class="jp">${w[0]}</span>${esc(w[2 + li()])}</button>`).join('')}</div>${a.filter(w => NOTES[w[0]]).map(w => `<p class="dim" style="text-align:start"><span class="jp" style="color:var(--ink)">${w[0]}</span> : ${NOTES[w[0]][li()]}</p>`).join('')}`;

// 2. play
function newRound(c) {
  const cur = KANA_ROWS[c].map(k => k[0]), old = learned().filter(k => KI[k].c < c).sort((a, b) => ks(a).b - ks(b).b || Math.random() - .5).slice(0, 2);
  const ws = shuffle(WORD_ROWS[c].map(w => w[0])), long = ws.filter(w => w.length > 1), q = [];
  shuffle(cur).forEach((k, i) => q.push([k === 'を' ? 'r' : 'rdrdt'[i % 5], k]));
  old.forEach((k, i) => q.push([i % 2 && k !== 'を' ? 's' : 'r', k]));
  q.push(['p', ws[0]], ['b', long.find(w => w !== ws[0])], ['w', ws.find((w, i) => i && w !== long.find(x => x !== ws[0]))], ['v', long.filter(w => w.length <= 3 && w !== ws[0])[0] || long[0]]);
  if (S.mic && Rec) q.push(['o', long[0]]);
  return S.round = {c, q, i: 0, max: q.length};
}
function review() {
  const L = learned(), D = due(), pool = [...D, ...shuffle(L.filter(k => !D.includes(k)))].slice(0, 8), W = shuffle(Object.keys(WI).filter(w => w.length > 1 && stg(WI[w].c)[0])).slice(0, 3);
  const q = [...pool.map((k, i) => ['rdst'[i % 4].replace(/[ds]/, x => k === 'を' ? 'r' : x), k]), ...W.map((w, i) => ['pvw'[i], w])];
  if (q.length) go('jeu', () => quiz(S.round = {c: -1, q: shuffle(q), i: 0, max: q.length}));
}
function quiz(R) {
  again = () => quiz(R); save(); clearTimeout(timer);
  if (R.i >= R.q.length) { if (R.c >= 0) finish(R.c, 1); else { S.round = null; spent(); save(); } return done(R.c, 1); }
  let [m, k] = R.q[R.i], first = true, over = false;
  if (!S.snd) m = m === 's' ? 'x' : m === 'd' ? 't' : m;
  const isK = 'srxtd'.includes(m), cmax = R.c < 0 ? 10 : R.c, L = li();
  const poolK = Object.keys(KI).filter(x => KI[x].c <= cmax && (R.c >= 0 || stg(KI[x].c)[0])), poolW = Object.keys(WI).filter(x => WI[x].c <= cmax && (R.c >= 0 || stg(WI[x].c)[0]));
  const hintFor = () => isK ? `<b class="jp" style="font-size:22px">${k}</b> : ${esc(KI[k].hint[L])}` : `<b class="jp" style="font-size:22px">${k}</b> : ${esc(WI[k].tr[L])}`;
  const withWord = k => { const w = WI[ANCHOR[k]]; return `<span class="row" style="gap:6px"><span style="width:32px;height:32px">${pic(w.pic)}</span><span class="jp" style="font-size:22px">${w.k.replace(k, `<span style="color:var(--red)">${k}</span>`)}</span> ${esc(w.tr[L])}</span>`; };
  const frame = (title, mid, low) => app.innerHTML = `<div class="act">${bar(R.i / R.q.length)}<section class="box card"><h2>${title}</h2>${mid}${low}</section><div id="fb">${konSay('ok', '')}</div><button class="btn" id="n" hidden>${t('next')}</button></div>`;
  const next = () => { spent(); R.i++; quiz(R); window.scrollTo(0, 0); };
  const win = () => {
    over = true; chime(); setTimeout(() => say(k), 'td'.includes(m) ? 500 : 220); if (isK) mark(k, first);
    if (!first && R.q.length < R.max + 5) R.q.splice(Math.min(R.i + 4, R.q.length), 0, [R.q[R.i][0], k]);
    $('#fb').innerHTML = konSay('happy', first ? pick(PRAISE[L]) + (isK ? ` ${withWord(k)}` : '') : hintFor()); const n = $('#n'); n.hidden = false; n.onclick = next; save();
    if (first) timer = setTimeout(next, isK && S.snd ? 2900 : 1900);
  };
  const lose = () => { first = false; $('#fb').innerHTML = konSay('sad', `${pick(OOPS[L])}<br>${hintFor()}`); };
  const choices = (list, html, cls) => `<div class="opts">${shuffle(list).map(o => `<button class="opt ${cls}" data-o="${esc(o)}">${html(o)}</button>`).join('')}</div>`;
  const bind = () => app.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (over || b.disabled) return; if (b.dataset.o === k) { b.classList.add('good'); win(); } else { b.classList.add('bad'); b.disabled = true; lose(); } });
  const others = () => { const tr = WI[k].tr[0]; return shuffle(poolW.filter(x => x !== k && WI[x].tr[0] !== tr)).slice(0, 3); };
  if (m === 's' || m === 'x') { frame(m === 's' ? t('qs') : t('qrs', rom(k)), m === 's' ? spk(k) : '', choices([k, ...distract(k, 3, poolK)], o => o, 'jp big')); bind(); if (m === 's') say(k); }
  else if (m === 'r') { frame(t('qr'), `<div class="kana">${k}</div>`, choices([k, ...distract(k, 3, poolK)], rom, '')); bind(); }
  else if (m === 'p') { frame(t('qp', WI[k].tr[L]), `<span class="pict">${pic(WI[k].pic)}</span>`, choices([k, ...others()], o => o, 'jp')); bind(); }
  else if (m === 'w') { frame(t('qw'), `<div class="word">${k}</div>${spk(k, 1)}`, choices([k, ...others()], o => pic(WI[o].pic) + esc(WI[o].tr[L]), 'pc')); bind(); }
  else if (m === 'o') {
    app.innerHTML = `<div class="act">${bar(R.i / R.q.length)}<section class="box card" id="sp"></section><button class="btn alt" id="n">${t('skip')}</button></div>`;
    $('#n').onclick = next; speakBox($('#sp'), k, () => { $('#n').textContent = t('next'); $('#n').className = 'btn'; });
  }
  else if (m === 'v') {
    frame(t('qv', WI[k].tr[L]), `<div class="row mid"><span style="width:56px;height:56px">${pic(WI[k].pic)}</span>${spk(k, 1)}<div class="slots">${[...k].map(c => `<span class="g">${c}</span>`).join('')}</div></div>${pad}`, `<div class="row mid" style="margin-top:auto"><button class="btn alt" id="a">${t('show')}</button></div>`);
    const T = writer(k, {miss: () => $('#fb').innerHTML = konSay('ok', t('st')), done: () => win()}); $('#a').onclick = () => T.demo();
  }
  else if (m === 't' || m === 'd') {
    frame(m === 'd' ? t('qd') : `${t('mem')} « ${rom(k)} »`, (m === 'd' ? spk(k, 1) : '') + pad, `<div class="row mid" style="margin-top:auto"><button class="btn alt" id="a">${t('show')}</button></div>`);
    const T = tracer($('#pad'), k, {blank: true, miss: () => { first = false; $('#fb').innerHTML = konSay('ok', t('st')); }, done: () => win()}); $('#a').onclick = () => { first = false; T.demo(); }; if (m === 'd') say(k);
  } else {
    const ch = [...k], extra = distract(ch[0], Math.max(1, 6 - ch.length > 2 ? 2 : 1), poolK.filter(x => !ch.includes(x))); let n = 0;
    frame(t('qb', WI[k].tr[L]), `<span class="pict">${pic(WI[k].pic)}</span>${spk(k, 1)}<div class="slots">${ch.map(() => '<span></span>').join('')}</div>`, `<div class="tiles">${shuffle([...ch, ...extra]).map(o => `<button class="tile">${o}</button>`).join('')}</div>`);
    const sl = app.querySelectorAll('.slots span');
    app.querySelectorAll('.tile').forEach(b => b.onclick = () => { if (over || b.disabled) return; if (b.textContent === ch[n]) { sl[n].textContent = ch[n]; sl[n].className = 'f'; b.disabled = true; say('l:' + ch[n]); if (++n === ch.length) win(); } else { b.classList.remove('shake'); b.getBoundingClientRect(); b.classList.add('shake'); first = false; $('#fb').innerHTML = konSay('sad', `${pick(OOPS[L])}<br><b class="jp" style="font-size:22px">${ch[n]}</b> = ${rom(ch[n])}`); } });
  }
}

// 3. read a manga page, right to left
const panel = (p, i, cls, text) => `<div class="pn ${p.w ? 'w' : ''} ${cls}" data-i="${i}"><em>${i + 1}</em><p>${fill(p.c[li()])}</p>${panelSvg(p, text)}</div>`;
function read(c, i = 0) {
  again = () => read(c, i); const P = PAGES[c].p, p = P[i], ask = !!p.q; let solved = !ask;
  const drawAll = () => app.innerHTML = `<div class="act" style="max-width:680px"><h2 style="font-size:24px">${c + 1}. ${esc(PAGES[c].t[li()])}</h2>${c < 2 && i === 0 ? `<p class="hint">${t('rtl')}</p>` : ''}<div class="manga">${P.map((q, j) => panel(q, j, j > i ? 'off' : j === i ? 'cur' : '', j < i || (j === i && solved) ? q.b[0] : '？')).join('')}</div><div class="dock" id="dock"></div></div>`;
  const dockNext = () => { $('#dock').innerHTML = `<div class="row mid">${spk('m:' + p.b[0], 1)}<span class="jp" style="font-size:24px">${p.b[0]}</span><span>${esc(p.b[2 + li()])}</span></div><button class="btn" id="n">${t('next')}</button>`; $('#n').onclick = () => { spent(); if (i + 1 < P.length) read(c, i + 1); else { finish(c, 2); done(c, 2); } }; say('m:' + p.b[0]); };
  drawAll();
  if (solved) dockNext();
  else {
    $('#dock').innerHTML = `<p>${t('whatsay')} <b>« ${esc(p.b[2 + li()])} »</b></p><div class="opts">${shuffle([p.b[0], ...p.q]).map(o => `<button class="opt jp" data-o="${o}">${o}</button>`).join('')}</div>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (b.dataset.o === p.b[0]) { solved = true; drawAll(); chime(); dockNext(); show(); } else { b.classList.add('bad'); b.disabled = true; const w = WI[b.dataset.o.replace(/[！？…]/g, '')]; if (w) { let h = $('#wr'); if (!h) { $('#dock').insertAdjacentHTML('beforeend', '<p class="dim" id="wr"></p>'); h = $('#wr'); } h.innerHTML = `<span class="jp">${b.dataset.o}</span> = ${esc(w.tr[li()])}`; } } });
  }
  function show() { const e = app.querySelector('.cur'), r = e.getBoundingClientRect(), d = $('#dock').offsetHeight; window.scrollTo({top: Math.max(0, scrollY + r.top - Math.max(8, (innerHeight - d - r.height) / 2))}); }
  show();
}
function done(c, i) {
  again = () => done(c, i); if (view !== 'home') window.scrollTo(0, 0);
  const n = i < 2 && c >= 0 ? [c, i + 1] : i === 2 && c < 10 ? [c + 1, 0] : null;
  app.innerHTML = `<div class="act"><section class="box card" style="justify-content:center;gap:18px"><svg viewBox="-60 -50 130 110" style="width:min(240px,60%);margin:0 auto">${kon('love', {arm: 1})}</svg>${i === 2 ? '<div class="stamp">よめた</div>' : ''}<h2 style="font-size:30px">${t('done' + i)}</h2><p>${c < 0 ? t('dr') : t('d' + i)}</p>${n ? `<button class="btn" id="n">${i === 2 ? `${t('page')} ${c + 2}` : t('s' + n[1])}</button>` : ''}<button class="btn alt" id="h">${t('home')}</button></section></div>`;
  if (n) $('#n').onclick = () => stage(...n); $('#h').onclick = () => go('home', home);
}

// speaking: hear the word, repeat it, get stars and a correction
const STAR = f => `<svg viewBox="-12 -12 24 24" width="30" height="30">${star(0, 0, 10, f ? '#ffd45e' : '#e6eefa', 1.6)}</svg>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} / 3">${[1, 2, 3].map(i => STAR(i <= n)).join('')}</span>`;
// how to fix a sound, by sign
const FIX = [
  ['らりるれろ', 'Le r japonais est très léger : la langue touche une fois derrière les dents, entre « r » et « l ».', 'Японское «р» очень лёгкое: язык один раз касается нёба, между «р» и «л».'],
  ['う', 'Un « ou » tout court, sans avancer les lèvres.', 'Короткое «у», губы не вытягивай.'],
  ['くすぬむゆ', 'La voyelle est un « ou » très court, presque avalé.', 'Гласная это очень короткое «у», почти проглоченное.'],
  ['つ', 'Dis « ts » comme dans « tsunami », puis un petit « ou ».', 'Скажи «ц», как в «цунами», и короткое «у».'],
  ['ち', 'Dis « tchi », comme dans « atchi ».', 'Скажи мягко, между «ти» и «чи».'],
  ['し', 'Dis « chi » tout doucement, en souriant.', 'Скажи мягкое «си» с улыбкой, почти «щи».'],
  ['はへほ', 'On entend le souffle : fais de la buée sur une vitre.', 'Слышен выдох: подыши на стекло.'],
  ['ひ', 'Souffle un « hi » léger, comme un petit rire.', 'Лёгкое «хи», как смешок.'],
  ['ふ', 'Souffle doucement comme sur une bougie : « fou ».', 'Подуй, как на свечку: «фу».'],
  ['ん', 'Ferme le mot par un « n » qui dure un temps entier.', 'Тяни «н» целый такт.'],
  ['えけせてねめれ', 'La voyelle est un « é » bien clair, jamais un « e » muet.', 'Гласная чёткая: «э».'],
  ['い', 'Le « i » compte pour un temps entier. Ne le saute pas.', '«И» длится целый такт, не пропускай его.'],
  ['ざ', 'Dis « dza » avec un tout petit « d » au début.', 'Скажи «дза».']
];
FIX.forEach(f => { f[1] = nb(f[1]); });
const fixFor = k => (FIX.find(f => f[0].includes(k)) || [])[1 + li()] || `« ${esc(KI[k].say[li()])} »`;
function speakBox(el, w, got) {
  const word = WI[w]; let res = null, busy = false, msg = '';
  const tiles = () => `<div class="slots say3">${[...w].map((c, i) => `<button class="tile ${res ? res.ok[i] ? 'yes' : 'no' : ''}" data-say="l:${c}">${c}</button>`).join('')}</div>`;
  const report = () => {
    if (!res) return '';
    const miss = [...new Set([...w].filter((c, i) => !res.ok[i]))].filter(c => KI[c]).slice(0, 2), allok = !miss.length;
    const line = res.stars === 3 ? t('g3') : res.stars === 2 ? (allok && !res.extra ? t('g2b') : t('g2')) : t('g' + res.stars);
    return `<p style="font-size:19px"><b>${line}</b></p>${res.stars < 3 && !allok || res.extra ? `<p class="dim">${t('heard')} : <span class="jp" style="font-size:20px;color:var(--ink)">${esc(res.heard)}</span></p>` : ''}${res.stars && miss.length ? `<div class="hint">${miss.map(c => `<p><span class="jp" style="font-size:22px;color:var(--red)">${c}</span> : ${fixFor(c)}</p>`).join('')}</div><p class="dim">${t('tapred')}</p>` : ''}${res.extra && res.stars && res.stars < 3 ? `<p class="dim">${t('more')}</p>` : ''}`;
  };
  function draw() {
    el.innerHTML = `<h2>${esc(word.tr[li()])}</h2><div class="row mid"><span style="width:72px;height:72px">${pic(word.pic)}</span>${spk(w, 1)}${stars(res ? res.stars : 0)}</div>${tiles()}
    <button class="play micb${busy ? ' live' : ''}" id="mic" aria-label="${t('mic')}" ${busy || !Rec ? 'disabled' : ''}>${MIC}</button><div aria-live="polite" class="rep">${msg ? `<p>${msg}</p>` : res ? report() : `<p>${Rec ? t('tapmic') : t('e_sup')}</p>`}</div>${canRecord && (res || !Rec) ? `<button class="small" id="cmp" style="align-self:center" ${busy ? 'disabled' : ''}>${t('cmp')}</button>` : ''}`;
    $('#mic').onclick = () => consent(hear); if ($('#cmp')) $('#cmp').onclick = () => consent(compare);
  }
  const alive = () => el.isConnected;
  async function hear() {
    player.pause(); busy = true; msg = t('hearing'); draw();
    try { const r = await listen(); if (!alive()) return; res = grade(w, r); msg = ''; S.sp[w] = Math.max(S.sp[w] || 0, res.stars); spent(); save(); if (res.stars === 3) chime(); got && got(res.stars); }
    catch (e) { if (!alive()) return; msg = e === 'not-allowed' || e === 'service-not-allowed' || e === 'audio-capture' ? t('e_perm') : e === 'network' ? t('e_net') : e === 'unsupported' || e === 'language-not-supported' ? t('e_sup') : t('e_none'); got && got(0); }
    busy = false; draw();
  }
  // plays the model, then her own voice. Nothing is stored
  async function compare() {
    player.pause(); busy = true; msg = t('recs'); draw();
    try {
      const url = await recordClip(1600 + w.length * 250); if (!alive()) return; msg = t('cmpT'); draw();
      const play = src => new Promise(done => { player.src = src; player.onended = player.onerror = done; player.play().catch(done); });
      await play('data:audio/mpeg;base64,' + AUDIO[w]); if (alive()) await play(url); player.onended = player.onerror = null; URL.revokeObjectURL(url); msg = '';
    } catch { msg = t('e_perm'); }
    busy = false; if (alive()) draw();
  }
  draw();
}
function consent(then) {
  if (S.mic) return then();
  dlg.innerHTML = `<h2>${t('askT')}</h2><p style="margin:12px 0;text-align:start">${t('ask')}</p><div class="row mid"><button class="btn alt" id="x">${t('no')}</button><button class="btn" id="y">${t('agree')}</button></div>`;
  $('#x').onclick = () => dlg.close(); $('#y').onclick = () => { S.mic = 1; save(); dlg.close(); then(); }; dlg.showModal();
}
function speak(w) {
  again = () => speak(w); const W = Object.keys(WI).filter(x => x.length > 1 && stg(WI[x].c)[0]);
  if (!w) {
    app.innerHTML = `<section class="box"><h2 style="font-size:26px">${t('speak')}</h2><p style="margin:8px 0 14px">${t('speakT')}</p><div class="wl">${W.map(x => `<button data-w="${x}">${pic(WI[x].pic)}<span class="jp">${x}</span>${esc(WI[x].tr[li()])}${stars(S.sp[x] || 0)}</button>`).join('')}</div></section>`;
    app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { speak(b.dataset.w); window.scrollTo(0, 0); }); return;
  }
  app.innerHTML = `<div class="act"><section class="box card" id="sp"></section><div class="row mid"><button class="btn alt" id="b">${t('other')}</button><button class="btn" id="n">${t('next')}</button></div></div>`;
  speakBox($('#sp'), w); say(w); $('#b').onclick = () => speak(); $('#n').onclick = () => { speak(W[(W.indexOf(w) + 1) % W.length]); window.scrollTo(0, 0); };
}

// studio: draw any known word in a chosen ink, keep the drawing
const poster = w => { const a = S.art[w]; return `<div class="post"><span>${pic(WI[w].pic)}</span><div>${a.s.map(x => mini(x, a.i)).join('')}</div><small>${esc(WI[w].tr[li()])}</small></div>`; };
function studio(w) {
  again = () => studio(w);
  const W = Object.keys(WI).filter(x => stg(WI[x].c)[0] && x.length <= 5), mine = Object.keys(S.art).filter(x => WI[x]).reverse();
  if (!w) {
    app.innerHTML = `<section class="box"><h2 style="font-size:26px">${t('studio')}</h2><p style="margin:8px 0 14px">${t('studioT')}</p>${inkRow()}<div class="wl" style="margin-top:16px">${W.map(x => `<button data-w="${x}">${pic(WI[x].pic)}<span class="jp">${x}</span>${esc(WI[x].tr[li()])}</button>`).join('')}</div></section>${mine.length ? `<div class="sec"><h2>${t('mine')}</h2></div><div class="posts">${mine.map(poster).join('')}</div>` : ''}`;
    inkBind(); app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { studio(b.dataset.w); window.scrollTo(0, 0); }); return;
  }
  const ink = S.ink;
  app.innerHTML = `<div class="act"><section class="box card"><h2>${esc(WI[w].tr[li()])}</h2><div class="row mid"><span style="width:56px;height:56px">${pic(WI[w].pic)}</span>${spk(w, 1)}<div class="slots">${[...w].map(c => `<span class="g">${c}</span>`).join('')}</div></div>${pad}<div class="row mid" style="margin-top:auto"><button class="btn alt" id="a">${t('show')}</button><button class="btn alt" id="b">${t('other')}</button></div></section><div id="fb">${konSay('ok', t('writeT'))}</div></div>`;
  say(w); const T = writer(w, {miss: () => $('#fb').innerHTML = konSay('ok', t('st')), done: art => {
    delete S.art[w]; S.art[w] = {i: ink, s: art}; const K = Object.keys(S.art); if (K.length > 60) delete S.art[K[0]]; spent(); save(); chime(); setTimeout(() => say(w), 300);
    app.innerHTML = `<div class="act"><section class="box card" style="justify-content:center;gap:18px"><div class="posts one">${poster(w)}</div><h2>${t('kept')}</h2><button class="btn" id="b">${t('other')}</button><button class="btn alt" id="h">${t('home')}</button></section></div>`; $('#b').onclick = () => studio(); $('#h').onclick = () => go('home', home);
  }}); $('#a').onclick = () => T.demo(); $('#b').onclick = () => studio();
}

// album: chart, words, pages, parents
let tab = 0;
function album() {
  const T = ['kana', 'wordsT', 'manga'], kc = k => { const b = ks(k).b; return b >= 3 ? 'k3' : b ? 'k1' : ''; };
  const L = learned(), cell = k => `<button data-k="${k}" class="${L.includes(k) ? kc(k) : ''}" ${L.includes(k) ? '' : 'disabled'}>${k}<small>${KI[k].rom}</small></button>`, gap = '<span></span>';
  let body = '';
  if (tab === 0) {
    body = `<div class="kt">${KANA_ROWS.slice(0, 7).flat().map(k => cell(k[0])).join('')}${cell('や')}${gap}${cell('ゆ')}${gap}${cell('よ')}${KANA_ROWS[8].map(k => cell(k[0])).join('')}${cell('わ')}${gap}${cell('を')}${gap}${cell('ん')}</div>`;
    if (stg(10)[0]) body += `<h3 style="margin:18px 0 8px">${t('dak')}</h3><div class="kt">${EXTRA_KANA.map((r, i) => [...r].map((k, j) => `<button data-say="l:${k}">${k}<small>${EXTRA_ROMAJI[i].split(' ')[j]}</small></button>`).join('')).join('')}</div>`;
  } else if (tab === 1) { const w = WORD_ROWS.filter((_, c) => stg(c)[0]).flat(); body = w.length ? wordList(w) : `<p>${t('nowords')}</p>`; }
  else { const a = PAGES.map((p, c) => stg(c)[2] ? `<h3 style="margin:18px 0 8px">${c + 1}. ${esc(p.t[li()])}</h3><div class="manga">${p.p.map((q, j) => panel(q, j, '', q.b[0]).replace('<div', `<div data-say="${'m:' + q.b[0]}" role="button" tabindex="0" title="${esc(q.b[2 + li()])}"`)).join('')}</div>` : '').join(''); body = a || `<p>${t('nomanga')}</p>`; }
  const hard = Object.keys(S.k).filter(k => S.k[k].bad > 0 && S.k[k].b < 3).sort((a, b) => S.k[b].bad / S.k[b].n - S.k[a].bad / S.k[a].n).slice(0, 8);
  app.innerHTML = `<div class="row" style="margin-bottom:12px">${T.map((x, i) => `<button class="small" data-t="${i}" aria-pressed="${i === tab}">${t(x)}</button>`).join('')}</div><section class="box" style="max-width:680px">${body}</section>
  <details class="box" style="max-width:680px"><summary>${t('par')}</summary><div class="in"><div class="stat"><span><b>${Object.keys(S.k).filter(k => S.k[k].b >= 3).length} / 51</b>${t('lk')}</span><span><b>${Object.values(S.days).filter(x => x > 20).length}</b>${t('ld')}</span><span><b>${Math.round(Object.values(S.days).reduce((a, b) => a + b, 0) / 60)}</b>${t('lm')}</span></div>${hard.length ? `<p>${t('hard')} : <span class="jp" style="font-size:22px">${hard.join(' ')}</span></p>` : ''}<div class="row"><button class="small" id="ed">${t('edit')}</button><button class="small" id="al" aria-pressed="${!!S.all}">${t('all')}</button><button class="small" id="rs">${t('reset')}</button></div>
  <p class="cred">${li() ? 'Порядок черт' : 'Ordre des traits'} : <a href="https://kanjivg.tagaini.net">KanjiVG</a>, Ulrich Apel, CC BY-SA 3.0. ${li() ? 'Голос' : 'Voix'} : VOICEVOX:四国めたん. ${li() ? 'Картинки слов' : 'Images des mots'} : Fluent Emoji, Microsoft, MIT. ${li() ? 'Чтения слов' : 'Lectures des mots'} : <a href="https://www.edrdg.org/jmdict/j_jmdict.html">JMdict/JMnedict</a>, EDRDG, CC BY-SA 4.0. ${li() ? 'Шрифты' : 'Polices'} : Klee One, RocknRoll One, Nunito, OFL.</p></div></details>`;
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = +b.dataset.t; album(); });
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => kanaCard(b.dataset.k));
  $('#ed').onclick = () => go('heroine', () => { again = setup; setup(); }); $('#al').onclick = () => { S.all = S.all ? 0 : 1; save(); album(); $('details').open = true; };
  $('#rs').onclick = () => { dlg.innerHTML = `<h2>${t('sure')}</h2><div class="row mid" style="margin-top:16px"><button class="btn alt" id="x">${t('no')}</button><button class="btn" id="y">${t('yes')}</button></div>`; $('#x').onclick = () => dlg.close(); $('#y').onclick = () => { S.ch = {}; S.k = {}; S.days = {}; S.art = {}; S.sp = {}; S.round = null; S.all = 0; save(); dlg.close(); go('home', home); }; dlg.showModal(); };
}
function kanaCard(k) {
  const K = KI[k];
  dlg.innerHTML = `<div class="duo">${pad}<div class="row mid">${spk(k, 1)}<h2 style="font-size:32px">${rom(k)}</h2><span class="dim">${t('says')} « ${esc(K.say[li()])} »</span></div><p class="hint">${esc(K.hint[li()])}</p><div class="row mid"><button class="small" id="a">${t('show')}</button><button class="small" id="w">${t('write')}</button><button class="small" id="x">${t('close')}</button></div></div>`;
  dlg.showModal(); animate($('#pad'), k); say(k); $('#a').onclick = () => { $('#pad').onpointerdown = null; animate($('#pad'), k); }; $('#w').onclick = () => tracer($('#pad'), k, {done: () => { chime(); say('l:' + k); }}); $('#x').onclick = () => dlg.close();
}
dress(); document.documentElement.lang = S.lang; header();
if (!S.name) setup(); else if (location.hash === '#album') { view = 'album'; header(); album(); } else home();
}
