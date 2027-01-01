// MAARA hologram: add <script src="maara-core.js"></script> just before </body>
(()=>{
const old=document.querySelector('#boot .holo, #boot .orb'); if(!old) return;
const c=document.createElement('canvas'), W=600; c.width=c.height=W;
c.style.cssText='position:static;width:min(85vw,48vh,460px);aspect-ratio:1';
c.setAttribute('aria-hidden','true'); old.replaceWith(c);
const x=c.getContext('2d'), G=['#39ff14','#00ff66','#b6ffd9'];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rot=([a,b,d],rx,ry)=>{let y=b*Math.cos(rx)-d*Math.sin(rx),z=b*Math.sin(rx)+d*Math.cos(rx);
  return [a*Math.cos(ry)+z*Math.sin(ry),y,z*Math.cos(ry)-a*Math.sin(ry)]};
const proj=([a,b,d])=>{const s=700/(700+d);return [W/2+a*s,265+b*s,s]};
const rings=Array.from({length:11},(_,i)=>({r:90+i*11,tx:Math.random()*3,ty:Math.random()*3,v:(i%2?-1:1)*(.2+Math.random()*.6),dash:i%3}));
const dust=Array.from({length:420},()=>{const a=Math.random()*6.28,b=Math.acos(2*Math.random()-1),r=40+Math.random()**2*190;
  return [r*Math.sin(b)*Math.cos(a),r*Math.cos(b),r*Math.sin(b)*Math.sin(a)]});
function path(pts,color,w){x.strokeStyle=color;x.lineWidth=w;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.stroke()}
const flat=(r,y,a0,a1)=>Array.from({length:61},(_,i)=>{const a=a0+(a1-a0)*i/60;return [W/2+Math.cos(a)*r,y+Math.sin(a)*r*.24]});
function draw(ms){
  if(!c.isConnected) return;
  const t=still?0:ms/1000;
  x.globalCompositeOperation='source-over';x.clearRect(0,0,W,W);x.globalCompositeOperation='lighter';
  // projector base and light beam
  const beam=x.createLinearGradient(0,540,0,260);beam.addColorStop(0,'#00ff6655');beam.addColorStop(1,'#00ff6600');
  x.fillStyle=beam;x.beginPath();x.moveTo(230,540);x.lineTo(80,260);x.lineTo(520,260);x.lineTo(370,540);x.fill();
  [80,120,165].forEach((r,i)=>path(flat(r,545,t*(i%2?-1:1),t*(i%2?-1:1)+5),G[i],4-i));
  // gyroscopic rings
  x.shadowColor=G[0];x.shadowBlur=8;
  rings.forEach((g,i)=>{x.setLineDash(g.dash===1?[3,9]:g.dash===2?[40,14]:[]);
    path(Array.from({length:73},(_,k)=>{const a=k/72*6.283+t*g.v;
      return proj(rot(rot([Math.cos(a)*g.r,Math.sin(a)*g.r,0],g.tx+t*g.v*.4,g.ty),-.2,t*.25))}),G[i%3],i%4?1.2:2.6)});
  x.setLineDash([]);x.shadowBlur=0;
  // particle swarm
  dust.forEach((p,i)=>{const [a,b,s]=proj(rot(p,.3,t*(.2+i%5*.05)));x.fillStyle=G[i%3];x.fillRect(a,b,2.2*s,2.2*s)});
  // energy filaments and core
  for(let j=0;j<14;j++)path(Array.from({length:30},(_,k)=>{const r=k*2.6,a=j*.449+k*.19+t*1.4;
    return proj(rot([Math.cos(a)*r,Math.sin(k*.3+j+t*2)*14,Math.sin(a)*r],j*.22,t*.5))}),'#39ff1466',1);
  const p=42+Math.sin(t*3)*6,o=x.createRadialGradient(W/2,265,0,W/2,265,p*2);
  o.addColorStop(0,'#fff');o.addColorStop(.25,'#39ff14');o.addColorStop(1,'#00ff6600');
  x.fillStyle=o;x.beginPath();x.arc(W/2,265,p*2,0,6.29);x.fill();
  // dials and voice waveform
  [[70,90],[530,90],[60,440],[540,440]].forEach(([a,b],i)=>{for(let k=0;k<2;k++){x.strokeStyle=G[k];x.lineWidth=3-k;x.beginPath();
    const s=t*(k?-1.5:1)+i;x.arc(a,b,38-k*12,s,s+4.2);x.stroke()}});
  for(let i=0;i<48;i++){const h=4+Math.abs(Math.sin(i*.5+t*4)*Math.sin(i*.13+t))*30;x.fillStyle=G[i%2];x.fillRect(156+i*6,578-h/2,3,h)}
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
