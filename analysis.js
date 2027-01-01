(() => {
const I = 'images/';
// steps: [heading, [[file, caption], ...]] . final: [file, caption]
const A = [
{ t:'Landslide susceptibility and exposure', w:'Udadumbara DSD', cover:'AU_S.png',
  s:'Where do steep, high-relief slopes make land most prone to sliding, and which GN divisions are exposed?',
  tools:'Python: GeoPandas, Rasterio, SciPy, Matplotlib. EPSG:5234, 30 m grid.',
  steps:[['Criteria maps',[['AU_elevation.png','Elevation'],['AU_slope.png','Slope'],['AU_drainage_distance.png','Distance to drainage'],['AU_drainage_density.png','Drainage density'],['AU_rainfall.png','Rainfall']]],
         ['Land cover becomes a rating',[['AU_lulc.png','Land use and land cover'],['AU_lulc_rating.png','MCode susceptibility rating']]]],
  method:'Criteria were weighted with AHP, checked with the Consistency Ratio, and overlaid. GN division exposure and built-up (BUL) overlap were then audited.',
  final:['AU_S.png','Final landslide susceptibility map'],
  finding:'The middle 60% of index values (p20 to p80) spans only about 0.20, so raw quantile classes can separate places that are nearly alike.',
  limit:'A screening model. It does not predict when or where a particular slope will fail.',
  out:'Continuous and classified GeoTIFFs, GN exposure table, top-5 built-up audit, publication maps.' },

{ t:'Flood susceptibility and 3D progression', w:'Ratnapura DSD', cover:'10_flood_susceptibility_quantile.png', clip:'videos/RF.mp4',
  s:'Which valley-floor areas are most susceptible to flooding, and which GN divisions sit within them?',
  tools:'Python, EPSG:5234, AHP overlay, ffmpeg.',
  steps:[['Criteria maps',[['02_elevation.png','Elevation: lower is more susceptible'],['03_slope.png','Slope: flatter is more susceptible'],['04_drainage_distance.png','Distance to drainage: nearer is more susceptible'],['05_drainage_density.png','Drainage density']]],
         ['Land cover becomes a runoff rating',[['01_lulc.png','Land use and land cover'],['07_runoff_rating.png','MCode runoff rating']]],
         ['Weighted combination',[['08_flood_index.png','Continuous flood susceptibility index']]]],
  method:'Inverted terrain logic with AHP weights. Permanent water bodies are masked, and GN division exposure is screened separately from physical susceptibility.',
  final:['10_flood_susceptibility_quantile.png','Final susceptibility map (quantile classes)'],
  video:['videos/RF.mp4','3D connected-fill stages. A georeferenced visualisation, not a calibrated hydrodynamic (HEC-RAS or CFD) model.'],
  limit:'Quantile classes put a similar share of cells in each class, so "very high" is relative within this DSD.',
  out:'Index and 1 to 5 class GeoTIFFs, GN exposure tables, map pack, MP4 animation.' },
{ t:'KKS hub: from site analysis to concept', w:'Kankesanthurai, Jaffna', cover:'PF_Conceptual.jpeg',
  s:'Can an underused 2.4-acre harbour-side site become a viable coastal tourism and seafood hub?',
  tools:'Individual project: GIS mapping, market analysis, demand forecasting and financial appraisal.',
  steps:[['1. Find the site',[['PF_Administrative_Boundary.png','Administrative boundary'],['PF_Selected_Area.png','Selected 2.4-acre site'],['PF_Road_acessibility.png','Road accessibility']]],
         ['2. Check the planning controls',[['PF_Coastal_Zone.png','Coastal zone'],['PF_Zoning_classification.png','Zoning classification']]],
         ['3. Understand the market',[['PF_Population_Density.png','Population density'],['PF_market_area.png','Market area']]],
         ['4. Find the gap',[['PF_Competitors.png','Competitors'],['PF_Complementry_facilities.png','Complementary facilities']]],
         ['5. Weigh land value',[['PF_Land_value.png','Land value']]]],
  method:'6. Site, planning, market and value evidence shaped the development concept, which was then costed and appraised.',
  final:['PF_Conceptual.jpeg','Proposed development concept'],
  finding:'Conditionally feasible. Estimated cost LKR 302.65 million. High demand: NPV +LKR 106.04 million, IRR 42.2%, BCR 1.387. Low demand: NPV −LKR 97.55 million, IRR 3.51%, BCR 0.643.',
  limit:'Land vesting, zoning compatibility and coastal development approvals still need confirmation.' },
{ t:'Drive-time accessibility from Colombo Fort', w:'Western Province', cover:'drive_times.png',
  s:'How far can people travel by road from Colombo Fort, and how many residents come within reach as time increases?',
  tools:'Network analysis: OpenStreetMap roads, geoBoundaries, 2024 GN division population.',
  method:'Clipped the road network, assigned speeds by road class, calculated fastest travel times, overlaid population and animated route convergence.',
  final:['drive_times.png','Drive-time map'], video:['videos/drive_times.mp4','Modelled route convergence'],
  limit:'Speeds are assumed and convergence is modelled, not counted. For strategic screening, not detailed design.' },
{ t:'Regional situational analysis', w:'North Western Province · ongoing NPPD project', cover:'N_Location.png',
  s:'What does the province have, what must it protect, and what should guide its future development?',
  tools:'GIS thematic mapping for regional planning.',
  steps:[['1. Locate the region',[['N_Location.png','Location'],['N_Admin_Boundary.png','Administrative boundary']]],
         ['2. Read the land',[['N_topography.png','Topography'],['N_LULC.png','Land use and land cover'],['N_Agricultural_Land.png','Agricultural land'],['N_waterbody.png','Water bodies'],['N_Irrigation.png','Irrigation systems']]],
         ['3. Protect what matters',[['N_forest_ecosystem.png','Forest ecosystems'],['N_Coastal_Context.png','Coastal context'],['N_Coastal_Habitats.png','Coastal habitats'],['N_ENVIRONMENTALLY_SENSITIVE_AREAS.png','Environmentally sensitive areas'],['N_Archeological_site.png','Archaeological sites']]],
         ['4. Serve people',[['N_Population_density.png','Population density'],['N_HOUSING_UNITS.png','Housing units'],['N_Education.png','Educational institutions'],['N_HEALTH.png','Healthcare facilities'],['N_Transportation.png','Transportation']]],
         ['5. Guide development',[['N_Mahaweli_Development_Area.png','Mahaweli development area'],['N_UDA_Declared_Areas.png','UDA declared areas']]]],
  method:'Thematic layers were mapped to establish the existing situation of the province for regional planning.',
  final:['N_ENVIRONMENTALLY_SENSITIVE_AREAS.png','Key constraint: environmentally sensitive areas'] },
{ t:'Geospatial carrying capacity', w:'North Western Province', cover:'CC.jpeg',
  s:'How much development can the land sustainably bear, from very low to very high?',
  tools:'ArcGIS Pro, AHP. Landsat 8, NOAA night lights, DEM, census, NPPD and NSDI data.',
  method:'Land cover, night light, surface temperature, slope, flood susceptibility, population density, forest reserves and water bodies were scored 1 to 5, weighted with AHP and overlaid.',
  final:['CC.jpeg','Carrying capacity map'] },

{ t:'Coastal zone delineation', w:'Puttalam and Mannar', cover:'Coastal_Boundary.png',
  s:'The statutory coastal zone, mapped as a spatial reference for planning and development control.',
  tools:'QGIS.',
  method:'Delineated using the Coast Conservation Act No. 57 of 1981, as amended.',
  final:['Coastal_Boundary.png','Coastal zone boundary'] },

{ t:'Mining-driven forest loss', w:'Aruwakkalu, 2015 to 2024', cover:'2024.png',
  s:'A decade of land-cover change around limestone mining for INSEE Cement.',
  tools:'Sentinel imagery, NDVI, Google Earth Engine, Random Forest (100 trees).',
  steps:[['Study area',[['Study_Area_aruwakkalu.png','Aruwakkalu study area']]],
         ['Yearly land cover (orange: mining, blue: water, green: vegetation, brown: soil and sand)',Array.from({length:10},(_,i)=>[(2015+i)+'.png',String(2015+i)])]],
  method:'Training polygons came from visual interpretation. Each year was classified and the class areas compared.',
  final:['prediction.png','Change in mining and vegetation area'],
  finding:'Vegetation declined significantly as limestone mining expanded.',
  limit:'Exposed soil and mining look spectrally similar, so read mining extent with caution.' }
];
(() => {
// [file name without P_ and .png, caption]
const m = (f, c) => [`P_${f}.png`, c];

const KEY = [
  ['Development_Pressure', 'Development pressure', 'Where is growth pushing hardest?'],
  ['Space_Integration', 'Space integration', 'Which streets are best connected within the network?'],
  ['Accessibility', 'Accessibility', 'Which areas can reach places easily, and which cannot?'],
  ['Road_Density', 'Road density', 'Where is the road network concentrated or thin?']
];

window.PDY = {
  t: 'Padiyatalawa local planning analysis',
  w: 'Padiyatalawa DSD · ongoing NPPD project',
  cover: 'P_Development_Pressure.png',
  s: 'How is Padiyatalawa structured today, and where should local planning focus?',
  tools: 'GIS thematic mapping and spatial analysis for local planning.',
  steps: [
    ['1. Locate the area', [m('Location', 'Location'), m('Regional_Linkage', 'Regional linkages')]],
    ['2. Read the land', [m('Agro_Ecological Regions', 'Agro-ecological regions'), m('Hydrological_Features', 'Hydrological features'), m('LULC', 'Land use and land cover')]],
    ['3. Understand people and places', [m('Pop_Dens', 'Population density'), m('Build_Dens', 'Building density'), m('NTL', 'Night-time lights'), m('Public_Facilities', 'Public facilities'), m('Relegios_place', 'Religious places'), m('Archi', 'Archaeological sites'), m('Tourist_Attraction', 'Tourist attractions')]],
    ['4. Connect', [m('Road', 'Road network')]]
  ],
  method: 'Thematic layers build the existing situation. The key analyses then show where movement, services and growth pressure come together.',
  final: ['P_Development_Pressure.png', 'Development pressure'],
  limit: 'Work in progress. Maps may change as the local plan develops.',
  extra: `<div class="kx">
    <h3>Key analyses</h3>
    <div class="kx-tabs">${KEY.map(([f, n], i) => `<button type="button" aria-pressed="${!i}" data-k="${i}">${n}</button>`).join('')}</div>
    <a class="kx-view" target="_blank" rel="noopener" href="images/P_${KEY[0][0]}.png"><img src="images/P_${KEY[0][0]}.png" alt="${KEY[0][1]} map"></a>
    <p class="kx-q" aria-live="polite">${KEY[0][2]}</p>
  </div>`
};

// Switch maps and restart the scan
document.addEventListener('click', e => {
  const b = e.target.closest('.kx [data-k]');
  if (!b) return;
  const box = b.closest('.kx'), [f, n, q] = KEY[b.dataset.k], a = box.querySelector('.kx-view');
  box.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b));
  a.href = `images/P_${f}.png`;
  a.innerHTML = `<img src="images/P_${f}.png" alt="${n} map">`;
  box.querySelector('.kx-q').textContent = q;
  a.classList.remove('scan'); void a.offsetWidth; a.classList.add('scan');
});

// Holographic tilt that follows the pointer
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('pointermove', e => {
  const a = e.target.closest?.('.kx-view');
  if (!a || calm || e.pointerType !== 'mouse') return;
  const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  a.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
});
document.addEventListener('pointerout', e => {
  const a = e.target.closest?.('.kx-view');
  if (a && !a.contains(e.relatedTarget)) a.style.transform = '';
});

const css = document.createElement('style');
css.textContent = `
.kx{margin:24px 0;padding:18px;border:1px solid #7dff9e88;border-radius:18px;background:radial-gradient(ellipse at 50% 0,#12422999,#04140f);box-shadow:0 0 34px #7dff9e33}
.kx h3{margin-top:0!important;color:#d4ff6a}
.kx-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.kx-tabs button{padding:10px 16px;border:1px solid #7dff9e;border-radius:30px;background:none;color:#7dff9e;font:600 14px Manrope,sans-serif;cursor:pointer}
.kx-tabs button[aria-pressed="true"]{background:#7dff9e;color:#04140f;box-shadow:0 0 18px #7dff9e99}
.kx-view{display:block;position:relative;overflow:hidden;height:min(65vh,560px);padding:8px;background:#f4f6f1;border-radius:10px;transition:transform .2s}
.kx-view img{width:100%;height:100%;object-fit:contain}
.kx-view::after{content:"";position:absolute;left:0;right:0;top:-18%;height:18%;background:linear-gradient(#7dff9e00,#7dff9e88);border-bottom:2px solid #39ff88;pointer-events:none;opacity:0}
.kx-view.scan::after{animation:kxscan 1.1s ease-out}
@keyframes kxscan{0%{top:-18%;opacity:1}100%{top:100%;opacity:.2}}
@media(prefers-reduced-motion:reduce){.kx-view.scan::after{animation:none}}
`;
document.head.append(css);
})();
if (window.PDY) A.push(window.PDY);
const css = document.createElement('style');
css.textContent = `
@property --ang{syntax:'<angle>';inherits:false;initial-value:0deg}
#analysis{height:450vh;min-height:0;padding:0}
.st{position:sticky;top:0;height:100vh;overflow:hidden;background:radial-gradient(ellipse at 50% 45%,#1d2224,#15181a 55%,#0d0f10)}
.st>canvas{position:absolute;inset:0;width:100%;height:100%;z-index:11;pointer-events:none}
.st h2{position:absolute;top:72px;left:7vw;z-index:40;font-size:clamp(30px,4vw,52px)}
.ac{position:absolute;left:50%;top:0;width:min(300px,76vw);padding:2px;border:0;border-radius:18px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;
background:conic-gradient(from var(--ang),#1d4d45,#5dffc0,#1d4d45 25%,#1d4d45 50%,#ffd966,#1d4d45 75%);animation:edge 5s linear infinite}
@keyframes edge{to{--ang:360deg}}
.ac.on,.ac:focus-visible{box-shadow:0 0 14px #5dffc0,0 0 46px #5dffc066}
.ac .in{display:block;border-radius:16px;overflow:hidden;background:#08171aee;padding-bottom:12px}
.ac span span{display:block;padding:0 14px}
.ac .in .pic{height:100px;padding:0;background:#f4f6f1}
.pic video{width:100%;height:100%;object-fit:cover;background:#000}
.ac .tt{font:700 16px/1.25 Syne,sans-serif;padding-top:10px}
.ac .wh{color:var(--amber);font-size:12px;font-weight:600}
.ac .in .su{font-size:12px;line-height:1.5;margin:4px 14px 0;padding:0;height:3em;overflow:hidden}
.ac .go2{color:#5dffc0;font-weight:600;font-size:13px;padding-top:8px}
.ctl{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);z-index:40;display:flex;align-items:center;gap:12px;white-space:nowrap}
.ctl .b{margin:0;background:#08171a}
@media(prefers-reduced-motion:reduce){.ac{animation:none}}
@media(max-height:760px){.ac .in .su{display:none}}
.pic img,.fig img{width:100%;height:100%;object-fit:contain}
.miss{display:grid;place-items:center;height:100%;min-height:120px;padding:12px;color:#31513f;font-size:13px;text-align:center;overflow-wrap:anywhere}
#ad{margin:auto;width:min(1000px,94vw);max-height:92vh;padding:0 clamp(16px,4vw,40px) 36px;background:#071c14;color:var(--ink);border:1px solid #7dff9e66;border-radius:8px;overscroll-behavior:contain}
#ad::backdrop{background:#010806e6}
html:has(#ad[open]){overflow:hidden}
#ad header{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;align-items:start;gap:12px;padding:20px 0 12px;background:#071c14}
#ad h2{font-size:clamp(22px,3.4vw,34px);margin:0}
#ad h3{font:700 17px Syne,sans-serif;margin:28px 0 10px}
#ad p{max-width:68ch;margin-top:8px}
.thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}
.fig a{display:block;height:190px;padding:6px;background:#f4f6f1;border-radius:4px}
.fig figcaption{font-size:13px;line-height:1.4;padding-top:6px}
.join{margin:24px 0 0;padding:14px 18px;text-align:center;border-top:2px solid var(--cyan);background:linear-gradient(#7dff9e1f,#0000)}
.join::after{content:"▼";display:block;color:var(--cyan)}
.res a{height:min(70vh,640px)}
.res figcaption{font-weight:600;font-size:15px;text-align:center}
#ad video{width:100%;max-height:70vh;background:#000}
`;
document.head.append(css);

