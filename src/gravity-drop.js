const DUR=21.8,T0=1.3,TOP=500,BASE=1310,PR=60,BR=17;
const wl=[['Earth',9.81,'#3f8cff','#0b2c66'],['Moon',1.62,'#d9d9de','#5d5e68'],['Jupiter',24.79,'#f0c79a','#8a5230'],['Pluto',.62,'#e9d3bd','#7b5a4a'],['Sun',274,'#fff0a0','#ff8a1e'],['Mars',3.71,'#ff8a5c','#7a2a16']]
 .map((w,i)=>({n:w[0],g:w[1],a:w[2],b:w[3],x:125+i*152,t:Math.sqrt(200/w[1]),v:Math.sqrt(200*w[1])*3.6}));
[...wl].sort((a,b)=>a.t-b.t).forEach((w,i)=>{w.rank=i+1;EV.push({t:T0+w.t,k:'thud',f:[95,80,70,62,56,48][i],g:.9},{t:T0+w.t,k:'bell',f:[880,784,659,587,523,392][i],g:.4})});
for(let i=0;i<18;i++)EV.push({t:T0+i,k:'tick',f:i>11?1500:1100,g:i>11?.16:.09});
EV.push({t:0,k:'pad',f:55,d:DUR,g:.16});
const r0=rng(4),st=[...Array(260)].map(()=>[r0()*W,r0()*H,r0()*1.7+.4,r0()*6]);
const tex={};wl.forEach((w,k)=>{const q=document.createElement('canvas');q.width=q.height=PR*2;const g=q.getContext('2d'),r=rng(k*9+3);g.beginPath();g.arc(PR,PR,PR,0,TAU);g.clip();
 g.fillStyle=w.a;g.fillRect(0,0,200,200);
 if(w.n=='Jupiter'){['#c98d5f','#f6dfc0','#a9663e','#eec9a0','#c48258','#f3dcc0'].forEach((h,i)=>{g.fillStyle=h;g.fillRect(0,8+i*19,200,8+r()*6)});g.fillStyle='#b5482a';g.beginPath();g.ellipse(78,78,15,9,0,0,TAU);g.fill()}
 else if(w.n=='Earth'){g.fillStyle='#4fb06a';[[35,38,24,17],[52,82,14,24],[98,52,20,28]].forEach(e=>{g.beginPath();g.ellipse(...e,.4,0,TAU);g.fill()});g.fillStyle='#ffffffcc';[[60,20,34,5],[85,92,28,5],[30,62,22,4]].forEach(e=>{g.beginPath();g.ellipse(...e,-.15,0,TAU);g.fill()})}
 else if(w.n=='Pluto'){g.fillStyle='#fff6ea';g.beginPath();g.ellipse(52,70,20,24,.5,0,TAU);g.ellipse(80,68,20,22,-.5,0,TAU);g.fill();g.fillStyle='#8d5f49aa';g.beginPath();g.ellipse(14,92,26,13,0,0,TAU);g.fill()}
 else if(w.n!='Sun'){for(let i=0;i<13;i++){g.fillStyle=w.b+'66';g.beginPath();g.arc(r()*120,r()*120,3+r()*12,0,TAU);g.fill()}}
 const s=g.createRadialGradient(40,34,10,PR,PR,PR*1.05);if(w.n=='Sun'){s.addColorStop(0,'#fffbe0');s.addColorStop(.6,'#ffd04a');s.addColorStop(1,'#ff7a12')}else{s.addColorStop(0,'#0000');s.addColorStop(.55,'#0002');s.addColorStop(1,'#000b')}g.fillStyle=s;g.fillRect(0,0,200,200);tex[w.n]=q});
