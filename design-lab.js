/* design-lab.js : CAD + SketchUp "drafting table" for the portfolio.
   No libraries. Only the drawing on screen is loaded. */
(() => {
/* ---------- EDIT YOUR CONTENT HERE ---------- */
const DIR = 'images/';
const P = [
  {tab:'Coastal Region', title:'Coastal Regional Planning', tool:'CAD', stage:'2nd year project',
  text:'Drawing prepared for a coastal regional planning project.',
  sheets:[['CAD_C.png','Coastal regional planning drawing']]},
 {tab:'Bakery Junction CAD', title:'Dehiwala Bakery Junction', tool:'CAD', stage:'Proposal',
  text:'Drawing prepared for a proposal at Bakery Junction, Dehiwala.',
  sheets:[['CAD_Dehiwala.jpg','Bakery Junction proposal']]},
 {tab:'Bakery Junction 3D', title:'Dehiwala Bakery Junction: 3D Proposal', tool:'SketchUp', stage:'3D proposal',
  text:'SketchUp views of the proposed junction, compared with the existing situation.',
  sheets:[['D_Proposed.jpg','Proposed design'],
          ...[1,2,3,4,5,6,7,8].map(n => ['D_'+n+'.jpg','Proposal view '+n]),
          {before:'D_Exist.jpg', after:'D_Proposed.jpg', cap:'Existing and proposed (drag the line)'},
          ['D_Exist.jpg','Existing situation']]},
 {tab:'KKS Hub', title:'KKS Coastal Tourism & Seafood Experience Hub', tool:'CAD', stage:'Proposal | Jaffna',
  text:'Promoting sustainable coastal tourism and local economic development in KKS.',
  sheets:[['CAD_KKS.jpg','Proposed KKS hub']]},
   {tab:'Dehiwala 3D', title:'Dehiwala Bakery Junction: 3D Proposal', tool:'SketchUp', stage:'3D proposal',
  text:'The existing junction, the proposed design and SketchUp views of the proposal.',
  sheets:[['D_Exist.jpg','Existing situation'],
          ['D_Proposed.jpg','Proposed design'],
          ...[1,2,3,4,5,6,7,8].map(n => ['D_'+n+'.jpg','Proposal view '+n]),
          {before:'D_Exist.jpg', after:'D_Proposed.jpg', cap:'Existing and proposed (drag the line)'}]},
 {tab:'Kandy Transit City', title:'Transit City Planning, Kandy', tool:'CAD', stage:'Proposal',
  text:'Street section, skyline before and after, and the proposed waterfront.',
  sheets:[['CAD_R1.jpg','Road cross section'],
          {before:'CAD_SLN.jpg', after:'CAD_SLE.jpg', cap:'Skyline: existing and envisioned (drag the line)'},
          ['CAD_W.jpg','Proposed waterfront development']]},
 {tab:'Dehiwala Flyover', title:'Flyover Proposal, Dehiwala Railway Station', tool:'SketchUp', stage:'3D proposal',
  text:'3D model views of a flyover proposed near Dehiwala railway station.',
  sheets:[1,2,3,4,5].map(n => ['SUD_'+n+'.png','Flyover model, view '+n])},
 {tab:'Karapitiya', title:'Land Use Planning, Karapitiya', tool:'SketchUp', stage:'3D walkthrough',
  text:'Eight views that explain the proposal.',
  sheets:[1,2,3,4,5,6,7,8].map(n => ['SUK_'+n+'.png','Proposal view '+n])}
];
/* Tip: add  role:'what you did'  to any project above and it will be shown. */
/* -------------------------------------------- */

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = `
#design .dl-lead{opacity:.85;margin-bottom:18px}
.dl-step{font:600 14px Oxanium,sans-serif;color:var(--cyan);margin-bottom:8px}
.dl-tabs{display:flex;flex-wrap:wrap;gap:8px}
.dl-tabs .b{margin:0}
.dl-tabs .b small{display:block;opacity:.7;font-weight:400}
.dl-desk{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:16px;margin-top:16px;align-items:start}
.dl-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}
.dl-bar .b{margin:0}
.dl-count{margin-right:auto;font:600 15px Oxanium,sans-serif;color:var(--amber)}
.dl-nav{--cut:polygon(0 0,100% 16px,100% calc(100% - 16px),0 100%);position:absolute;top:50%;z-index:3;transform:translateY(-50%);width:46px;height:112px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border:0;background:none;color:#eaffef;cursor:pointer;isolation:isolate;filter:drop-shadow(0 0 6px #39ff8899)}
.dl-nav::before,.dl-nav::after{content:"";position:absolute;clip-path:var(--cut);z-index:-1;transition:background .25s,opacity .25s}
.dl-nav::before{inset:0;background:linear-gradient(#39ff88,#39ff8833 50%,#39ff88);opacity:.85}
.dl-nav::after{inset:1.5px;background:#04140f8c;backdrop-filter:blur(3px)}
.dl-prev{left:0;--cut:polygon(0 0,100% 16px,100% calc(100% - 16px),0 100%)}
.dl-next{right:0;--cut:polygon(0 16px,100% 0,100% 100%,0 calc(100% - 16px))}
.dl-nav i{display:flex}
.dl-nav i::before,.dl-nav i::after{content:"";width:10px;height:10px;margin:0 -2px;border:solid #7dff9e;border-width:2px 2px 0 0;rotate:45deg;animation:dlFlow 1.4s ease-in-out infinite}
.dl-nav i::after{animation-delay:.25s}
.dl-prev i{transform:scaleX(-1)}
.dl-nav span{font:600 9px Oxanium,sans-serif;letter-spacing:.18em;text-transform:uppercase}
.dl-nav:hover::after,.dl-nav:focus-visible::after{background:#0d5a32e6}
.dl-nav:focus-visible::before{background:#fff;opacity:1}
.dl-nav:hover{filter:drop-shadow(0 0 14px #39ff88)}
.dl-nav[hidden]{display:none}
.dl-next.nudge{animation:dlNudge 1.1s ease-in-out 4}
@keyframes dlFlow{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes dlNudge{50%{filter:drop-shadow(0 0 20px #39ff88) brightness(1.5)}}
.dl-bar .b,dialog.dl-view .dl-close{border:0;border-radius:0;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);background:linear-gradient(135deg,#7dff9e40,#0a2418 55%);box-shadow:inset 0 -2px #39ff88;color:var(--ink);font-family:Oxanium,sans-serif;letter-spacing:.06em;padding:9px 18px}
.dl-bar .b:hover,.dl-bar .b:focus-visible,.dl-bar .b[aria-pressed=true],dialog.dl-view .dl-close:hover,dialog.dl-view .dl-close:focus-visible{background:var(--cyan);color:var(--bg)}
.dl-hint{margin:8px 0;max-width:none;font-size:14px}
.dl-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px}
.dl-thumbs button{position:relative;height:56px;padding:0;border:2px solid #7dff9e44;background:#fff;cursor:pointer;opacity:.6}
.dl-thumbs img{width:100%;height:100%;object-fit:cover;display:block}
.dl-thumbs b{position:absolute;left:0;bottom:0;padding:0 6px;font-size:11px;background:#04140f;color:var(--ink)}
.dl-thumbs button[aria-current=true]{border-color:var(--amber);opacity:1;box-shadow:0 0 14px #ffd96688}
.dl-grab{position:absolute;top:76%;left:var(--cut);transform:translateX(-50%);white-space:nowrap;padding:8px 14px;border-radius:30px;background:var(--amber);color:#04140f;font:600 13px Manrope,sans-serif;pointer-events:none}
.dl-stage{position:relative;height:min(68vh,620px);overflow:hidden;border:1px solid #7dff9e55;cursor:crosshair;
 background:#06201ad9 linear-gradient(#7dff9e14 1px,transparent 1px) 0 0/28px 28px;touch-action:pan-y}
.dl-stage::before{content:"";position:absolute;inset:0;pointer-events:none;
 background:linear-gradient(90deg,#7dff9e14 1px,transparent 1px) 0 0/28px 28px}
.dl-art{position:absolute;inset:14px}
.dl-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;user-select:none;transition:filter .4s}
.dl-stage.blue img{filter:invert(1) hue-rotate(100deg) saturate(1.6);mix-blend-mode:screen}
.dl-stage.in .dl-art{animation:dlWipe 1s cubic-bezier(.6,0,.2,1)}
.dl-stage.tour .dl-art>img{animation:dlDrift 5s linear forwards}
.dl-scan{position:absolute;top:0;bottom:0;left:0;width:2px;background:#7dff9e;box-shadow:0 0 22px 6px #7dff9e88;opacity:0;pointer-events:none}
.dl-stage.in .dl-scan{animation:dlScan 1s cubic-bezier(.6,0,.2,1)}
@keyframes dlWipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes dlScan{from{left:0;opacity:1}to{left:100%;opacity:1}}
@keyframes dlDrift{to{transform:scale(1.06)}}
.dl-h,.dl-v{position:absolute;pointer-events:none;background:#7dff9e55;opacity:0}
.dl-h{left:0;right:0;height:1px}.dl-v{top:0;bottom:0;width:1px}
.dl-stage:hover .dl-h,.dl-stage:hover .dl-v{opacity:1}
.dl-after{position:absolute;inset:0;clip-path:inset(0 0 0 var(--cut));background:#06201a}
.dl-line{position:absolute;top:0;bottom:0;left:var(--cut);width:2px;background:var(--amber);pointer-events:none}
.dl-range{position:absolute;inset:0;width:100%;opacity:0;cursor:ew-resize}
.dl-range:focus-visible+.dl-line{box-shadow:0 0 16px 4px var(--amber)}
.dl-pill{position:absolute;bottom:6px;font:600 11px Oxanium,sans-serif;padding:2px 10px;border:1px solid var(--amber);background:#04140fe6;pointer-events:none}
.dl-block{border:1px solid #7dff9e55;background:#0a2418dd;font-family:Oxanium,sans-serif}
.dl-block>div{padding:10px 14px;border-bottom:1px solid #7dff9e33}
.dl-block b{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--cyan)}
.dl-block h3{font:700 19px/1.25 Syne,sans-serif}
dialog.dl-view{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;border:0;background:#020b08f7;color:var(--ink);overflow:hidden;touch-action:none}
dialog.dl-view img{width:100%;height:100%;object-fit:contain;cursor:grab;user-select:none}
dialog.dl-view .dl-close{position:absolute;top:14px;right:14px;margin:0}
dialog.dl-view .dl-nav[hidden]{display:none}
dialog.dl-view p{position:absolute;left:14px;right:14px;max-width:none;text-align:center;bottom:12px;background:#04140fcc;padding:4px 10px;font-size:13px}
@media(max-width:800px){.dl-desk{grid-template-columns:minmax(0,1fr)}.dl-stage{height:50vh}.dl-nav{width:38px;height:92px}.dl-nav span{letter-spacing:.08em}.dl-count{width:100%}}
@media(max-width:700px){nav{left:8px;right:8px;top:8px;flex-wrap:wrap;justify-content:center;border-radius:20px}nav a{padding:4px 10px}#sys{top:84px}body.dl-focus #sys,body.dl-focus #ai{display:none}}
@media(prefers-reduced-motion:reduce){.dl-stage *{animation:none!important}}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

/* section, nav link */
const sec = document.createElement('section');
sec.id = 'design'; sec.className = 'sheet';
sec.innerHTML = `<h2>Design Lab</h2>
<p class="dl-lead">From drawing board to 3D: CAD drawings and SketchUp models from my planning projects.</p>
<p class="dl-step">Choose a project</p>
<div class="dl-tabs">${P.map((p,i)=>`<button class="b" data-p="${i}">${p.tab}<small>${p.tool} · ${p.sheets.length} ${p.sheets.length>1?'views':'view'}</small></button>`).join('')}</div>
<div class="dl-desk">
 <div class="dl-main">
  <div class="dl-bar"><span class="dl-count"></span>
   <button class="b" data-a="play"></button>
   <button class="b" data-a="blue" aria-pressed="false">Blueprint colours</button>
   <button class="b" data-a="zoom">&#10530; Full screen</button></div>
  <div class="dl-stage"><div class="dl-art"></div><i class="dl-scan"></i><i class="dl-h"></i><i class="dl-v"></i>
   <button class="dl-nav dl-prev" data-a="prev" aria-label="Previous image"><i></i><span>Back</span></button>
   <button class="dl-nav dl-next" data-a="next" aria-label="Next image"><i></i><span>Next</span></button></div>
  <p class="dl-hint"></p>
  <div class="dl-thumbs"></div>
 </div>
 <aside class="dl-block" aria-live="polite"></aside>
</div>`;
const contact = document.getElementById('contact');
contact.before(sec);
const link = document.createElement('a');
link.href = '#design'; link.textContent = 'Design';
document.querySelector('nav a[href="#contact"]').before(link);

const $ = s => sec.querySelector(s);
const stage = $('.dl-stage'), art = $('.dl-art'), block = $('.dl-block');
const playBtn = $('[data-a=play]'), blueBtn = $('[data-a=blue]'), zoomBtn = $('[data-a=zoom]'), thumbs = $('.dl-thumbs'), nextBtn = $('.dl-next');
let shown = -1, p = 0, k = 0, playing = !calm, seen = false, timer, sweep;

const img = (file, alt) => {
  const e = new Image(); e.alt = alt; e.draggable = false; e.decoding = 'async';
  e.onerror = () => { e.replaceWith(Object.assign(document.createElement('p'), {textContent:'Image not found: '+DIR+file})); };
  e.src = DIR + file; return e;
};

function schedule(){
  clearTimeout(timer);
  const tour = P[p].tool === 'SketchUp' && playing && seen && !view.open;
  stage.classList.toggle('tour', tour);
  if (tour) timer = setTimeout(() => show(p, k+1), 5000);
}

function show(np, nk){
  p = np; const pr = P[p], n = pr.sheets.length; k = (nk+n)%n;
  const s = pr.sheets[k], cap = s.cap || s[1];
  cancelAnimationFrame(sweep);
  art.textContent = '';
  if (s.before) {
    art.append(img(s.before,'Existing skyline View'));
    const top = document.createElement('div'); top.className = 'dl-after';
    top.append(img(s.after,'Envisioned skyline View')); art.append(top);
    art.insertAdjacentHTML('beforeend', `<input class="dl-range" type="range" min="0" max="100" value="50" aria-label="Compare existing and envisioned skyline"><i class="dl-line"></i><span class="dl-grab">&#8596; Drag to compare</span>
      <span class="dl-pill" style="left:0">Existing</span><span class="dl-pill" style="right:0">Envisioned</span>`);
    const range = art.querySelector('input'), cut = v => { range.value = v; art.style.setProperty('--cut', v+'%'); };
    range.oninput = () => { cancelAnimationFrame(sweep); cut(range.value); };
    cut(50);
    if (!calm) { let t0; const step = t => { t0 ??= t; const x = Math.min(1,(t-t0)/2600); cut(50+38*Math.sin(x*Math.PI*2)); if (x<1) sweep = requestAnimationFrame(step); }; sweep = requestAnimationFrame(step); }
  } else art.append(img(s[0], cap));

  stage.classList.remove('in'); void stage.offsetWidth; stage.classList.add('in');
  const row = (a,b) => `<div><b>${a}</b>${b}</div>`;
  block.innerHTML = `<div><b>Project</b><h3>${pr.title}</h3></div>` + row('Showing',cap) + row('About',pr.text) +
    (pr.role ? row('My role',pr.role) : '') + row('Tool',pr.tool) + row('Stage',pr.stage) + row('Sheet',(k+1)+' / '+n);
  if (shown !== p) {   // previews are built only for the project on screen
    shown = p;
    thumbs.innerHTML = '';
    if (n>1) pr.sheets.forEach((t,i) => {
      const b = document.createElement('button'); b.setAttribute('aria-label', 'Show image '+(i+1)+': '+(t.cap||t[1]));
      b.append(img(t.after||t[0], '')); b.insertAdjacentHTML('beforeend','<b>'+(i+1)+'</b>');
      b.onclick = () => { playing = false; show(p,i); }; thumbs.append(b);
    });
  }
  [...thumbs.children].forEach((b,i)=> b.setAttribute('aria-current', i===k));
  $('.dl-count').textContent = 'Image '+(k+1)+' of '+n;
  $('.dl-hint').textContent = s.before ? 'Drag the yellow handle to compare. Press Next or tap a small picture for more.'
    : n>1 ? 'Press Next, swipe, or tap a small picture to see more. Tap the image to enlarge.' : 'Tap the image to enlarge it.';
  sec.querySelectorAll('[data-p]').forEach((b,i)=> b.setAttribute('aria-pressed', i===p));
  sec.querySelectorAll('.dl-stage .dl-nav').forEach(b => b.hidden = n<2);
  playBtn.hidden = pr.tool !== 'SketchUp'; playBtn.textContent = playing ? '❚❚ Pause slideshow' : '▶ Play slideshow';
  blueBtn.hidden = pr.tool !== 'CAD';
  stage.classList.toggle('blue', pr.tool==='CAD' && blueBtn.getAttribute('aria-pressed')==='true');
  schedule();
}

/* full screen inspector: wheel or pinch to zoom, drag to pan */
const view = document.createElement('dialog');
view.className = 'dl-view';
view.innerHTML = `<img alt=""><button class="b dl-close">&#10005; Close</button>
<button class="dl-nav dl-prev" aria-label="Previous image"><i></i><span>Back</span></button>
<button class="dl-nav dl-next" aria-label="Next image"><i></i><span>Next</span></button><p></p>`;
document.body.append(view);
const big = view.querySelector('img');
let z = 1, x = 0, y = 0; const pts = new Map();
const paint = () => big.style.transform = `translate(${x}px,${y}px) scale(${z})`;
const zoomAt = (nz, cx, cy) => {
  nz = Math.max(1, Math.min(8, nz));
  const ox = cx - innerWidth/2, oy = cy - innerHeight/2;
  x = ox - (ox-x)*nz/z; y = oy - (oy-y)*nz/z; z = nz;
  if (z===1) x = y = 0; paint();
};
const reset = () => { z = 1; x = y = 0; paint(); };
view.addEventListener('wheel', e => { e.preventDefault(); zoomAt(z*(e.deltaY<0?1.2:1/1.2), e.clientX, e.clientY); }, {passive:false});
big.onpointerdown = e => { pts.set(e.pointerId,e); big.setPointerCapture(e.pointerId); };
big.onpointermove = e => {
  const old = pts.get(e.pointerId); if (!old) return;
  if (pts.size === 2) {
    const o = [...pts.values()].find(q => q.pointerId !== e.pointerId);
    const d0 = Math.hypot(old.clientX-o.clientX, old.clientY-o.clientY), d1 = Math.hypot(e.clientX-o.clientX, e.clientY-o.clientY);
    if (d0) zoomAt(z*d1/d0, (e.clientX+o.clientX)/2, (e.clientY+o.clientY)/2);
  } else if (z>1) { x += e.clientX-old.clientX; y += e.clientY-old.clientY; paint(); }
  pts.set(e.pointerId,e);
};
big.onpointerup = big.onpointercancel = e => pts.delete(e.pointerId);
big.ondblclick = reset;
view.querySelector('.dl-close').onclick = () => view.close();
view.onclose = () => { pts.clear(); schedule(); };
let list = [], at = 0;
function viewShow(i){
  at = (i+list.length)%list.length;
  big.src = DIR+list[at].file; big.alt = list[at].cap; reset();
  view.querySelector('p').textContent = (at+1)+' of '+list.length+' · '+list[at].cap+' · Scroll or pinch to zoom, drag to move';
}
function inspect(){
  list = P[p].sheets.flatMap((s,i) => s.before
    ? [{i, file:s.before, cap:'Existing skyline'}, {i, file:s.after, cap:'Envisioned skyline'}]
    : [{i, file:s[0], cap:s[1]}]);
  view.querySelectorAll('.dl-nav').forEach(b => b.hidden = list.length<2);
  view.showModal(); viewShow(list.findIndex(o => o.i===k)); schedule();
}
view.querySelector('.dl-prev').onclick = () => viewShow(at-1);
view.querySelector('.dl-next').onclick = () => viewShow(at+1);

/* events */
sec.querySelectorAll('[data-p]').forEach((b,i)=> b.onclick = () => { playing = !calm; show(i,0); });
sec.querySelector('[data-a=prev]').onclick = () => { playing = false; show(p,k-1); };
sec.querySelector('[data-a=next]').onclick = () => { playing = false; show(p,k+1); };
playBtn.onclick = () => { playing = !playing; playBtn.textContent = playing?'❚❚ Pause slideshow':'▶ Play slideshow'; schedule(); };
blueBtn.onclick = () => { const on = blueBtn.getAttribute('aria-pressed')!=='true'; blueBtn.setAttribute('aria-pressed',on); stage.classList.toggle('blue',on); };
zoomBtn.onclick = inspect;
art.addEventListener('click', e => { if (e.target.tagName==='IMG' && !P[p].sheets[k].before) inspect(); });
stage.onpointermove = e => {
  const r = stage.getBoundingClientRect(), px = e.clientX-r.left, py = e.clientY-r.top;
  $('.dl-h').style.top = py+'px'; $('.dl-v').style.left = px+'px';
};

let sx = null;
stage.addEventListener('pointerdown', e => { sx = e.pointerType==='touch' && !e.target.closest('button,input') ? e.clientX : null; });
stage.addEventListener('pointerup', e => {
  if (sx===null || P[p].sheets.length<2) return;
  const d = e.clientX-sx; sx = null;
  if (Math.abs(d)>50) { playing = false; show(p, k+(d<0?1:-1)); }
});
addEventListener('keydown', e => {
  const d = e.key==='ArrowRight' ? 1 : e.key==='ArrowLeft' ? -1 : 0;
  if (!d || e.target.closest('input,select,textarea')) return;
  if (view.open) viewShow(at+d);
  else if (seen && P[p].sheets.length>1) { playing = false; show(p,k+d); }
});

/* load nothing until the visitor gets close; tour runs only while visible */
let loaded = false;
new IntersectionObserver(([e], o) => { if (e.isIntersecting && !loaded) { loaded = true; show(0,0); o.disconnect(); } }, {rootMargin:'300px'}).observe(sec);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; document.body.classList.toggle('dl-focus', seen); if (seen) nextBtn.classList.add('nudge'); if (loaded) schedule(); }, {threshold:.3}).observe(stage);

/* M.A.A.R.A: "design", "cad" or "sketchup" */
document.addEventListener('submit', e => {
  const q = document.getElementById('q');
  if (e.target.id !== 'f' || !/design|cad|sketch/i.test(q.value)) return;
  e.preventDefault(); e.stopPropagation(); q.value = '';
  document.getElementById('say').textContent = 'Opening the Design Lab.';
  sec.scrollIntoView({behavior:'smooth'});
}, true);
})();