const fig = ([f, c]) => `<figure class="fig"><a href="${I}${f}" target="_blank" rel="noopener"><img src="${I}${f}" alt="${c}" loading="lazy"></a><figcaption>${c}</figcaption></figure>`;
// Show the expected file name when an image is not there yet
const missing = e => {
  const m = e.target;
  if (m.tagName !== 'IMG') return;
  const s = document.createElement('span'); s.className = 'miss';
  s.textContent = 'Add ' + m.getAttribute('src'); m.replaceWith(s);
};

const sec = document.getElementById('analysis');
sec.addEventListener('error', missing, true);
sec.innerHTML = '<div class="st"><h2>Analysis</h2><canvas aria-hidden="true"></canvas>' +
  A.map((a, i) => `<button class="ac" data-i="${i}" aria-haspopup="dialog"><span class="in"><span class="pic">${a.clip
    ? `<video src="${a.clip}#t=2" muted loop playsinline preload="metadata"></video>`
    : `<img src="${I}${a.cover}" alt="">`}</span><span class="tt">${a.t}</span><span class="wh">${a.w}</span><span class="su">${a.s}</span><span class="go2">View maps and method</span></span></button>`).join('') +
  '<div class="ctl"><button class="b" data-d="-1">Previous</button><span></span><button class="b" data-d="1">Next</button></div></div>';

