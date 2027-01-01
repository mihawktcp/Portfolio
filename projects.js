(() => {
const sec = document.getElementById('projects'), st = sec.querySelector('.stage');
const HUE = 135; // portfolio green
const c = (l, a = 1) => `hsla(${HUE},95%,${l}%,${a})`;

const css = document.createElement('style');
css.textContent = `
#projects .stage{display:block;padding:0;background:radial-gradient(ellipse at 35% 55%,#0b2a1cf2,#04140ff5 65%)}
#projects .stage>h2{position:absolute;top:72px;left:7vw;z-index:3;font-size:clamp(32px,5vw,64px)}
#projects .stage>canvas{position:absolute;inset:auto;left:1vw;top:70px;width:60%;height:calc(100% - 80px);pointer-events:none}
#projects .orbit{position:absolute;right:5vw;top:96px;bottom:112px;width:min(400px,38vw);perspective:1000px}
#projects .steps{position:absolute;bottom:92px;right:5vw;width:min(400px,38vw);justify-content:center;color:var(--ink);font-weight:600}
#projects .orbit .c{width:100%;max-height:100%;padding:24px;isolation:isolate;border:0;scrollbar-width:thin;
 transform:translate(-50%,-50%)!important;transition:opacity .45s,clip-path .6s;
 background:linear-gradient(var(--a),#7dff9e,#1f5c3d 20%,#1f5c3d 75%,#d4ff6a) ;
 clip-path:polygon(26px 0,100% 0,100% calc(100% - 26px),calc(100% - 26px) 100%,0 100%,0 26px)}
@property --a{syntax:'<angle>';inherits:false;initial-value:135deg}
#projects .orbit .c:not([inert]){animation:turn 6s linear infinite}
@keyframes turn{to{--a:495deg}}
#projects .orbit .c::before{content:"";position:absolute;inset:2px;z-index:-1;
 background:linear-gradient(#7dff9e0d 1px,#0000 1px) 0 0/100% 22px,linear-gradient(145deg,#124229,#071d13 45%);
 clip-path:polygon(25px 0,100% 0,100% calc(100% - 25px),calc(100% - 25px) 100%,0 100%,0 25px)}
#projects .orbit .c[inert]{opacity:0!important;clip-path:polygon(50% 48%,50% 48%,50% 52%,50% 52%,50% 52%,50% 48%)}
#projects .c h3{font-size:23px;line-height:1.25}
#projects .c>p b{color:var(--amber)}
#projects .shot{border:1px solid #7dff9e88;background:#f4f6f1}
#projects .c a.b,#projects .c summary{display:block;margin-top:14px;padding:12px 20px;border-radius:30px;text-align:center;font:600 15px Manrope,sans-serif;list-style:none;cursor:pointer}
#projects .c a.b{background:var(--cyan);color:var(--bg);box-shadow:0 0 18px #7dff9e66}
#projects .c summary{border:2px solid var(--cyan);color:var(--cyan)}
#projects .c summary::after{content:" +"}
#projects .c details[open] summary::after{content:" −"}
#projects .c summary:hover{background:#7dff9e22}
#projects .steps .b{margin:0;padding:12px 28px;font-size:15px;background:var(--cyan);color:var(--bg)}
#projects .steps .b:hover{box-shadow:0 0 24px #7dff9e}
@media(max-width:899px){
 #projects .stage>canvas{left:0;width:100%;top:104px;height:36%}
 #projects .orbit{right:4vw;width:92vw;top:calc(36% + 108px);bottom:76px}
 #projects .steps{right:0;width:100%;bottom:18px}
 #projects .shot{height:110px}}
@media(prefers-reduced-motion:reduce){#projects .orbit .c{animation:none!important;transition:none}}
`;
document.head.append(css);

// ---------- Closer layout and new buttons ----------
const css2 = document.createElement('style');
css2.textContent = `
@media(min-width:900px){
 #projects .stage{--cw:min(calc((100vh - 150px) * .81),calc(100% - 480px));--card:400px;--gap:24px}
 #projects .stage>canvas{width:var(--cw);left:calc((100% - var(--cw) - var(--card) - var(--gap)) / 2)}
 #projects .orbit,#projects .steps{right:auto;width:var(--card);left:calc((100% + var(--cw) - var(--card) + var(--gap)) / 2)}
}
#projects .c a.b,#projects .c summary,#projects .steps .b{position:relative;overflow:hidden;border:0;border-radius:0;font:600 15px Oxanium,sans-serif;letter-spacing:.06em;transition:filter .2s,letter-spacing .2s;
 clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)}
#projects .c a.b,#projects .steps .b{color:#04140f;box-shadow:none;background:linear-gradient(90deg,#7dff9e,#d4ff6a)}
#projects .c summary{color:#dfffe8;background:
 linear-gradient(#7dff9e,#7dff9e) left/4px 100% no-repeat,linear-gradient(#7dff9e,#7dff9e) right/4px 100% no-repeat,
 repeating-linear-gradient(115deg,#7dff9e1f 0 2px,#0000 2px 9px),#0d3a26}
#projects .c a.b::after,#projects .steps .b::after{content:"";position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(90deg,#0000,#fffc,#0000);transform:skewX(-20deg);animation:shine 3s ease-in-out infinite}
@keyframes shine{60%,100%{left:130%}}
#projects .c a.b:hover,#projects .c summary:hover,#projects .steps .b:hover{filter:brightness(1.2);letter-spacing:.12em;box-shadow:none}
#projects .c a.b:focus-visible,#projects .c summary:focus-visible,#projects .steps .b:focus-visible{outline:2px solid #fff;outline-offset:-6px}
#projects .steps .b{min-width:132px;padding:13px 24px}
#prev{clip-path:polygon(18px 0,100% 0,100% 100%,18px 100%,0 50%)!important}
#next{clip-path:polygon(0 0,calc(100% - 18px) 0,100% 50%,calc(100% - 18px) 100%,0 100%)!important}
#count{font-family:Oxanium,sans-serif;min-width:64px;text-align:center}
@media(prefers-reduced-motion:reduce){#projects .b::after{display:none}}
`;
document.head.append(css2);

const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
st.prepend(cv);
const x = cv.getContext('2d'), base = document.createElement('canvas'), g = base.getContext('2d');

// Helpers, in the coordinates of the 864 x 1152 reference
const path = (q, p, close) => { q.beginPath(); p.forEach(([a, b], i) => i ? q.lineTo(a, b) : q.moveTo(a, b)); if (close) q.closePath(); };
const poly = (p, fill, stroke, w = 1) => { path(g, p, true); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); } };
const line = (p, stroke, w = 1) => { path(g, p); g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); };
const oval = (a, b, rx, ry, fill, stroke, w = 1) => { g.beginPath(); g.ellipse(a, b, rx, ry, 0, 0, 6.283); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); } };

