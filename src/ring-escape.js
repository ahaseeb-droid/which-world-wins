const DUR=21.5,N=10,CX=540,CY=880,BR=15,LIM=20,FPS=60,SUB=8;
const R=i=>128+i*36,scale=[0,2,4,7,9];const note=i=>261.63*Math.pow(2,(scale[i%5]+12*Math.floor(i/5))/12);
function sim(seed){const r=rng(seed),ph=[...Array(N)].map(()=>r()*TAU),om=ph.map((_,i)=>(i%2?-1:1)*(.9+r()*.9)),a=r()*TAU;let x=0,y=0,vx=Math.cos(a)*620,vy=Math.sin(a)*620,k=0;const F=[],hit=[],esc=[];
 for(let f=0;f<DUR*FPS;f++){for(let s=0;s<SUB;s++){const dt=1/FPS/SUB,t=(f+s/SUB)/FPS;vy+=520*dt;x+=vx*dt;y+=vy*dt;const d=Math.hypot(x,y);
  if(k<N&&d+BR>=R(k)){const nx=x/d,ny=y/d,vn=vx*nx+vy*ny;if(vn>0){let q=(Math.atan2(y,x)-(ph[k]+om[k]*t))%TAU;if(q<0)q+=TAU;if(q<GAP(k)){esc.push({t,x,y,k});k++}else{vx-=2*vn*nx;vy-=2*vn*ny;const j=(r()-.5)*.5,C=Math.cos(j),S=Math.sin(j);[vx,vy]=[vx*C-vy*S,vx*S+vy*C];const v=Math.hypot(vx,vy),m=clamp(v,760,1050)/v;vx*=m;vy*=m;const z=(R(k)-BR)/d;x*=z;y*=z;hit.push({t,x,y,k})}}}}
  F.push([x,y,k])}return{F,hit,esc,ph,om}}
const GAP=()=>.72;let S,seed=0;
for(;seed<60000;seed++){S=sim(seed);if(S.esc.length==N&&S.esc[9].t>19.1&&S.esc[9].t<19.7&&S.esc[0].t>.5&&S.esc[0].t<1.8&&S.esc[8].t>15.5&&S.esc[8].t<17.8&&S.esc.every((e,i)=>!i||e.t-S.esc[i-1].t<3.9))break}
const E9=S.esc[9]?.t;window.INFO={seed,esc:S.esc.map(e=>e.t),hits:S.hit.length};
let n=0;S.hit.forEach(h=>EV.push({t:h.t,k:'pluck',f:note(h.k+(n++%4)),g:.42}));S.esc.forEach(h=>{EV.push({t:h.t,k:'burst',f:200,g:.4});[0,2,4].forEach(j=>EV.push({t:h.t+j*.03,k:'bell',f:note(h.k+j),g:.3}))});
[0,2,4,5,7,9].forEach((j,i)=>EV.push({t:E9+.1+i*.07,k:'bell',f:note(j+3),g:.35}));for(let i=15;i<E9;i++)EV.push({t:i,k:'tick',f:900,g:.2});EV.push({t:0,k:'pad',f:65.4,d:DUR,g:.13});
const hue=i=>`hsl(${(330+i*30)%360} 95% 62%)`,pr=rng(8),PT=S.esc.map(e=>[...Array(90)].map(()=>{const a=pr()*TAU,v=90+pr()*420;return[a,v,pr()*5+2,pr()]}));
function render(t){const fr=S.F[Math.min(S.F.length-1,Math.round(t*FPS))],f=Math.round(t*FPS),k=fr[2];c.fillStyle='#09090d';c.fillRect(0,0,W,H);
 const last=S.esc.filter(e=>e.t<=t).pop(),se=last?t-last.t:9;const gl=c.createRadialGradient(CX,CY,0,CX,CY,800);gl.addColorStop(0,`hsla(${(330+k*30)%360} 90% 55% / ${.13+.25*Math.exp(-se*5)})`);gl.addColorStop(1,'#0000');c.fillStyle=gl;c.fillRect(0,0,W,H);
 c.save();const sh=Math.exp(-se*9)*12;c.translate(CX+Math.sin(t*90)*sh,CY+Math.cos(t*77)*sh);
 for(let i=0;i<N;i++){const e=S.esc[i],d=t-e.t;if(d>.45)continue;const a=S.ph[i]+S.om[i]*t,q=d>0?d/.45:0,h=S.hit.filter(h=>h.k==i&&h.t<=t).pop(),fl=h?Math.exp(-(t-h.t)*10):0;
  c.globalAlpha=(1-q)*(i==k||q?1:.62);c.lineCap='round';c.strokeStyle=fl>.25?'#fff':hue(i);c.lineWidth=(i==k?13:9)+fl*9;c.shadowColor=hue(i);c.shadowBlur=i==k?28:0;c.beginPath();c.arc(0,0,R(i)+6+out(q)*50,a+GAP(i),a+TAU);c.stroke();c.shadowBlur=0}
 c.globalAlpha=1;S.esc.forEach((e,i)=>{const d=t-e.t;if(d<0||d>1)return;PT[i].forEach(p=>{const z=R(i)+p[1]*out(d)*.6;c.globalAlpha=(1-d)*(.4+.6*p[3]);disc(Math.cos(p[0])*z,Math.sin(p[0])*z+d*d*160,p[2],hue(i))})});
 for(let j=34;j>0;j--){const p=S.F[f-j];if(!p)continue;c.globalAlpha=.5*(1-j/35);disc(p[0],p[1],BR*(1-j/40),hue(k))}c.globalAlpha=1;c.shadowColor='#fff';c.shadowBlur=30;disc(fr[0],fr[1],BR,'#fff');c.restore();
 const won=t>=E9,left=Math.max(0,LIM-(won?E9:t)),pu=!won&&left<5?1+.12*Math.exp(-(t%1)*6):1;
 if(won){txt('ESCAPED!',540,330,128,'#fff',{s:back((t-E9)/.3)});txt(`with ${left.toFixed(2)} s left`,540,880+20,76,'#fff',{al:clamp((t-E9-.3)*4),w:800})}
 else{txt(t<4?'10 rings. 20 seconds.':k<9?`${N-k} rings left`:'LAST RING',540,300,80,'#fff');txt(t<4?'Can the ball get out?':'',540,372,52,'#a5a5b8',{w:700})}
 if(!won)txt(left.toFixed(1),540,t<4?1450:1450,120,left<5?'#ff4060':'#fff',{s:pu})}