const d = document.createElement('dialog'); d.id = 'ad'; d.setAttribute('aria-labelledby', 'adt');
document.body.append(d);
d.addEventListener('error', missing, true);

function open(a) {
  const steps = (a.steps || []).map(([h, m]) => `<h3>${h}</h3><div class="thumbs">${m.map(fig).join('')}</div>`).join('');
  d.innerHTML = `<header><div><h2 id="adt">${a.t}</h2><span>${a.w}</span></div><button class="b" autofocus>Close</button></header>
  <p>${a.s}</p>${a.extra || ''}<p><b>Tools and data:</b> ${a.tools}</p>${steps}
  <div class="join">${a.method}</div>
  <div class="res">${fig(a.final)}</div>
  ${a.video ? `<h3>Animation</h3><video controls playsinline preload="metadata" src="${a.video[0]}"></video><p>${a.video[1]}</p>` : ''}
  ${a.finding ? `<h3>Key finding</h3><p>${a.finding}</p>` : ''}
  ${a.limit ? `<h3>Limitation</h3><p>${a.limit}</p>` : ''}
  ${a.out ? `<h3>Outputs</h3><p>${a.out}</p>` : ''}`;
  d.querySelector('header button').onclick = () => d.close();
  d.showModal(); d.scrollTop = 0;
}
d.addEventListener('click', e => { if (e.target === d) d.close(); });
d.addEventListener('close', () => d.innerHTML = ''); // also stops any playing video