// Tower: centre, ground y, width, height, top-width ratio, twist
function tower(a, y, w, h, t = 1, tw = 0) {
  const n = Math.max(2, Math.round(h / 9)), rows = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, s = w / 2 * (1 + (t - 1) * u), dx = Math.sin(u * 3.6) * tw, yy = y - h * u;
    rows.push([[a - s + dx, yy], [a + dx * 1.8, yy + s * .45], [a + s + dx, yy], [a + dx * .2, yy - s * .45]]);
  }
  [[0, 1, .2], [1, 2, .1]].forEach(([i, j, al]) => poly([...rows.map(r => r[i]), ...rows.map(r => r[j]).reverse()], c(55, al), c(78, .8), 1.2));
  rows.forEach(r => line([r[0], r[1], r[2]], c(75, .35), .7));
  [.33, .66].forEach(f => [[0, 1], [1, 2]].forEach(([i, j]) => line(rows.map(r => [r[i][0] + (r[j][0] - r[i][0]) * f, r[i][1] + (r[j][1] - r[i][1]) * f]), c(72, .3), .6)));
  poly(rows[n], c(70, .25), c(85, .9), 1.2);
}
const mast = (a, y1, y2) => { line([[a, y1], [a, y2]], c(82, .8), 2); oval(a, y2, 3, 3, c(90)); };

