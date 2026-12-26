// Listening to the child. Speech recognition is the browser's own (Chrome: Google, Safari: Apple).
// This file turns what was heard into kana and compares it with the word, sign by sign.
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
const VOW = {};
['あかさたなはまやらわがざだばぱゃ', 'いきしちにひみりぎじぢびぴ', 'うくすつぬふむゆるぐずづぶぷゅ', 'えけせてねへめれげぜでべぺ', 'おこそとのほもよろをごぞどぼぽょ'].forEach((r, i) => [...r].forEach(c => VOW[c] = 'あいうえお'[i]));
// same sound, same letter: long o, long e, を, づ, ぢ
function sound(s) {
  let o = '';
  for (const c of s.replace(/[ァ-ヶ]/g, x => String.fromCharCode(x.charCodeAt(0) - 96)).replace(/を/g, 'お').replace(/づ/g, 'ず').replace(/ぢ/g, 'じ')) {
    const v = VOW[o[o.length - 1]];
    o += c === 'ー' ? v || '' : c === 'う' && v === 'お' ? 'お' : c === 'い' && v === 'え' ? 'え' : c;
  }
  return o;
}
// every way to read a transcript in kana
function readings(text) {
  text = text.normalize('NFKC').replace(/[\s。、！？!?.,・「」]/g, '').replace(/[1１]/g, '一'); let out = [''];
  for (let i = 0; i < text.length;) {
    if (/[ぁ-ゖァ-ヶー]/.test(text[i])) { out = out.map(o => o + text[i]); i++; continue; }
    let n = Math.min(5, text.length - i), r; while (n && !(r = READINGS.get(text.slice(i, i + n)))) n--;
    if (!n) { n = 1; r = ['？']; }
    out = out.flatMap(o => r.map(x => o + x)).slice(0, 24); i += n;
  }
  return out;
}
// line up two kana strings. Returns likeness 0 to 1 and which signs of the word were heard
function align(word, heard) {
  const a = [...sound(word)], b = [...sound(heard)], D = a.map(() => []), n = a.length, m = b.length;
  // half price for a near miss: same vowel, or same row of the chart
  const near = (x, y) => x === y ? 0 : VOW[x] && VOW[x] === VOW[y] ? .7 : 1;
  const d = (i, j) => i < 0 ? j + 1 : j < 0 ? i + 1 : D[i][j] ?? (D[i][j] = Math.min(d(i - 1, j - 1) + near(a[i], b[j]), d(i - 1, j) + 1, d(i, j - 1) + 1));
  const cost = d(n - 1, m - 1), ok = a.map(() => false);
  for (let i = n - 1, j = m - 1; i >= 0 && j >= 0;) { const c = d(i, j); if (Math.abs(c - d(i - 1, j - 1) - near(a[i], b[j])) < 1e-6) { ok[i] = a[i] === b[j]; i--; j--; } else if (Math.abs(c - d(i - 1, j) - 1) < 1e-6) i--; else j--; }
  return {like: Math.max(0, 1 - cost / Math.max(n, m, 1)), ok, extra: m > n};
}
// alternatives: transcripts, best first. Stars: 3 understood at once, 2 nearly, 1 partly, 0 not recognised
function grade(word, alternatives) {
  let best = {like: -1};
  alternatives.forEach((t, rank) => readings(t).forEach(k => { const r = align(word, k); if (r.like > best.like + (rank ? .001 : 0)) best = {...r, heard: k.replace(/[ァ-ヶ]/g, x => String.fromCharCode(x.charCodeAt(0) - 96)), text: t, rank}; }));
  best.stars = best.like >= .999 ? best.rank ? 2 : 3 : best.like >= .6 ? 2 : best.like >= .3 ? 1 : 0;
  return best;
}
// one listening turn. Resolves to transcripts, rejects with a short reason
let hearing = null;
function listen() {
  return new Promise((yes, no) => {
    if (!Rec) return no('unsupported');
    const r = hearing = new Rec(); let over = false; const end = (f, v) => { if (over) return; over = true; clearTimeout(w); hearing = null; f(v); };
    r.lang = 'ja-JP'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    const w = setTimeout(() => { end(no, 'no-speech'); try { r.abort(); } catch {} }, 9000);
    r.onresult = e => { const x = e.results[0]; end(yes, Array.from({length: x.length}, (_, i) => x[i].transcript)); };
    r.onerror = e => end(no, e.error); r.onnomatch = () => end(no, 'no-speech'); r.onend = () => end(no, 'no-speech');
    try { r.start(); } catch { end(no, 'busy'); }
  });
}
// records a few seconds in the page's memory only, to play back right away
async function recordClip(ms) {
  const s = await navigator.mediaDevices.getUserMedia({audio: true}), m = new MediaRecorder(s), parts = [];
  return new Promise((yes, no) => {
    m.ondataavailable = e => e.data.size && parts.push(e.data); m.onerror = () => { s.getTracks().forEach(t => t.stop()); no('record'); };
    m.onstop = () => { s.getTracks().forEach(t => t.stop()); yes(URL.createObjectURL(new Blob(parts, {type: m.mimeType}))); };
    m.start(); setTimeout(() => m.state !== 'inactive' && m.stop(), ms);
  });
}