// ---------- Portfolio theme and large cards ----------
const look = document.createElement('style');
look.textContent = `
#analysis .st{background:linear-gradient(#04140fd9,#04140fb3 50%,#04140fe6)}
#analysis .st h2{left:7vw;right:7vw;top:74px;padding-bottom:8px;border-bottom:1px solid #7dff9e55;font-size:clamp(32px,5vw,64px);text-shadow:0 0 14px #000}
#analysis .ac{width:min(560px,88vw);padding:0;border-radius:0;background:none;box-shadow:none;animation:none}
#analysis .ac .in{position:relative;isolation:isolate;padding:2px 2px 18px;border-radius:0;animation:edge 5s linear infinite;
background:conic-gradient(from var(--ang),#1f5c3d,#7dff9e,#1f5c3d 30%,#1f5c3d 50%,#d4ff6a,#1f5c3d 80%);
clip-path:polygon(24px 0,100% 0,100% calc(100% - 24px),calc(100% - 24px) 100%,0 100%,0 24px)}
#analysis .ac .in::before{content:"";position:absolute;inset:2px;z-index:-1;background:linear-gradient(135deg,#123d28,#0a2418 40%);
clip-path:polygon(23px 0,100% 0,100% calc(100% - 23px),calc(100% - 23px) 100%,0 100%,0 23px)}
#analysis .ac.on,#analysis .ac:focus-visible{filter:drop-shadow(0 0 8px #7dff9e) drop-shadow(0 0 26px #7dff9e66)}
#analysis .ac .in .pic{height:min(36vh,310px);clip-path:polygon(22px 0,100% 0,100% 100%,0 100%,0 22px)}
#analysis .ac .tt{font-size:clamp(19px,2.4vw,26px);padding:14px 22px 0}
#analysis .ac .wh{font-size:14px;padding:4px 22px 0}
#analysis .ac .in .su{font-size:15px;height:auto;max-height:4.5em;margin:8px 22px 0}
#analysis .ac .go2{display:inline-block;margin:14px 22px 0;padding:8px 20px;border-radius:30px;background:var(--cyan);color:var(--bg);font-size:14px}
#analysis .ctl .b{background:#04140f}
#ad{background:#0a2418;border-radius:4px 24px}
#ad header{background:#0a2418}
@media(max-height:680px){#analysis .ac .in .su{display:none}}
@media(prefers-reduced-motion:reduce){#analysis .ac .in{animation:none}}
`;
document.head.append(look);