const roads = [
  [[125,610],[300,545],[345,490],[300,455],[190,430],[170,400],[240,372],[330,355],[420,362],[540,385],[640,372],[700,395]],
  [[170,470],[300,520],[470,610],[610,690]],
  [[245,650],[420,590],[560,500],[650,465],[760,420]],
  [[505,485],[590,520],[700,575]]
];
const curve = p => p.slice(1).flatMap((b, i) => { const z = p[i], a = p[i-1] || z, d = p[i+2] || b;
  return Array.from({ length: 12 }, (_, s) => { const u = s / 12; return [0, 1].map(m => .5 * (2*z[m] + (b[m]-a[m])*u + (2*a[m]-5*z[m]+4*b[m]-d[m])*u*u + (3*z[m]-a[m]-3*b[m]+d[m])*u*u*u)); }); });
const routes = roads.map(curve);

function plinth() {
  const steel = (r, cols) => { const m = g.createLinearGradient(432 - r, 0, 432 + r, 0); cols.forEach((v, i) => m.addColorStop(i / (cols.length - 1), v)); return m; };
  const drum = (y, rx, ry, h, side, top, edge) => { g.beginPath(); g.ellipse(432, y + h, rx, ry, 0, 0, Math.PI); g.ellipse(432, y, rx, ry, 0, Math.PI, 0, true); g.fillStyle = side; g.fill(); oval(432, y, rx, ry, top, edge, 2); };
  drum(850, 370, 125, 55, steel(370, ['#080c0a','#343b37','#101512','#070a08']), '#161c19', '#3b453f');
  drum(838, 282, 98, 46, steel(282, ['#1e2421','#8a9590','#333b37','#a7b2ad','#1b211e']), steel(282, ['#2b322e','#6c7771','#252c28','#7b8680','#222825']), '#c2cec7');
  drum(822, 220, 76, 12, '#222a26', '#101613', '#aab6af');
  g.shadowColor = c(65); g.shadowBlur = 18;
  [[.15, 1.35], [1.8, 3], [3.35, 4.5], [4.95, 6.1]].forEach(([a, b]) => { g.beginPath(); g.ellipse(432, 826, 245, 84, 0, a, b); g.strokeStyle = c(72); g.lineWidth = 9; g.stroke(); });
  g.shadowBlur = 0;
  drum(806, 182, 62, 16, steel(182, ['#2c3430','#8b9690','#2b322e','#69746e']), steel(182, ['#343c38','#87928c','#2a312d']), '#c2cec7');
  for (let i = 0; i < 100; i++) { const a = i / 100 * Math.PI; line([[432 + Math.cos(a)*182, 807 + Math.sin(a)*62], [432 + Math.cos(a)*182, 820 + Math.sin(a)*62]], '#0b100d', 2); }
  const well = g.createRadialGradient(432, 806, 10, 432, 806, 150); well.addColorStop(0, c(60, .55)); well.addColorStop(1, '#0a1a12');
  oval(432, 806, 150, 49, well, c(78), 3);
  [[235, 838], [630, 838], [285, 752], [578, 752]].forEach(([a, b]) => { poly([[a-24,b],[a+24,b],[a+20,b+72],[a-20,b+72]], steel(282, ['#2a312d','#808b85','#303733']), '#b5c0ba', 2); oval(a, b + 17, 10, 7, '#0b100d', c(75), 2); });
}