function cap(a,b,al,col='#fff'){txt(a,540,318,78,col,{al});txt(b,540,404,58,'#b9c4e6',{al,w:700})}
function render(t){const e=t-T0;let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060818');g.addColorStop(.7,'#101536');g.addColorStop(1,'#1b1740');c.fillStyle=g;c.fillRect(0,0,W,H);
 st.forEach(s=>{c.globalAlpha=.35+.35*Math.sin(t*1.5+s[3]);disc(s[0],s[1],s[2],'#fff')});c.globalAlpha=1;
 let sh=0;wl.forEach(w=>{const d=e-w.t;if(d>0&&d<.35)sh=Math.max(sh,(1-d/.35)*13*(w.n=='Sun'?1.6:1))});c.save();c.translate(Math.sin(t*95)*sh,Math.cos(t*83)*sh);
 const Y1=BASE-PR-BR;c.lineWidth=2;for(let m=0;m<=100;m+=25){const y=lerp(Y1+BR,TOP,m/100);c.strokeStyle='#ffffff1c';c.beginPath();c.moveTo(50,y);c.lineTo(960,y);c.stroke();txt(m+' m',968,y+9,24,'#8792bd',{a:'left',w:600,ls:0})}
 wl.forEach(w=>{const p=clamp(e/w.t),y=lerp(TOP,Y1,p*p),d=e-w.t;
  if(w.n=='Sun'){const q=c.createRadialGradient(w.x,BASE,PR*.8,w.x,BASE,PR*1.7);q.addColorStop(0,'#ffab3daa');q.addColorStop(1,'#ffab3d00');disc(w.x,BASE,PR*1.7,q)}
  c.drawImage(tex[w.n],w.x-PR,BASE-PR);
  if(e>0){const k=c.createLinearGradient(0,TOP,0,y);k.addColorStop(0,w.a+'00');k.addColorStop(1,w.a+(d>0?'38':'aa'));c.fillStyle=k;c.fillRect(w.x-BR*.7,TOP,BR*1.4,Math.max(0,y-TOP))}
  if(d>0&&d<.7){const k=d/.7;c.globalAlpha=1-k;c.strokeStyle=w.a;c.lineWidth=7*(1-k)+1;c.beginPath();c.ellipse(w.x,Y1+BR,20+90*out(k),8+30*out(k),0,0,TAU);c.stroke();c.globalAlpha=1}
  const b=d>0?Math.abs(Math.sin(d*9))*22*Math.exp(-d*5):0;disc(w.x,y-b,BR+4,'#0006');disc(w.x,y-b,BR,'#ff4d6d');disc(w.x-5,y-b-6,5,'#ffd2da');
  txt(w.n,w.x,BASE+PR+44,32,'#fff',{w:800,ls:0});
  if(d>0){const s=back(d/.3);txt(w.t.toFixed(w.t<1?2:1)+' s',w.x,BASE+PR+92,42,w.a,{s});txt(Math.round(w.v)+' km/h',w.x,BASE+PR+126,24,'#aeb9de',{w:600,ls:0,al:clamp(d*3)})}
  else txt(Math.max(0,e).toFixed(1),w.x,BASE+PR+92,38,'#7681ab',{w:700})});c.restore();
 if(e<1.9)cap('Same 100 m drop.','Which ball lands LAST?',1);
 else if(e<4.6)cap('Sun: under 1 second','Jupiter is next',clamp((e-1.9)*6));
 else if(e<7.4)cap('Earth: 4.5 seconds','3 balls still falling',clamp((e-4.6)*6));
 else if(e<11.2)cap('Moon or Pluto?','Last one down loses',clamp((e-7.4)*6));
 else if(e<14.4)cap('Pluto is STILL falling','Everyone else has landed',clamp((e-11.2)*6));
 else if(e<17.97)cap('Why so slow?','Pluto has 6% of Earth’s gravity',clamp((e-14.4)*6));
 else cap('18 seconds.','And it lands at just 40 km/h',clamp((e-17.97)*8),'#ffd9a8');
 txt('No air resistance. Gravity at the surface or cloud tops.',510,1556,23,'#8792bd',{w:500,ls:0})}