// ---------- Orbit ----------
const st = sec.querySelector('.st'), cv = st.querySelector('canvas'), x = cv.getContext('2d');
const cards = [...st.querySelectorAll('.ac')], n = cards.length, count = st.querySelector('.ctl span');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 0, H = 0, pos = 0, front = -1, seen = false;
const progress = () => Math.max(0, Math.min(1, -sec.getBoundingClientRect().top / (sec.offsetHeight - innerHeight)));
const goTo = i => scrollTo({ top: sec.offsetTop + (sec.offsetHeight - innerHeight) * Math.max(0, Math.min(n - 1, i)) / (n - 1), behavior: calm ? 'auto' : 'smooth' });
cards.forEach((c, i) => {
  c.onclick = () => i === front ? open(A[i]) : goTo(i);
  c.addEventListener('focus', () => { if (c.matches(':focus-visible')) goTo(i); });
});
st.querySelectorAll('[data-d]').forEach(b => b.onclick = () => goTo(front + +b.dataset.d));
document.querySelector('#projects a[href="#analysis"]').addEventListener('click', e => {
  e.preventDefault();
  goTo(A.findIndex(a => a.t.startsWith('KKS')));
});
document.addEventListener('click', e => {
  if (!e.target.closest('[data-nwp]')) return;
  goTo(A.findIndex(a => a.t === 'Regional situational analysis'));
});
document.addEventListener('click', e => {
  if (!e.target.closest('[data-pdy]')) return;
  goTo(A.findIndex(a => a === window.PDY));
});
const rnd = (a = 1) => (Math.random() - .5) * 2 * a;
// ---------- Holographic bonsai, drawn entirely in code ----------
const HUE = 135; // portfolio green, matches --cyan #7dff9e
const hue = (l, a = 1, h = HUE) => `hsla(${h},95%,${l}%,${a})`;
const base = document.createElement('canvas'), g = base.getContext('2d');
let box = { l: 0, t: 0, k: 1 }, sparks = [];
// coordinates follow the 864 x 1152 reference artwork: x, y, half-width
const limbs = [
 [[425,768,44],[408,715,32],[430,665,28],[470,625,27],[478,585,25],[452,548,21],[418,518,17],[405,478,13],[416,440,11],[440,405,9],[430,365,7],[440,315,5],[462,262,2]],
 [[448,550,14],[392,538,11],[332,556,9],[270,540,7],[215,514,4],[158,516,1]],
 [[296,548,5],[252,576,3],[198,566,1]], [[270,540,4],[245,500,3],[190,478,1]],
 [[412,505,9],[372,470,7],[345,428,5],[302,392,3],[262,352,1]], [[345,428,4],[352,385,2],[330,345,1]],
 [[468,618,13],[508,580,10],[558,572,8],[598,600,6],[650,588,4],[725,562,1]], [[598,600,4],[640,545,2],[690,530,1]],
 [[462,560,10],[474,502,7],[520,472,5],[548,430,4],[598,392,3],[665,388,1]], [[520,472,4],[562,482,2],[625,502,1]],
 [[440,405,6],[400,350,4],[362,298,3],[322,262,1]], [[434,345,5],[490,302,4],[540,260,2],[612,268,1]], [[440,315,3],[410,250,2],[378,215,1]],
 // roots
 [[415,735,18],[370,745,9],[345,742,5],[312,750,1]], [[420,745,16],[392,762,7],[352,770,1]], [[428,748,14],[420,770,6],[388,780,1]],
 [[438,745,16],[462,765,7],[458,782,1]], [[442,738,16],[488,752,8],[515,768,1]], [[445,730,15],[495,740,7],[558,752,1]]
];
// canopy pads: x, y, radius x, radius y
const pads = [[470,248,125,50],[380,222,65,34],[545,285,80,36],[440,198,65,28],[318,348,90,38],[602,375,98,40],[188,495,102,44],[332,472,66,28],[505,458,78,30],[668,552,98,42]];