function build() {
  const halo = g.createRadialGradient(432, 420, 30, 432, 420, 400);
  halo.addColorStop(0, c(45, .22)); halo.addColorStop(1, c(45, 0)); g.fillStyle = halo; g.fillRect(0, 0, 864, 1152);
  plinth();
  g.globalCompositeOperation = 'lighter';
  [-170,-100,-40,30,95,165].forEach(d => { const r = g.createLinearGradient(0, 806, 0, 580); r.addColorStop(0, c(70, .17)); r.addColorStop(1, c(70, 0));
    poly([[432 + d*.5 - 10, 806], [432 + d - 38, 580], [432 + d + 38, 580], [432 + d*.5 + 10, 806]], r); });
  // terrain contours and base map
  for (let i = 0; i < 9; i++) line(Array.from({ length: 121 }, (_, j) => { const a = j / 120 * 6.283, k = 1 - i * .07 + .045 * Math.sin(a * 7 + i * .5);
    return [432 + Math.cos(a) * 370 * k, 510 + Math.sin(a) * 160 * k]; }), c(65, .38), 1);
  poly([[150,500],[432,370],[720,480],[430,660]], c(50, .07), c(70, .3));
  // flyovers
  routes.forEach(r => [[-7, .8], [0, .3], [7, .8]].forEach(([o, al]) => line(r.map(([a, b]) => [a, b + o]), c(76, al), al > .5 ? 1.8 : 7)));
  // main towers, back to front
  mast(357, 275, 228); tower(355, 445, 52, 172, .7, -6);
  tower(478, 445, 50, 198, .72, 9);
  tower(538, 458, 44, 145, .8); mast(538, 313, 292);
  tower(243, 450, 46, 118, .85);
  for (let i = 0; i < 8; i++) tower(300 + (i % 2 ? 5 : -5), 458 - i * 15, i % 2 ? 34 : 48, 12);
  tower(590, 468, 54, 95); tower(590, 373, 40, 52); tower(590, 321, 24, 30, .5); mast(590, 291, 262);
  tower(632, 458, 34, 95); tower(672, 468, 32, 60);
  tower(522, 525, 40, 120); tower(489, 538, 46, 95); tower(395, 478, 34, 74);
  // low-rise blocks (fixed pattern)
  [[145,505],[165,478],[185,520],[215,535],[245,560],[200,465],[230,485],[265,475],[345,515],[370,540],[315,578],[350,590],[375,565],[405,610],[440,615],[470,600],[495,585],[540,560],[565,548],[590,505],[625,500],[655,515],[690,510],[715,530],[620,555],[650,565],[345,470],[370,495],[560,480],[505,470]]
   .sort((a, b) => a[1] - b[1]).forEach(([a, b], i) => tower(a, b, 20 + i * 7 % 17, 14 + i * 13 % 30));
  // geodesic dome
  oval(290, 535, 38, 14, c(55, .2), c(80, .9));
  g.beginPath(); g.ellipse(290, 535, 38, 38, 0, Math.PI, 0); g.strokeStyle = c(82, .9); g.stroke();
  for (let i = 0; i < 6; i++) { const r = 38 * Math.cos(i * .52); g.beginPath(); g.ellipse(290, 535, Math.abs(r), 38, 0, Math.PI, 0); g.stroke(); oval(290, 535 - i * 7, Math.sqrt(1444 - i * i * 49), 9, null, c(75, .35)); }
  // Lotus Tower, the centrepiece
  g.shadowColor = c(65); g.shadowBlur = 16;
  oval(432, 578, 50, 19, c(55, .3), c(85), 2); oval(432, 566, 45, 16, c(55, .3), c(85), 2);
  const shaft = [[410,562],[420,500],[422,330],[442,330],[444,500],[454,562]];
  poly(shaft, c(60, .35), c(88), 2);
  [-6, 0, 6].forEach(d => line([[432 + d * 2.4, 562], [432 + d, 500], [432 + d, 330]], c(85, .6)));
  oval(432, 322, 17, 6, c(60, .6), c(90), 2);
  const bulb = () => { g.beginPath(); g.moveTo(420, 320); g.bezierCurveTo(385, 285, 398, 235, 432, 215); g.bezierCurveTo(466, 235, 479, 285, 444, 320); g.closePath(); };
  bulb(); g.fillStyle = c(60, .32); g.fill(); g.strokeStyle = c(90); g.lineWidth = 2.5; g.stroke();
  g.save(); bulb(); g.clip();
  for (let row = 0; row < 6; row++) for (let col = -3; col <= 3; col++) { const a = 432 + col * 21 + (row % 2) * 10, b = 318 - row * 18;
    line([[a - 11, b], [a - 8, b - 14], [a, b - 24], [a + 8, b - 14], [a + 11, b]], c(88, .85), 1.2); }
  g.restore();
  poly([[424,215],[429,190],[435,190],[440,215]], c(70, .5), c(90)); mast(432, 190, 75);
  [175, 150, 128].forEach((y, i) => line([[425 + i, y], [439 - i, y]], c(85), 2));
  g.shadowBlur = 0;
  // compass, data poles and readouts
  oval(170, 342, 17, 17, null, c(75, .8));
  poly([[170,318],[175,337],[194,342],[175,347],[170,366],[165,347],[146,342],[165,337]], c(60, .3), c(85, .8));
  [[145,480,405],[267,390,270],[708,470,360],[538,690,590],[372,665,575],[680,640,560]].forEach(([a, y1, y2]) => mast(a, y1, y2));
  [[110,392],[640,272],[685,620],[305,660]].forEach(([a, b]) => [46, 30, 40, 22].forEach((w, i) => { g.fillStyle = c(75, i ? .35 : .8); g.fillRect(a, b + i * 9, w, 3); }));
}

