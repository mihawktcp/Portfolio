/* M.A.A.R.A holographic core. Add after all other scripts in index.html. */
(() => {
  const TAU = Math.PI * 2, W = 1344, H = 756, CX = 668, CY = 352, R = 338;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = (a, l = 65) => `hsla(135,85%,${l}%,${a})`;

  // seeded random: the shards look the same on every visit
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* ---------- geometry made once ---------- */
  const shards = (n, r, spread, len) => Array.from({ length: n }, () => ({
    a: rnd() * TAU, r: r + (rnd() - .5) * (rnd() - .5) * spread * 3,
    l: 2 + rnd() * rnd() * len, w: 1 + rnd() * 3, o: .25 + rnd() * .75, radial: rnd() < .25
  }));
  const ringA = shards(800, 212, 40, 16), ringB = shards(360, 118, 42, 20), cloud = shards(650, 180, 190, 9);
  const rays = Array.from({ length: 80 }, () => ({ a: rnd() * TAU, r0: 90 + rnd() * 180, l: 25 + rnd() * 100, o: .1 + rnd() * .5 }));

  /* ---------- helpers ---------- */
  function line(c, x1, y1, x2, y2, col, w = 1) {
    c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  function arc(c, x, y, r, a0, a1, col, w = 1, dash) {
    c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []);
    c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); c.setLineDash([]);
  }
  function oval(c, x, y, rx, ry, rot, a0, a1, col, w = 1, dash) {
    c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []);
    c.beginPath(); c.ellipse(x, y, rx, ry, rot, a0, a1); c.stroke(); c.setLineDash([]);
  }
  function glow(c, x, y, r, a, l = 65) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, G(a, l)); g.addColorStop(1, G(0, l));
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }

  /* ---------- room behind the hologram ---------- */
  function room(c) {
    glow(c, CX, CY, 620, .13, 35);
    // ceiling rings
    for (let i = 0; i < 3; i++) oval(c, CX, -60, 520 + i * 130, 120 + i * 35, 0, 0, Math.PI, 'rgba(150,190,170,.10)', 10);
    // glass walls, desks and screens
    [0, 1].forEach(side => {
      c.save(); if (side) { c.translate(W, 0); c.scale(-1, 1); }
      c.fillStyle = 'rgba(90,140,115,.07)'; c.fillRect(0, 200, 300, 390);
      for (let x = 0; x <= 300; x += 75) line(c, x, 200, x, 590, 'rgba(150,200,175,.16)', 3);
      line(c, 0, 200, 300, 215, 'rgba(150,200,175,.2)', 4);
      line(c, 0, 248, 55, 250, 'rgba(235,255,245,.55)', 7); line(c, 95, 258, 165, 260, 'rgba(235,255,245,.4)', 5);
      for (let i = 0; i < 4; i++) {
        const x = 12 + i * 66, y = 448 + (i % 2) * 26;
        c.fillStyle = 'rgba(60,200,170,.18)'; c.fillRect(x, y, 38, 25);
        c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(x - 12, y + 34, 66, 10); c.fillRect(x + 8, y + 44, 24, 70);
      }
      c.restore();
    });
    line(c, 0, 640, W, 640, 'rgba(150,200,175,.07)', 2);
  }

  /* ---------- side HUD: arcs, dials, panels, waveforms ---------- */
  function hudSide(c, t, level) {
    // large curved scale
    const x = 560, a0 = Math.PI - .66, a1 = Math.PI + .66;
    arc(c, x, 378, 472, a0, a1, G(.75), 3);
    arc(c, x, 378, 462, a0, a1, G(.45), 7, [1, 9]);
    arc(c, x, 378, 418, a0 + .08, a1 - .08, G(.3), 1, [3, 6]);
    [a0, a1].forEach(a => arc(c, x, 378, 472, a - .012, a + .012, G(1, 75), 14));
    c.fillStyle = G(1, 70); c.beginPath(); c.moveTo(78, 371); c.lineTo(78, 385); c.lineTo(66, 378); c.fill();
    line(c, 82, 378, 300, 378, G(.45));
    // waveforms: move more while MAARA speaks
    const wave = (wx, wy, rot, n, amp) => {
      c.save(); c.translate(wx, wy); c.rotate(rot);
      for (let i = 0; i < n; i++) {
        const env = Math.sin(Math.PI * (i + .5) / n);
        const h = 2 + env * amp * (.25 + level * .9) * Math.abs(Math.sin(i * 1.7 + t * (3 + level * 9)) + .5 * Math.sin(i * .9 - t * 5));
        line(c, i * 5, -h, i * 5, h, G(.85), 2.5);
      }
      c.restore();
    };
    wave(142, 378, 0, 24, 30); wave(188, 205, -1.12, 17, 24); wave(194, 558, 1.12, 17, 24);
    // circular dials
    [[308, 176, 46, 1], [320, 562, 42, -1]].forEach(([dx, dy, r, d]) => {
      glow(c, dx, dy, r * 1.3, .12);
      arc(c, dx, dy, r, 0, TAU, G(.5));
      arc(c, dx, dy, r - 7, t * d * .6, t * d * .6 + 4.4, G(.9), 4);
      arc(c, dx, dy, r - 15, 0, TAU, G(.4), 3, [2, 5]);
      arc(c, dx, dy, r * .38, -t * d, -t * d + 5, G(.85), 2);
      arc(c, dx, dy, 4, 0, TAU, G(1, 80), 4);
      line(c, dx + r, dy + d * 14, dx + r + 58, dy + d * 46, G(.35));
    });
    // small data panels
    [[178, 250, .1], [172, 470, -.14]].forEach(([px, py, rot], k) => {
      c.save(); c.translate(px, py); c.rotate(rot);
      c.fillStyle = G(.07); c.fillRect(0, 0, 84, 40);
      c.strokeStyle = G(.55); c.lineWidth = 1; c.strokeRect(0, 0, 84, 40);
      arc(c, 16, 20, 10, t, t + 4.5, G(.8), 2);
      for (let i = 0; i < 12; i++) line(c, 34 + i * 4, 33, 34 + i * 4, 33 - 4 - 18 * Math.abs(Math.sin(i * 1.3 + k + t * .8)), G(.7), 2);
      line(c, 34, 8, 74, 8, G(.6), 2);
      c.restore();
    });
  }
  function callout(c, x, y, tx, ty, title) {
    line(c, x, y, tx, ty, G(.5)); line(c, tx, ty, tx + (tx > CX ? 80 : -80), ty, G(.5));
    const left = tx > CX ? tx + 6 : tx - 86;
    c.fillStyle = G(.95, 80); c.font = '600 9px Manrope,monospace'; c.fillText(title, left, ty - 6);
    for (let i = 0; i < 3; i++) line(c, left, ty + 7 + i * 6, left + 66 - i * 17, ty + 7 + i * 6, G(.45), 2);
    arc(c, x, y, 2.5, 0, TAU, G(1, 80), 2);
  }

  /* ---------- the sphere ---------- */
  function ring(c, list, t, speed, sx, sy) {
    list.forEach(p => {
      const a = p.a + t * speed, ca = Math.cos(a), sa = Math.sin(a);
      const x = CX + ca * p.r * sx, y = CY + sa * p.r * sy;
      const dx = p.radial ? ca : -sa, dy = p.radial ? sa : ca;
      line(c, x, y, x + dx * p.l, y + dy * p.l, G(p.o * (.75 + .25 * Math.sin(t * 3 + p.a * 9)), 55 + p.o * 25), p.w);
    });
  }
  function sphere(c, t, level) {
    glow(c, CX, CY, R * 1.05, .16, 45);
    // glass shell: bright rim
    const g = c.createRadialGradient(CX, CY, R * .72, CX, CY, R);
    g.addColorStop(0, G(0)); g.addColorStop(.9, G(.1, 45)); g.addColorStop(1, G(.34, 55));
    c.fillStyle = g; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
    arc(c, CX, CY, R, 0, TAU, G(.6), 1.5);
    arc(c, CX, CY, R - 7, 2.5, 4.3, G(.5, 80), 3); arc(c, CX, CY, R - 9, -.5, .8, G(.3), 2);
    // faint meridians
    for (let i = 0; i < 5; i++) {
      const k = Math.abs(Math.cos(t * .12 + i * TAU / 10));
      oval(c, CX, CY, R * k, R, .12, 0, TAU, G(.09));
      oval(c, CX, CY, R, R * .16 * (i + 1), -.06, 0, TAU, G(.07));
    }
    rays.forEach(p => {
      const a = p.a + t * .04, ca = Math.cos(a), sa = Math.sin(a);
      line(c, CX + ca * p.r0, CY + sa * p.r0, CX + ca * (p.r0 + p.l), CY + sa * (p.r0 + p.l), G(p.o));
    });
    ring(c, cloud, t, .03, 1.08, .96);
    ring(c, ringA, t, .07, 1.05, 1);
    ring(c, ringB, t, -.13, 1.12, .92);
    // soft glowing bands
    [[212, 1.05, 1, .07], [118, 1.12, .92, -.13]].forEach(([r, sx, sy, s]) => {
      oval(c, CX, CY, r * sx, r * sy, 0, 0, TAU, G(.09), 26);
      for (let i = 0; i < 3; i++) oval(c, CX, CY, r * sx, r * sy, 0, t * s * 3 + i * 2.1, t * s * 3 + i * 2.1 + 1.1, G(.35), 5);
    });
    // ribbon spiral
    for (let i = 0; i < 9; i++) {
      const r = 26 + i * 17, a = t * (.9 - i * .07) + i * 1.35;
      oval(c, CX - 6, CY + 4, r * 1.1, r * .82, -.45 + i * .11, a, a + 2.7, G(.75 - i * .06, 80), 7 - i * .6);
      oval(c, CX - 6, CY + 4, r * 1.1, r * .82, -.45 + i * .11, a + .2, a + 3.6, G(.25), 14 - i);
    }
    // upright data fins
    oval(c, CX - 40, CY - 60, 96, 232, .34, 2.7, 5.2, G(.22), 20);
    oval(c, CX - 40, CY - 60, 106, 240, .34, 2.7, 5.2, G(.7), 1.5);
    // core
    const beat = 1 + .08 * Math.sin(t * 4) + level * .35;
    glow(c, CX, CY + 8, 130 * beat, .55);
    glow(c, CX, CY + 8, 45 * beat, 1, 92);
    for (let i = 0; i < 6; i++) oval(c, CX, CY + 8, 30 * beat, 12, t * 1.6 + i * .53, 0, 5, G(.9, 85), 1.6);
  }
  function equator(c, t, front) {
    const a0 = front ? 0 : Math.PI, a1 = a0 + Math.PI, k = front ? 1 : .45;
    [[392, 70, 372], [352, 58, 366], [300, 46, 360]].forEach(([rx, ry, y], i) => {
      oval(c, CX, y, rx, ry, 0, a0, a1, G(.55 * k), 2);
      oval(c, CX, y + 9, rx, ry, 0, a0, a1, G(.25 * k), 1);
      c.lineDashOffset = -t * (20 + i * 9);
      oval(c, CX, y + 4, rx - 6, ry - 2, 0, a0, a1, G(.4 * k), 6, [2, 7, 18, 9]);
      c.lineDashOffset = 0;
    });
  }

  /* ---------- projector base ---------- */
  function base(c, t) {
    // light beam
    const g = c.createLinearGradient(0, 705, 0, 560);
    g.addColorStop(0, G(.55, 80)); g.addColorStop(1, G(0));
    c.fillStyle = g; c.beginPath(); c.moveTo(CX - 80, 705); c.lineTo(CX - 170, 560); c.lineTo(CX + 170, 560); c.lineTo(CX + 80, 705); c.fill();
    for (let i = -8; i <= 8; i++) line(c, CX + i * 6, 703, CX + i * 19, 575, G(.08 + .12 * Math.abs(Math.sin(t * 2 + i))), 2);
  }
  function plinth(c, t) {
    const disc = (rx, ry, y, fill, stroke, w) => {
      c.fillStyle = fill; c.beginPath(); c.ellipse(CX, y, rx, ry, 0, 0, TAU); c.fill();
      oval(c, CX, y, rx, ry, 0, 0, TAU, stroke, w);
    };
    disc(498, 120, 790, '#0b1613', 'rgba(150,200,180,.35)', 3);
    disc(372, 80, 758, '#15241f', 'rgba(160,210,190,.4)', 2);
    disc(286, 60, 728, '#1c302a', 'rgba(180,225,205,.45)', 3);
    for (let i = 0; i < 10; i++) {
      const a = i * TAU / 10 + .2;
      line(c, CX + Math.cos(a) * 208, 718 + Math.sin(a) * 42, CX + Math.cos(a) * 284, 728 + Math.sin(a) * 59, '#050c0a', 4);
    }
    disc(202, 42, 714, '#0d231a', G(.9, 70), 4);
    c.globalCompositeOperation = 'lighter';
    [170, 140, 104].forEach((r, i) => oval(c, CX, 710, r, r * .2, 0, 0, TAU, G(.8 - i * .15), i ? 2 : 5));
    c.lineDashOffset = -t * 30; oval(c, CX, 710, 156, 31, 0, 0, TAU, G(.7), 4, [3, 8]); c.lineDashOffset = 0;
    c.save(); c.translate(CX, 708); c.scale(1, .28); glow(c, 0, 0, 120, 1, 90); c.restore();
  }

  /* ---------- draw one frame ---------- */
  function draw(cv, t, level, mini) {
    const dpr = Math.min(devicePixelRatio || 1, 1.5), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    const c = cv.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    // portrait phones crop the side HUD so the sphere stays large
    const s = mini ? w / (R * 2.4) : Math.min(w / (w < h ? 760 : W), h / H);
    c.setTransform(s * dpr, 0, 0, s * dpr, (w / 2 - CX * s) * dpr, (h / 2 - (mini ? CY : H / 2) * s) * dpr);
    if (mini) { sphereOnly(c, t, level); return; }
    room(c);
    c.globalCompositeOperation = 'lighter';
    base(c, t);
    hudSide(c, t, level);
    c.save(); c.translate(CX * 2, 0); c.scale(-1, 1); hudSide(c, t + 2, level); c.restore(); // mirrored right side
    callout(c, 470, 196, 440, 122, 'SPATIAL ANALYSIS');
    callout(c, 868, 532, 934, 608, 'M.A.A.R.A CORE');
    sphereOnly(c, t, level);
    c.globalCompositeOperation = 'source-over';
    plinth(c, t);
  }
  function sphereOnly(c, t, level) {
    c.globalCompositeOperation = 'lighter';
    equator(c, t, false); sphere(c, t, level); equator(c, t, true);
  }

  /* ---------- connect to the page ---------- */
  const css = document.createElement('style');
  css.textContent = `
  #boot{background:#030d0a;display:block}
  #boot>canvas{position:absolute;inset:0;width:100%;height:100%}
  #boot>.orb{display:none}
  #boot>h2,#boot>p{position:absolute;left:0;right:0;text-align:center;text-shadow:0 0 12px #000;pointer-events:none}
  #boot>h2{top:18px;letter-spacing:.2em;padding-left:.2em}#boot>p{top:62px;max-width:none}
  #boot>div{position:absolute;left:0;right:0;bottom:24px;text-align:center}
  #boot .b{background:#04140fdd}#boot .b:hover{background:var(--cyan)}
  #ai{left:14px;bottom:14px;width:118px;padding:0;border:0;background:none;clip-path:none}
  #ai>summary{list-style:none;width:118px;height:118px;color:var(--cyan);text-align:center;font-size:11px;position:relative}
  #ai>summary::-webkit-details-marker{display:none}
  #ai>summary canvas{display:block;width:118px;height:118px}
  #ai>summary span{display:block;margin-top:-12px;text-shadow:0 0 6px #000}
  #ai[open]{inset:0;width:100%;z-index:8;background:#030d0af7}
  #ai[open]>summary{position:absolute;top:14px;right:16px;width:auto;height:auto;z-index:2;border:1px solid #7dff9e88;border-radius:30px;padding:6px 16px;font-size:13px}
  #ai[open]>summary canvas{display:none}
  #ai[open]>summary span{margin:0}
  #maara-stage{position:absolute;inset:0;width:100%;height:100%}
  #ai[open]>#say{position:absolute;left:16px;right:16px;bottom:100px;margin:0 auto;max-width:560px;min-height:0;text-align:center;font-size:15px;text-shadow:0 0 8px #000,0 0 8px #000}
  #ai[open]>div{position:absolute;left:0;right:0;bottom:52px;text-align:center}
  #ai[open]>div .b{margin:0 4px;background:#04140fdd}#ai[open]>div .b:hover{background:var(--cyan)}
  #ai[open]>#f{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);width:min(420px,calc(100% - 32px))}
  #maara-cap{position:fixed;left:140px;bottom:34px;z-index:4;max-width:min(320px,calc(100vw - 160px));padding:8px 14px;background:#04140fe6;border-left:2px solid var(--cyan);font-size:13px;pointer-events:none;transition:opacity .4s;opacity:0}
  @media(max-width:700px){#ai[open]>div .b{padding:5px 9px}}`;
  document.head.append(css);

  const ai = document.getElementById('ai'), say = document.getElementById('say'), boot = document.getElementById('boot');
  const summary = ai.querySelector('summary');
  const mini = document.createElement('canvas'), stage = document.createElement('canvas'), label = document.createElement('span');
  stage.id = 'maara-stage'; stage.setAttribute('aria-hidden', 'true'); label.textContent = 'M.A.A.R.A';
  summary.textContent = ''; summary.append(mini, label);
  summary.after(stage);
  let bootCv;
  if (boot) { bootCv = document.createElement('canvas'); boot.prepend(bootCv); }

  const cap = document.createElement('div'); cap.id = 'maara-cap'; cap.setAttribute('aria-hidden', 'true'); document.body.append(cap);
  let hide, lastTyped = 0;
  new MutationObserver(() => {
    lastTyped = performance.now();
    cap.textContent = say.textContent; cap.style.opacity = ai.open ? 0 : 1;
    clearTimeout(hide); hide = setTimeout(() => cap.style.opacity = 0, 4000);
  }).observe(say, { childList: true, characterData: true, subtree: true });

  ai.addEventListener('toggle', () => { label.textContent = ai.open ? 'Close' : 'M.A.A.R.A'; if (ai.open) cap.style.opacity = 0; });
  // after a command, shrink to the small orb so the page is visible
  const shrink = () => setTimeout(() => ai.open = false, 250);
  ai.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', shrink));
  document.getElementById('f').addEventListener('submit', shrink);
  addEventListener('keydown', e => { if (e.key === 'Escape') ai.open = false; });

  let level = 0, last = 0;
  function loop(ms) {
    requestAnimationFrame(loop);
    if (ms - last < 33) return; // about 30 frames per second
    last = ms;
    const speaking = (window.speechSynthesis && speechSynthesis.speaking) || performance.now() - lastTyped < 150;
    level += ((speaking ? 1 : 0) - level) * .15;
    const t = calm ? 2 : ms / 1000;
    if (bootCv && bootCv.isConnected) draw(bootCv, t, level, false);
    else if (ai.open) draw(stage, t, level, false);
    else draw(mini, t, level, true);
  }
  requestAnimationFrame(loop);
})();