const spline = p => p.slice(1).flatMap((b, i) => { // Catmull-Rom through the traced points
  const z = p[i], a = p[i - 1] || z, c = p[i + 2] || b;
  return Array.from({ length: 4 }, (_, s) => { const u = s / 4; return z.map((v, m) =>
    .5 * (2*v + (b[m]-a[m])*u + (2*a[m]-5*v+4*b[m]-c[m])*u*u + (3*v-a[m]-3*b[m]+c[m])*u*u*u)); });
}).concat([p[p.length - 1]]);
const line = (pts, style, w) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = style; g.lineWidth = w; g.stroke(); };
const dot = (a, b, r, style) => { g.beginPath(); g.arc(a, b, r, 0, 6.283); g.fillStyle = style; g.fill(); };
const oval = (cx, cy, rx, ry, fill, stroke, w = 2) => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 6.283); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); } };
const steel = (rx, stops) => { const m = g.createLinearGradient(432 - rx, 0, 432 + rx, 0); stops.forEach((c, i) => m.addColorStop(i / (stops.length - 1), c)); return m; };
const drum = (cy, rx, ry, h, side, top, edge) => { // cylinder
  g.beginPath(); g.ellipse(432, cy + h, rx, ry, 0, 0, Math.PI); g.ellipse(432, cy, rx, ry, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = side; g.fill();
  oval(432, cy, rx, ry, top, edge);
};

function plinth() {
  drum(905, 328, 96, 58, steel(328, ['#090b0d','#34393d','#14171a','#08090b']), '#181c20', '#3a4146');
  drum(852, 250, 76, 46, steel(250, ['#22282b','#8d9799','#3b4245','#a9b4b6','#1e2326']), steel(250, ['#30373a','#6d777a','#2a3033','#7c878a','#262c2f']), '#c3cfd1');
  oval(432, 842, 214, 62, '#1a2023', hue(70), 7);
  oval(432, 838, 188, 53, steel(188, ['#2b3235','#747f82','#22282b','#5b6568']), hue(82), 3);
  for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283; line([[432 + Math.cos(a)*165, 836 + Math.sin(a)*46],[432 + Math.cos(a)*177, 836 + Math.sin(a)*50]], hue(75, .55), 2); }
  drum(816, 138, 38, 16, '#20272a', steel(138, ['#3a4245','#8a9597','#2c3336','#697376']), '#c3cfd1');
  oval(432, 813, 100, 27, '#12181a', hue(70), 3);
  const core = g.createRadialGradient(432, 813, 0, 432, 813, 85);
  core.addColorStop(0, '#fff'); core.addColorStop(.5, hue(72)); core.addColorStop(1, hue(50, 0));
  oval(432, 813, 82, 22, core);
  [228, 636].forEach(a => { // front clamps with lamps
    g.fillStyle = steel(250, ['#252b2e','#7b8689','#2a3033']); g.fillRect(a - 22, 862, 44, 72);
    g.strokeStyle = '#aab5b7'; g.lineWidth = 2; g.strokeRect(a - 22, 862, 44, 72);
    dot(a, 884, 11, '#0c1113'); dot(a, 884, 6, hue(72)); dot(a, 915, 5, '#0c1113');
  });
  line([[322,918],[372,924],[392,942],[472,942],[492,924],[542,918]], '#121719', 4);
}