let W = 0, H = 0, k = 1, ox = 0, oy = 0, on = false;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function size() {
  W = cv.clientWidth; H = cv.clientHeight; const r = Math.min(devicePixelRatio, 1.5);
  cv.width = W * r; cv.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
  k = Math.min(W / 760, H / 940); ox = W / 2 - 432 * k; oy = (H - 940 * k) / 2 - 65 * k;
  base.width = Math.ceil(864 * k * r); base.height = Math.ceil(1152 * k * r);
  g.setTransform(k * r, 0, 0, k * r, 0, 0); build();
}
function frame(ms) {
  if (!on) return;
  if (!calm) requestAnimationFrame(frame);
  const t = calm ? 0 : ms / 1000;
  x.clearRect(0, 0, W, H);
  x.save(); x.translate(ox, oy); x.scale(k, k); x.drawImage(base, 0, 0, 864, 1152);
  x.globalCompositeOperation = 'lighter';
  routes.forEach((r, i) => { for (let j = 0; j < 5; j++) { const p = r[Math.floor((t * .09 + j / 5 + i * .07) % 1 * r.length)];
    x.fillStyle = c(85); x.fillRect(p[0] - 4, p[1] - 2, 8, 4); x.fillStyle = c(65, .25); x.fillRect(p[0] - 10, p[1] - 6, 20, 12); } });
  const beat = .5 + .5 * Math.sin(t * 2), glow = x.createRadialGradient(432, 268, 5, 432, 268, 85);
  glow.addColorStop(0, c(75, .25 + .3 * beat)); glow.addColorStop(1, c(60, 0)); x.fillStyle = glow; x.fillRect(345, 180, 175, 175);
  for (let i = 0; i < 60; i++) { const u = (t * .07 + i * .131) % 1; x.fillStyle = c(82, .8 * (1 - u)); x.fillRect(432 + Math.sin(i * 12.9) * (130 + u * 190), 800 - u * 420, 3, 5); }
  x.strokeStyle = c(80, .4); x.lineWidth = 2; x.beginPath(); x.ellipse(432, 600 - (t * 60) % 320, 260, 70, 0, 0, 6.283); x.stroke();
  x.strokeStyle = c(85); x.lineWidth = 4; x.setLineDash([55, 35]); x.lineDashOffset = -t * 45;
  x.beginPath(); x.ellipse(432, 806, 150, 49, 0, 0, 6.283); x.stroke();
  x.restore();
}
const ai = document.getElementById('ai'); let reopen = false;
addEventListener('resize', () => { if (on) { size(); if (calm) frame(0); } });
new IntersectionObserver(([e]) => {
  const was = on; on = e.isIntersecting;
  if (on && !was) { size(); requestAnimationFrame(frame); }
  // fold the assistant away so it does not cover the model
  if (ai && on !== was) { if (on) { reopen = ai.open; ai.open = false; } else if (reopen) ai.open = true; }
}).observe(sec);
})();
