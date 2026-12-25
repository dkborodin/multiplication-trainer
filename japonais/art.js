// All characters and scenes are original drawings, built from small SVG parts.
const INK = '#22305c';
const S = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const L = `fill="none" ${S}`;
const at = (x, y, s, inner, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;

// eyes and mouth shared by everybody. d = half distance between the eyes
function face(mood, d, y, my, iris) {
  const eye = x => `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="6.4" fill="${INK}"/><ellipse cx="${x}" cy="${y + 2.6}" rx="3" ry="3" fill="${iris}"/><circle cx="${x + 1.6}" cy="${y - 2.6}" r="1.9" fill="#fff"/><circle cx="${x - 1.6}" cy="${y + 2.4}" r="1" fill="#fff"/>`;
  const two = f => f(-d) + f(d);
  const blush = two(x => `<ellipse cx="${x * 1.42}" cy="${y + 8}" rx="4" ry="2.3" fill="#ffa9b8"/>`);
  const open = `<path d="M-4.5 ${my}Q0 ${my - 1.5} 4.5 ${my}Q4 ${my + 7} 0 ${my + 7}Q-4 ${my + 7}-4.5 ${my}Z" fill="#e8536f" ${S} stroke-width="1.8"/>`;
  const w = `<path d="M-4.5 ${my}Q-2.2 ${my + 3} 0 ${my}Q2.2 ${my + 3} 4.5 ${my}" ${L} stroke-width="1.8"/>`;
  const arcs = up => two(x => `<path d="M${x - 5} ${y + (up ? 2 : -1)}Q${x} ${y + (up ? -6 : 5)} ${x + 5} ${y + (up ? 2 : -1)}" ${L}/>`);
  switch (mood) {
    case 'happy': return blush + arcs(1) + open;
    case 'sleep': return blush + arcs(0) + `<ellipse cx="0" cy="${my + 2}" rx="2" ry="2.4" fill="#e8536f" ${S} stroke-width="1.6"/>`;
    case 'shock': return two(x => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" ${S} stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="2" fill="${INK}"/>`) + `<ellipse cx="0" cy="${my + 4}" rx="4" ry="5.5" fill="#e8536f" ${S} stroke-width="1.8"/>`;
    case 'angry': return two(eye) + `<path d="M${-d - 6} ${y - 11}L${-d + 5} ${y - 7}M${d + 6} ${y - 11}L${d - 5} ${y - 7}" ${L}/>` + open;
    case 'love': return blush + two(x => `<path d="M${x} ${y + 6}C${x - 11} ${y - 2} ${x - 5} ${y - 9} ${x} ${y - 3}C${x + 5} ${y - 9} ${x + 11} ${y - 2} ${x} ${y + 6}Z" fill="#ff5d78" ${S} stroke-width="1.5"/>`) + open;
    case 'sad': return two(eye) + `<path d="M${-d - 5} ${y - 7}L${-d + 5} ${y - 11}M${d + 5} ${y - 7}L${d - 5} ${y - 11}" ${L} stroke-width="1.8"/><path d="M-4 ${my + 4}Q0 ${my - 1} 4 ${my + 4}" ${L} stroke-width="1.8"/>`;
    case 'talk': return blush + two(eye) + open;
    default: return blush + two(eye) + w;
  }
}
// Kon, the snow fox. Origin: middle of the face
function kon(mood = 'ok', o = {}) {
  const droop = o.droop;
  const ear = m => droop
    ? `<g transform="scale(${m} 1)"><path d="M12-14Q30-24 42-8Q30-2 22-6Z" fill="#fff" ${S}/><path d="M33-15Q40-13 42-8Q37-5 33-5Z" fill="#8cc6f7"/></g>`
    : `<g transform="scale(${m} 1)"><path d="M6-17Q16-42 27-43Q33-28 26-7Z" fill="#fff" ${S}/><path d="M18-36Q23-43 27-43Q30-36 29-29Q23-29 18-36Z" fill="#8cc6f7" ${S} stroke-width="1.6"/><path d="M15-19Q19-28 23-29Q25-20 22-12Z" fill="#ffc9d3"/></g>`;
  const body = o.head ? '' : `<path d="M16 42Q34 46 44 30Q54 12 46 0Q62 6 62 26Q60 52 22 54Z" fill="#fff" ${S}/><path d="M46 0Q62 6 62 26Q56 18 50 19Q50 8 46 0Z" fill="#8cc6f7" ${S} stroke-width="1.8"/>
   <path d="M-15 16Q-21 40-17 52Q0 58 18 52Q21 38 15 16Z" fill="#fff" ${S}/><path d="M-6 53V44M7 53V44" ${L}/>
   ${o.arm ? `<path d="M-14 28Q-30 24-34 12" ${L} stroke-width="11"/><path d="M-14 28Q-30 24-34 12" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/>` : ''}
   <path d="M-15 19Q0 28 15 19L15 25Q0 33-15 25Z" fill="#f0506e" ${S} stroke-width="1.8"/><circle cx="0" cy="30" r="4" fill="#ffd45e" ${S} stroke-width="1.6"/>`;
  return `<g>${body}${ear(-1)}${ear(1)}<path d="M-29 4Q-28-22 0-22Q28-22 29 4L35 11L26 13Q16 22 0 22Q-16 22-26 13L-35 11Z" fill="#fff" ${S}/><path d="M-9-21L-4-12L0-20L4-12L9-21" fill="#8cc6f7" ${S} stroke-width="1.6"/><ellipse cx="0" cy="7" rx="2.4" ry="1.7" fill="${INK}"/>${face(mood, 13, 0, 10, '#4ea3ee')}</g>`;
}
// The heroine. Hair colour follows the CSS variable --hair
function girl(mood = 'ok', o = {}) {
  const H = 'var(--hair,#5b3a2e)', arm = (d, w = 11) => `<path d="${d}" ${L} stroke-width="${w}"/><path d="${d}" fill="none" stroke="#5fb2f2" stroke-width="${w - 4.6}" stroke-linecap="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffe3d3" ${S} stroke-width="1.8"/>`;
  const body = o.head ? '' : `<path d="M-9 64V78M9 64V78" ${L} stroke-width="8"/><path d="M-9 64V75M9 64V75" fill="none" stroke="#fff" stroke-width="4"/>
   <path d="M-14 46L-23 68Q0 74 23 68L14 46Z" fill="${INK}" ${S}/><path d="M-13 24Q-18 40-15 51Q0 55 15 51Q18 40 13 24Z" fill="#5fb2f2" ${S}/><path d="M-9 23L0 33L9 23Z" fill="#fff" ${S} stroke-width="1.8"/><path d="M0 32L-7 38L-6 30ZM0 32L7 38L6 30Z" fill="#f0506e" ${S} stroke-width="1.6"/>
   ${o.pose === 'up' ? arm('M-14 31Q-34 26-41 6') + hand(-42, 1) + arm('M14 31Q34 26 41 6') + hand(42, 1)
    : o.pose === 'reach' ? arm('M14 31Q30 34 42 30') + hand(46, 29) + arm('M-14 30Q-22 40-18 48') + hand(-17, 51)
    : o.pose === 'book' ? arm('M-14 31Q-22 42-10 46') + arm('M14 31Q22 42 10 46') + `<path d="M0 37Q-11 31-21 35V53Q-11 49 0 55Q11 49 21 53V35Q11 31 0 37Z" fill="#fff" ${S}/><path d="M0 37V55" ${L} stroke-width="1.8"/>`
    : arm('M-14 30Q-24 40-20 48') + hand(-19, 51) + arm('M14 30Q24 40 20 48') + hand(19, 51)}`;
  return `<g><path d="M-27-6Q-30-32 0-33Q30-32 27-6Q30 18 34 34Q24 38 18 30H-18Q-24 38-34 34Q-30 18-27-6Z" fill="${H}" ${S}/>${body}
   <path d="M-22-6Q-23 24 0 24Q23 24 22-6Q18-22 0-22Q-18-22-22-6Z" fill="#ffe9dc" ${S}/>${face(mood, 11, 3, 14, '#6d8df0')}
   <path d="M-25 0Q-30-31 0-32Q30-31 25 0Q21-6 19-14Q15-6 10-10Q8-14 7-19Q3-8-5-9Q-8-13-8-19Q-13-8-19-9Q-22-5-25 0Z" fill="${H}" ${S}/><path d="M-15-24Q-4-30 9-27" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
   <g transform="translate(17 -27) rotate(24)"><path d="M0 0L-11-7V7ZM0 0L11-7V7Z" fill="#f0506e" ${S} stroke-width="1.8"/><circle r="3" fill="#f0506e" ${S} stroke-width="1.6"/></g></g>`;
}
function cat(mood, o = {}) {
  return `<g>${o.head ? '' : `<path d="M18 48Q44 46 40 18" ${L} stroke-width="11"/><path d="M18 48Q44 46 40 18" fill="none" stroke="#f3b562" stroke-width="6.5" stroke-linecap="round"/><path d="M-19 18Q-25 44-20 56H20Q25 44 19 18Z" fill="#f3b562" ${S}/><path d="M-12 24H12L15 56H-15Z" fill="#fff" ${S}/>`}
  <path d="M-30 2L-28-30L-12-19H12L28-30L30 2Q28 24 0 24Q-28 24-30 2Z" fill="#f3b562" ${S}/><path d="M-6-19V-9M0-19V-7M6-19V-9" ${L}/><path d="M-14 8Q0 0 14 8Q14 22 0 22Q-14 22-14 8Z" fill="#fff"/><path d="M-24 10L-38 7M-24 14L-38 16M24 10L38 7M24 14L38 16" ${L} stroke-width="1.8"/><path d="M-26-16Q0-30 26-16L24-22Q0-34-24-22Z" fill="#f0506e" ${S} stroke-width="1.8"/>${face(mood, 13, -1, 11, '#8fc36b')}<path d="M-2 7H2L0 9.5Z" fill="${INK}"/></g>`;
}
function cow(mood) {
  return `<g><path d="M-22 20Q-30 46-26 60H26Q30 46 22 20Z" fill="#fff" ${S}/><path d="M8 34Q22 30 25 44Q14 52 8 34Z" fill="${INK}"/><path d="M-17-20Q-24-34-14-36Q-14-28-7-23ZM17-20Q24-34 14-36Q14-28 7-23Z" fill="#fff1c4" ${S}/><path d="M-22-12Q-42-18-44-6Q-34 2-23-4ZM22-12Q42-18 44-6Q34 2 23-4Z" fill="#fff" ${S}/><path d="M-24 0Q-25-24 0-24Q25-24 24 0Q26 25 0 25Q-26 25-24 0Z" fill="#fff" ${S}/><path d="M4-23Q24-22 23-2Q10 4 5-8Q3-15 4-23Z" fill="${INK}"/><ellipse cx="0" cy="15" rx="21" ry="12" fill="#ffc9d3" ${S}/>${face(mood === 'happy' ? 'happy' : 'ok', 12, -4, 17, '#4ea3ee')}<circle cx="-7" cy="11" r="1.8" fill="${INK}"/><circle cx="7" cy="11" r="1.8" fill="${INK}"/><path d="M-12 26Q0 33 12 26V32Q0 38-12 32Z" fill="#4ea3ee" ${S} stroke-width="1.8"/></g>`;
}
function croc(mood, o = {}) {
  const G = '#8fd0a8';
  return `<g><path d="M-24 24Q-32 48-28 66H28Q32 48 24 24Z" fill="${G}" ${S}/><path d="M-13 28H13L16 66H-16Z" fill="#fff8dc" ${S}/><path d="M-13 28L0 38L13 28L10 46L0 38L-10 46Z" fill="#f0506e" ${S} stroke-width="1.8"/>
  ${o.clap ? `<path d="M-22 40L-5 50M22 40L5 50" ${L} stroke-width="12"/><path d="M-22 40L-5 50M22 40L5 50" stroke="${G}" stroke-width="7.500" stroke-linecap="round"/>` : ''}
  ${o.book ? `<path d="M0 48Q-13 41-25 45V66Q-13 62 0 68Q13 62 25 66V45Q13 41 0 48Z" fill="#fff" ${S}/><path d="M0 48V68M-18 52L-7 54M-18 57L-7 59M18 52L7 54M18 57L7 59" ${L} stroke-width="1.6"/>` : ''}
  <path d="M-20-8Q-24-30-10-28Q0-20 10-28Q24-30 20-8Q40 2 36 16Q32 30 0 30Q-32 30-36 16Q-40 2-20-8Z" fill="${G}" ${S}/><path d="M-34 17Q0 28 34 17" ${L}/><path d="M-22 20L-18 27L-14 22M22 20L18 27L14 22M-4 23L0 29L4 23" fill="#fff" ${S} stroke-width="1.8"/><circle cx="-8" cy="8" r="1.8" fill="${INK}"/><circle cx="8" cy="8" r="1.8" fill="${INK}"/>
  ${mood === 'happy' ? `<path d="M-17-13Q-12-21-7-13M7-13Q12-21 17-13" ${L}/>` : `<circle cx="-12" cy="-15" r="3.400" fill="${INK}"/><circle cx="12" cy="-15" r="3.400" fill="${INK}"/><circle cx="-11" cy="-16.500" r="1.200" fill="#fff"/><circle cx="13" cy="-16.500" r="1.200" fill="#fff"/>`}<g fill="none" stroke="#f0506e" stroke-width="2.4"><circle cx="-12" cy="-15" r="8.500"/><circle cx="12" cy="-15" r="8.500"/><path d="M-3.500-15H3.500"/></g><ellipse cx="-27" cy="9" rx="4" ry="2.300" fill="#ffa9b8"/><ellipse cx="27" cy="9" rx="4" ry="2.300" fill="#ffa9b8"/></g>`;
}
function octopus(mood) {
  return `<g><path d="M-20 12Q-40 18-42 34M-10 18Q-20 32-30 38M10 18Q20 32 30 38M20 12Q40 18 42 34M0 20V38" ${L} stroke-width="12"/><path d="M-20 12Q-40 18-42 34M-10 18Q-20 32-30 38M10 18Q20 32 30 38M20 12Q40 18 42 34M0 20V38" fill="none" stroke="#ff9aa9" stroke-width="7.500" stroke-linecap="round"/><path d="M-27 2Q-30-34 0-34Q30-34 27 2Q24 22 0 22Q-24 22-27 2Z" fill="#ff9aa9" ${S}/><path d="M-15-24Q-8-30 0-29" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${face(mood, 11, -2, 9, '#4ea3ee')}</g>`;
}
// props
const star = (x, y, r, f = '#ffd45e', w = 2) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10L2.900-3.600L10-3L4.700 1.700L6.200 8.500L0 5L-6.200 8.500L-4.700 1.700L-10-3L-2.900-3.600Z" fill="${f}" stroke="${INK}" stroke-width="${w * 10 / r}" stroke-linejoin="round"/>`;
const cloud = (x, y, s, f = '#fff') => at(x, y, s, `<path d="M-30 10Q-42 8-38-3Q-34-12-24-9Q-20-22-6-20Q6-26 14-14Q28-18 31-6Q42-4 36 8Q34 11 30 10Z" fill="${f}" ${S}/>`);
const fish = (x, y, s, f = '#8cc6f7') => at(x, y, s, `<path d="M-14 0Q0-14 14-2L24-9V9L14 2Q0 14-14 0Z" fill="${f}" ${S}/><circle cx="-6" cy="-1.500" r="1.800" fill="${INK}"/><path d="M1-6Q4 0 1 6" ${L} stroke-width="1.800"/>`);
const sushi = (x, y, s, f = '#ff8d6b') => at(x, y, s, `<rect x="-15" y="-2" width="30" height="13" rx="6" fill="#fff" ${S}/><path d="M-18 0Q-16-11 0-11Q16-11 18 0Q0 6-18 0Z" fill="${f}" ${S}/><path d="M-8-9L-5 1M1-10L4 2M9-8L12 0" stroke="#fff" stroke-width="2"/>`);
const tree = (x, y, s, f = '#ff8f86') => at(x, y, s, `<path d="M-5 0L-3-30H3L5 0Z" fill="#b98463" ${S}/><path d="M-26-28Q-34-44-20-50Q-18-68 0-66Q18-68 20-50Q34-44 26-28Q12-20 0-26Q-12-20-26-28Z" fill="${f}" ${S}/><path d="M-12-46Q-8-54 0-54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);
const petals = (n, seed) => Array.from({length: n}, (_, i) => { const a = (i * 73 + seed * 31) % 300, b = (i * 47 + seed * 17) % 160; return `<path transform="translate(${a} ${b}) rotate(${i * 50})" d="M0-5Q5-2 0 5Q-5-2 0-5Z" fill="#ffb3c6" stroke="#e8839c"/>`; }).join('');
const note = (x, y) => `<path d="M${x} ${y}V${y - 14}L${x + 10} ${y - 17}V${y - 3}" ${L}/><circle cx="${x - 2.500}" cy="${y}" r="3" fill="${INK}"/><circle cx="${x + 7.500}" cy="${y - 3}" r="3" fill="${INK}"/>`;
const drops = (n, w, h) => Array.from({length: n}, (_, i) => { const a = (i * 61 + 13) % w, b = (i * 37 + 5) % h; return `<path d="M${a} ${b}l-4 13" stroke="${INK}" stroke-width="1.600" stroke-linecap="round" opacity=".65"/>`; }).join('');
const burst = (w, h, cx, cy, c = INK) => Array.from({length: 40}, (_, i) => { const a = i * Math.PI / 20 + (i % 3) * .04, r = 58 + (i * 29 % 23), R = 330, d = .022 + (i % 4) * .007; const P = (q, t) => `${(cx + Math.cos(t) * q).toFixed(1)} ${(cy + Math.sin(t) * q * .95).toFixed(1)}`; return `<path d="M${P(r, a)}L${P(R, a - d)}L${P(R, a + d)}Z" fill="${c}"/>`; }).join('');
const speed = (w, h) => Array.from({length: 15}, (_, i) => `<path d="M${i * 41 % w} ${7 + i * h / 15}h${30 + i * 23 % 60}" stroke="${INK}" stroke-width="${i % 3 ? 1 : 2}" opacity=".5"/>`).join('');
const waves = (y, f, w = 300) => `<path d="M-10 ${y}${Array.from({length: Math.ceil(w / 30) + 1}, () => 'q8-9 15 0t15 0').join('')}V200H-10Z" fill="${f}" ${S}/>`;
const bg = f => `<rect x="-5" y="-5" width="320" height="200" fill="${f}"/>`;
const tone = o => `<rect x="-5" y="-5" width="320" height="200" fill="url(#tone)" opacity="${o || .5}"/>`;
const night = `${bg('#33477f')}<circle cx="258" cy="32" r="15" fill="#fff3c4" ${S}/>`;
const tiny = (n, w = 300, h = 80) => Array.from({length: n}, (_, i) => `<circle cx="${(i * 67 + 11) % w}" cy="${(i * 29 + 7) % h}" r="${i % 3 ? 1.100 : 1.900}" fill="#fff"/>`).join('');
const boat = `<path d="M-52 0H52Q44 24 26 24H-26Q-44 24-52 0Z" fill="#e2a676" ${S}/><path d="M-46 9H46" ${L} stroke-width="1.800"/>`;
const peach = `<path d="M0-26Q-10-36-30-26Q-50-8-34 16Q-18 34 0 36Q18 34 34 16Q50-8 30-26Q10-36 0-26Z" fill="#ffb9b0" ${S}/><path d="M0-26Q8 2 0 36" ${L} stroke-width="1.800" opacity=".35"/><path d="M0-27Q8-44 26-42Q22-28 0-27Z" fill="#9ad6a4" ${S}/>`;

// scenes: wide panels are 300 x 150, small ones 150 x 150
const SCENES = {
  book: () => bg('#cfe6ff') + `<rect x="18" y="14" width="74" height="62" rx="4" fill="#33477f" ${S}/><circle cx="72" cy="32" r="8" fill="#fff3c4"/>${`<circle cx="34" cy="30" r="1.500" fill="#fff"/><circle cx="46" cy="56" r="1.500" fill="#fff"/><circle cx="76" cy="60" r="1.500" fill="#fff"/>`}<path d="M55 14V76M18 45H92" ${L}/><path d="M12 10Q30 40 14 82M98 10Q80 40 96 82" fill="#fff" ${S}/><rect x="-5" y="118" width="320" height="40" fill="#8fb9ea" ${S}/><path d="M232 76H300V120H232Z" fill="#fff" ${S}/><path d="M240 76V54H252V76M254 76V48H264V76M267 76L272 52L282 55L277 76" fill="#ffd45e" ${S}/>` + at(150, 72, .95, girl('ok', {pose: 'book'})),
  pop: () => bg('#fff') + burst(150, 150, 75, 84, '#a9d3fb') + `<path d="M75 128Q45 112 16 120V142Q45 134 75 148Q105 134 134 142V120Q105 112 75 128Z" fill="#fff" ${S}/>` + at(80, 90, .82, kon('happy', {arm: 1})) + star(122, 34, 8) + star(24, 84, 6),
  kon: () => bg('#dff0ff') + tone() + at(58, 88, 1.05, kon('ok')),
  train: () => night + tiny(26) + `<path d="M-5 112H315V160H-5Z" fill="#8092c9" ${S}/><path d="M-5 122H315" stroke="#ffd45e" stroke-width="4"/><path d="M138 26Q142 20 150 20H315V112H138Z" fill="#6cb8f5" ${S}/><path d="M138 84H315" stroke="#fff" stroke-width="6"/><rect x="152" y="36" width="42" height="34" rx="5" fill="#fff3c4" ${S}/><rect x="208" y="36" width="34" height="70" rx="4" fill="#fff" ${S}/><rect x="215" y="42" width="20" height="28" rx="3" fill="#fff3c4" ${S}/><rect x="256" y="36" width="60" height="34" rx="5" fill="#fff3c4" ${S}/>` + at(110, 92, .62, girl('happy')) + at(54, 96, .78, kon('talk', {arm: 1})),
  redtree: () => bg('#dff0ff') + speed(150, 150) + `<path d="M-5 130Q70 112 160 130V160H-5Z" fill="#bfe5c5" ${S}/>` + tree(46, 134, .95) + tree(112, 136, .7) + `<path d="M0 0H150V150H0Z" fill="none" stroke="#4ea3ee" stroke-width="14"/>`,
  ear: () => bg('#fff') + tone(.8) + at(66, 92, 1.1, girl('ok')) + `<path d="M108 68q8 7 0 15M116 62q14 14 0 28M124 56q19 20 0 40" ${L}/>`,
  cow: () => bg('#fff1cf') + `<path d="M-5 0H315V22H-5Z" fill="#6cb8f5" ${S}/><rect x="24" y="32" width="70" height="44" rx="6" fill="#cfe6ff" ${S}/><path d="M26 66Q44 48 58 62Q74 46 92 66V70Q92 75 86 75H32Q26 75 26 70Z" fill="#9ad6a4" ${S}/><path d="M-5 128H315V160H-5Z" fill="#e2a676" ${S}/>` + at(214, 80, .95, cow('happy')) + at(64, 88, .72, girl('happy')) + at(116, 100, .6, kon('love')) + `<path d="M128 126H250L242 138H136Z" fill="${INK}" ${S}/>` + sushi(152, 118, .75) + sushi(184, 118, .75, '#ffd45e') + sushi(216, 118, .75),
  eat: () => bg('#fff') + burst(150, 150, 75, 90, '#ffd9df') + at(75, 92, 1.05, girl('happy', {pose: 'up'})) + sushi(120, 82, .6) + star(16, 62, 6) + star(136, 58, 6),
  konlove: () => bg('#ffd9df') + tone(.5) + at(82, 86, 1.05, kon('love')) + [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="22" cy="${142 - i * 7}" rx="15" ry="5" fill="#fff" ${S} stroke-width="1.800"/>`).join(''),
  octo: () => night + tiny(20) + waves(100, '#4f7fd0') + at(206, 92, .95, octopus('sad')) + `<path d="M160 72Q206 40 254 74L246 128Q206 140 166 128ZM176 60L186 132M206 52V136M236 60L226 132M162 88H252M164 108H250" ${L} stroke="#fff" stroke-width="1.800"/>` + waves(124, '#6fa2e8'),
  girlsea: () => bg('#33477f') + tiny(12, 150, 60) + at(64, 92, 1, girl('ok')) + waves(130, '#6fa2e8'),
  hand: () => bg('#dff0ff') + waves(112, '#6fa2e8') + at(44, 92, .82, girl('happy', {pose: 'reach'})) + at(120, 92, .72, octopus('happy')),
  cat: () => bg('#cfe6ff') + cloud(250, 26, .7) + waves(84, '#8cc6f7') + `<path d="M-5 118H315V160H-5Z" fill="#e2a676" ${S}/><path d="M-5 134H315" ${L} stroke-width="1.800"/>` + at(210, 80, .95, cat('happy')) + `<path d="M158 108H290V146H158Z" fill="#fff" ${S}/><path d="M158 108H290V120H158Z" fill="#6cb8f5" ${S}/>` + fish(188, 104, .8) + fish(228, 104, .8, '#ffb9b0') + fish(266, 104, .8) + at(66, 88, .78, girl('ok')) + at(116, 104, .55, kon('ok')),
  catlook: () => bg('#fff') + tone(.8) + at(84, 88, 1.05, cat('ok')),
  konangry: () => bg('#fff') + burst(150, 150, 75, 90) + at(72, 90, 1.02, kon('angry', {arm: 1})),
  boat: () => night + tiny(40, 300, 100) + star(222, 88, 9) + star(30, 36, 8) + star(106, 24, 6) + waves(118, '#3f63b5') + at(126, 78, .72, girl('happy', {pose: 'up'})) + at(80, 90, .58, kon('happy')) + at(106, 114, 1.15, boat) + waves(134, '#5b86d6'),
  konworry: () => bg('#8fb0ea') + waves(60, '#6f97df') + at(66, 88, 1.02, kon('sad')) + waves(132, '#4f7fd0') + `<path d="M108 88q6 8 0 12q-6-4 0-12Z" fill="#fff" ${S} stroke-width="1.600"/>`,
  girlbrave: () => bg('#fff') + burst(150, 150, 80, 92, '#a9d3fb') + at(82, 90, 1.02, girl('talk', {pose: 'up'})),
  storm: () => bg('#7587bd') + cloud(70, 26, 1.300, '#4b5c96') + cloud(238, 18, 1.200, '#4b5c96') + `<path d="M46 40L34 66H46L38 90L62 58H48L56 40Z" fill="#ffd45e" ${S}/>` + waves(112, '#3f63b5') + at(142, 78, .72, girl('shock')) + at(96, 90, .58, kon('shock')) + at(120, 114, 1.150, boat) + waves(134, '#5b86d6') + drops(46, 300, 120),
  wetkon: () => bg('#a9bbe6') + at(78, 88, 1.05, kon('sad', {droop: 1})) + drops(24, 150, 140) + `<ellipse cx="78" cy="146" rx="48" ry="7" fill="#6f97df" ${S}/>`,
  peach: () => bg('#dff0ff') + at(75, 92, 1.150, peach + face('talk', 12, 0, 10, '#4ea3ee')) + waves(122, '#8cc6f7'),
  snow: () => bg('#b9d8fb') + `<path d="M120 128L212 30L315 128Z" fill="#8fb0ea" ${S}/><path d="M212 30L180 64L194 60L206 72L222 60L240 66L247 64Z" fill="#fff" ${S}/><path d="M-10 128L58 50L140 128Z" fill="#a9c6f2" ${S}/><path d="M58 50L36 75L52 70L62 80L74 70L86 76Z" fill="#fff" ${S}/><path d="M-5 122Q80 108 160 122T315 118V160H-5Z" fill="#fff" ${S}/>` + at(150, 84, .72, girl('happy', {pose: 'up'})) + at(98, 100, .55, kon('happy')) + Array.from({length: 30}, (_, i) => `<circle cx="${i * 53 % 300}" cy="${i * 31 % 140}" r="${2 + i % 3 * .7}" fill="#fff" stroke="#7fa3d8"/>`).join(''),
  konsleep: () => bg('#33477f') + tiny(18, 150, 70) + `<path d="M-5 118Q75 100 160 118V160H-5Z" fill="#fff" ${S}/>` + at(76, 100, .95, kon('sleep')) + `<path d="M26 136Q76 116 128 136V160H26Z" fill="#f0506e" ${S}/><path d="M118 66h9l-9 10h9M132 50h11l-11 12h11" ${L} stroke="#fff"/>`,
  morning: () => bg('#ffe9a8') + `<circle cx="75" cy="96" r="58" fill="#ffd45e" ${S}/>` + Array.from({length: 14}, (_, i) => { const a = i * Math.PI / 7; return `<path d="M${75 + Math.cos(a) * 66} ${96 + Math.sin(a) * 66}L${75 + Math.cos(a) * 82} ${96 + Math.sin(a) * 82}" ${L}/>`; }).join('') + at(52, 98, .78, girl('happy', {pose: 'up'})) + at(108, 108, .62, kon('happy')),
  castle: () => bg('#b9e0ff') + cloud(40, 30, .7) + `<path d="M160 118V92H270V118Z" fill="#fff" ${S}/><path d="M146 94Q160 88 166 74H264Q270 88 284 94Z" fill="#4e7fd1" ${S}/><path d="M178 74V56H252V74Z" fill="#fff" ${S}/><path d="M164 58Q178 52 184 38H246Q252 52 266 58Z" fill="#4e7fd1" ${S}/><path d="M196 38V26H234V38Z" fill="#fff" ${S}/><path d="M184 28Q200 20 215 6Q230 20 246 28Z" fill="#4e7fd1" ${S}/><path d="M205 118V102Q215 92 225 102V118Z" fill="${INK}"/><path d="M190 60V70M215 60V70M240 60V70M180 98V108M250 98V108" ${L} stroke-width="5"/>` + cloud(170, 126, 1.100) + cloud(262, 128, 1.200) + cloud(214, 134, 1.200) + `<path d="M-5 126Q50 108 116 132V160H-5Z" fill="#fff" ${S}/>` + at(34, 94, .62, girl('happy')) + at(76, 106, .5, kon('happy')),
  sakura: () => bg('#ffe3ea') + `<path d="M160 0Q120 20 96 12M150 40Q128 34 118 18" ${L} stroke-width="6"/>` + at(62, 92, 1, girl('love')) + petals(20, 3).replace(/translate\((\d+)/g, (_, a) => `translate(${a / 2}`),
  konpoint: () => bg('#fff') + `<path d="M96 146V60Q122 34 150 60V146Z" fill="#ffd45e" ${S}/><path d="M123 47V146M116 100h1M130 100h1" ${L} stroke-width="3"/>` + at(56, 94, .92, kon('happy')) + star(102, 40, 6) + star(138, 30, 7),
  croc: () => bg('#e9ddc7') + [0, 1].map(r => `<path d="M-5 ${46 + r * 48}H315" ${L} stroke-width="5"/>` + Array.from({length: 27}, (_, i) => { const h = 24 + (i * 7 + r * 5) % 14; return `<rect x="${2 + i * 11.300}" y="${44 + r * 48 - h}" width="10" height="${h}" rx="1.500" fill="${['#6cb8f5', '#fff', '#ffb9b0', '#ffd45e', '#8fb0ea'][(i * 3 + r) % 5]}" ${S} stroke-width="1.600"/>`; }).join('')).join('') + `<path d="M-5 130H315V160H-5Z" fill="#b98463" ${S}/>` + at(228, 78, .95, croc('ok', {book: 1})) + at(44, 92, .72, girl('shock')) + at(92, 104, .55, kon('ok')),
  konshock: () => bg('#fff') + burst(150, 150, 75, 94) + at(75, 94, 1, kon('shock')),
  crocproud: () => bg('#dff0ff') + tone(.7) + at(75, 92, .92, croc('happy')) + star(24, 60, 7) + star(128, 66, 6),
  read: () => bg('#cfe6ff') + tone(.4) + `<path d="M200 92H286V140H200Z" fill="#e2a676" ${S}/><path d="M200 92Q200 70 243 70Q286 70 286 92Z" fill="#c98a5c" ${S}/><rect x="235" y="84" width="16" height="19" rx="3" fill="#ffd45e" ${S}/>` + at(130, 74, .95, girl('talk', {pose: 'book'})) + at(58, 90, .78, kon('love')),
  clap: () => bg('#fff1cf') + at(228, 76, .95, croc('happy', {clap: 1})) + at(60, 80, .82, girl('happy', {pose: 'book'})) + at(112, 98, .6, kon('happy')) + `<path d="M190 100l-9-6M188 112l-11 2M266 100l9-6M268 112l11 2" ${L}/>` + star(24, 26, 7) + star(276, 26, 8) + star(100, 24, 5),
  thanks: () => bg('#fff') + burst(150, 150, 75, 94, '#ffe08a') + at(75, 96, .95, girl('love', {pose: 'book'})) + ['あ', 'き', 'の', 'ゆ'].map((c, i) => `<text x="${[18, 128, 26, 124][i]}" y="${[70, 74, 122, 126][i]}" font-family="Klee" font-size="19" fill="#2f7fd0" text-anchor="middle">${c}</text>`).join(''),
  hug: () => bg('#ffd9df') + tone(.5) + at(60, 92, .95, girl('happy')) + at(98, 100, .78, kon('happy'), 1),
  end: () => night + tiny(26) + `<path d="M40 100H262V150H40Z" fill="#fff" ${S}/><path d="M30 66H48V150H30Z" fill="#b98463" ${S}/><rect x="52" y="82" width="70" height="26" rx="12" fill="#fff" ${S}/>` + at(92, 82, .78, girl('sleep', {head: 1})) + at(150, 88, .72, kon('sleep', {head: 1})) + `<path d="M64 106Q160 92 270 110V152H58Z" fill="#6cb8f5" ${S}/><path d="M212 104Q200 98 188 102V122Q200 118 212 124Q224 118 236 122V102Q224 98 212 104Z" fill="#fff" ${S}/><text x="200" y="116" font-family="Klee" font-size="10" fill="${INK}" text-anchor="middle">あい</text><text x="225" y="116" font-family="Klee" font-size="10" fill="${INK}" text-anchor="middle">ほし</text>`
};
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="tone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.500" cy="3.500" r="1.300" fill="#6fa9e6"/></pattern></defs></svg>`;

// one speech bubble. Text length sets its width
function bubble(b, text, w) {
  const [, , , , x0, y, tx, ty, shout] = b, chars = text.length, fs = chars > 7 ? 15 : 18;
  const rx = Math.max(24, chars * fs * .5 + 11), ry = 19, x = Math.min(w - rx - 5, Math.max(rx + 5, x0));
  let shape;
  if (shout) {
    const n = 22, pts = Array.from({length: n}, (_, i) => { const a = i * 2 * Math.PI / n, k = i % 2 ? 1.260 : .98; return `${(x + Math.cos(a) * rx * k * .97).toFixed(1)} ${(y + Math.sin(a) * ry * k).toFixed(1)}`; });
    shape = `<path d="M${pts.join('L')}Z" fill="#fff" ${S}/>`;
  } else {
    const a = Math.atan2(ty - y, tx - x), p = k => `${(x + Math.cos(a + k) * rx * .93).toFixed(1)} ${(y + Math.sin(a + k) * ry * .93).toFixed(1)}`;
    shape = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" ${S}/><path d="M${p(.3)}L${tx} ${ty}L${p(-.3)}" fill="#fff" ${S}/><ellipse cx="${x}" cy="${y}" rx="${rx - 1.500}" ry="${ry - 1.500}" fill="#fff"/>`;
  }
  return `<g class="bub">${shape}<text x="${x}" y="${y + fs * .36}" font-family="Klee,sans-serif" font-size="${fs}" fill="${INK}" text-anchor="middle">${text}</text></g>`;
}
function panelSvg(p, text) {
  const w = p.w ? 300 : 150;
  return `<svg viewBox="0 0 ${w} 150" role="img">${SCENES[p.s]()}${bubble(p.b, text, w)}</svg>`;
}