function build() {
  g.globalCompositeOperation = 'source-over';
  const halo = g.createRadialGradient(432, 470, 20, 432, 470, 420);
  halo.addColorStop(0, hue(45, .17)); halo.addColorStop(1, hue(45, 0)); g.fillStyle = halo; g.fillRect(0, 0, 864, 1152);
  plinth();
  g.globalCompositeOperation = 'lighter';
  // upward light rays
  [[-190,30],[-130,18],[-70,40],[0,60],[75,36],[135,16],[192,30]].forEach(([dx, w]) => {
    const r = g.createLinearGradient(0, 815, 0, 560); r.addColorStop(0, hue(70, .22)); r.addColorStop(1, hue(70, 0));
    g.fillStyle = r; g.beginPath(); g.moveTo(432 + dx*.3 - 8, 815); g.lineTo(432 + dx - w, 560); g.lineTo(432 + dx + w, 560); g.lineTo(432 + dx*.3 + 8, 815); g.fill();
  });
  // polygonal wireframe trunk, branches and roots
  limbs.forEach(limb => {
    const p = spline(limb), rows = p.map(([a, b, w], i) => {
      const n = p[Math.min(i + 1, p.length - 1)], m = p[Math.max(i - 1, 0)], d = Math.hypot(n[0]-m[0], n[1]-m[1]) || 1;
      const ux = -(n[1]-m[1]) / d, uy = (n[0]-m[0]) / d;
      return [-1,-.35,.35,1].map(f => { const j = Math.abs(f) < 1 ? rnd(w * .22) : rnd(w * .07); return [a + ux * (w*f + j), b + uy * (w*f + j)]; });
    });
    const left = rows.map(r => r[0]), right = rows.map(r => r[3]);
    g.beginPath(); left.concat([...right].reverse()).forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.fillStyle = hue(55, .17); g.fill();
    rows.forEach((r, i) => { if (!i) return; const q = rows[i - 1];
      line(r, hue(75, .35), .8);
      for (let j = 0; j < 4; j++) { line([q[j], r[j]], hue(75, .3), .8); if (j < 3) line(i % 2 ? [q[j], r[j+1]] : [r[j], q[j+1]], hue(72, .28), .7); }
      if (i % 3 === 0 && limb[0][2] > 4) dot(...r[i % 4], 1.7, hue(90, .9));
    });
    g.shadowColor = hue(60); g.shadowBlur = 14; line(left, hue(76, .85), 1.5); line(right, hue(76, .85), 1.5); g.shadowBlur = 0;
  });
  // cloud-like foliage pads of digital squares
  sparks = [];
  pads.forEach(([cx, cy, rx, ry]) => {
    const glow = g.createRadialGradient(cx, cy, 0, cx, cy, rx);
    glow.addColorStop(0, hue(55, .2)); glow.addColorStop(1, hue(55, 0)); oval(cx, cy, rx, ry * 1.7, glow);
    for (let i = 0; i < 11; i++) { const a = cx + rnd(rx * .85), b = cy + rnd(ry * .6); // fine twigs
      line([[cx + rnd(15), cy + ry * .7], [(cx + a) / 2 + rnd(14), b + 12], [a, b]], hue(75, .45), .9); dot(a, b, 1.6, hue(88, .9)); }
    const count = Math.round(rx * ry / 7);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * 6.283, r = Math.pow(Math.random(), .6), px = cx + Math.cos(a) * r * rx + rnd(9),
        py = cy + Math.sin(a) * r * ry * (Math.sin(a) > 0 ? .55 : 1.1) + rnd(7), z = 2 + Math.random() ** 3 * 9;
      g.save(); g.translate(px, py); g.rotate(rnd(.6));
      g.fillStyle = hue(48 + Math.random() * 32, .18 + Math.random() * .45); g.fillRect(-z/2, -z/3, z, z * .65); g.restore();
      if (i % 22 === 0) sparks.push({ x: px, y: py, z: 3 + Math.random() * 5, o: Math.random() * 6.283, v: 6 + Math.random() * 14 });
    }
  });
}

function tree(t) {
  x.clearRect(0, 0, W, H);
  x.save(); x.translate(box.l, box.t); x.scale(box.k, box.k);
  x.drawImage(base, 0, 0, 864, 1152);
  x.globalCompositeOperation = 'lighter';
  sparks.forEach(p => { // glowing nodes and particles drifting off the branch tips
    const pulse = .5 + .5 * Math.sin(t * 2.4 + p.o), up = (t * p.v + p.o * 30) % 80;
    x.fillStyle = hue(85, .3 + .6 * pulse); x.fillRect(p.x, p.y, p.z, p.z);
    x.fillStyle = hue(60, .16 * pulse); x.fillRect(p.x - p.z, p.y - p.z, p.z * 3, p.z * 3);
    x.fillStyle = hue(75, .7 * (1 - up / 80)); x.fillRect(p.x + Math.sin(t + p.o) * 22, p.y - up, 3, 3);
  });
  for (let i = 0; i < 40; i++) { const u = (t * .12 + i * .137) % 1; // energy rising from the core
    x.fillStyle = hue(80, .8 * (1 - u)); x.fillRect(432 + Math.sin(i * 7.3) * (120 - u * 80), 805 - u * 300, 2.5, 8); }
  x.strokeStyle = hue(80, .6 + .3 * Math.sin(t * 2)); x.lineWidth = 4;
  x.setLineDash([40, 26]); x.lineDashOffset = -(t * 40 + pos * 120);
  x.beginPath(); x.ellipse(432, 842, 214, 62, 0, 0, 6.283); x.stroke();
  x.restore();
}

function size() {
  W = st.clientWidth; H = st.clientHeight; const r = Math.min(devicePixelRatio, 1.5);
  cv.width = W * r; cv.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
  const w = Math.min(H * .57, W * 1.1), k = w / 864;
  box = { l: (W - w) / 2, t: H * .5 - 765 * k, k };
  base.width = Math.ceil(w * r); base.height = Math.ceil(w / .75 * r);
  g.setTransform(k * r, 0, 0, k * r, 0, 0); build();
}
function frame(ms) {
  if (!seen) return;
  requestAnimationFrame(frame);
  if (d.open) return;
  const raw = progress() * (n - 1), base = Math.floor(raw), f = raw - base;
  const target = base + f * f * (3 - 2 * f); // each card pauses at the front
  pos = calm ? target : pos + (target - pos) * .1;
  const now = Math.round(pos), scale = Math.min(1, H / 780);
  cards.forEach((c, i) => {
    const a = (i - pos) * 6.283 / n, z = Math.cos(a), k = (.5 + .5 * Math.max(0, z) ** 2) * Math.min(1, (H - 200) / c.offsetHeight);
    c.style.transform = `translate(-50%,-50%) translate(${Math.sin(a) * Math.min(W * .4, 600)}px,${H * .55 + z * H * .05}px) scale(${k})`;
    c.style.zIndex = z > .2 ? 20 + Math.round(z * 10) : Math.round((z + 1) * 4);
    c.style.opacity = z > .9 ? 1 : .25 + .55 * (z + 1) / 2;
  });
  if (now !== front) {
    front = now; count.textContent = `${now + 1} of ${n}`;
    cards.forEach((c, i) => { c.classList.toggle('on', i === now); const v = c.querySelector('video'); if (v) i === now && !calm ? v.play().catch(() => {}) : v.pause(); });
  }
  tree(calm ? 0 : ms / 1000);
}
addEventListener('resize', size);
new IntersectionObserver(([e]) => {
  const was = seen; seen = e.isIntersecting;
  if (seen && !was) { size(); front = -1; requestAnimationFrame(frame); }
  if (!seen) cards.forEach(c => c.querySelector('video')?.pause());
}).observe(sec);
})();
{
const scanCss = document.createElement('style');
scanCss.textContent = `
#ad .fig a{position:relative;overflow:hidden;transition:box-shadow .3s,transform .3s}
#ad .fig a:hover,#ad .fig a:focus-visible{transform:translateY(-4px);box-shadow:0 0 24px #5dffc0aa}
#ad .fig a::after{content:"";position:absolute;left:0;right:0;top:-8%;height:3px;background:#5dffc0;box-shadow:0 0 18px 6px #5dffc088;opacity:0}
#ad .fig a:hover::after{animation:sweep 1.4s linear infinite;opacity:1}
@keyframes sweep{to{top:105%}}
@media(prefers-reduced-motion:reduce){#ad .fig a::after{display:none}}`;
document.head.append(scanCss);
}