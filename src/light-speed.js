const YS=562,DUR=21.2,Y0=1390,Y1=490,X=500,LT=1.282,A0=.7,SEC=A0+4*LT,S0=SEC+.9,RT=3.2,S1=S0+RT,K=60,END=S1+(499-RT)/K;
const sunT=t=>t<S0?0:t<S1?t-S0:Math.min(499,RT+(t-S1)*K);
for(let i=0;i<=4;i++)EV.push({t:A0+i*LT,k:'bell',f:i%2?880:587,g:.5},{t:A0+i*LT,k:'thud',f:90,g:.35});
EV.push({t:0,k:'pad',f:55,d:DUR,g:.18},{t:S0,k:'thud',f:55,g:1},{t:S0,k:'bell',f:392,g:.4},{t:S1,k:'burst',f:200,g:.4},{t:END,k:'burst',f:200,g:.5});
const MK=[['Mercury',193,'#b9b2a8',9],['Venus',361,'#f0d28a',13]];MK.forEach((m,i)=>EV.push({t:S1+(m[1]-RT)/K,k:'bell',f:[659,784][i],g:.45}));[523,659,784,1046].forEach((f,i)=>EV.push({t:END+i*.07,k:'bell',f,g:.38}));for(let t=S0;t<S1;t++)EV.push({t,k:'tick',f:1100,g:.2});for(let t=S1;t<END;t+=.25)EV.push({t,k:'tick',f:1400,g:.1});
const r0=rng(31),ST=[...Array(280)].map(()=>[r0()*W,r0()*H,r0()*1.5+.3,r0()*6]);
function glow(x,y,r,k){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k);g.addColorStop(1,k.slice(0,7)+'00');disc(x,y,r,g)}
function photon(y,d,len,top){const g=c.createLinearGradient(0,y,0,y-d*len);g.addColorStop(0,'#fff6b0ff');g.addColorStop(1,'#ffd84a00');c.fillStyle=g;c.fillRect(X-5,Math.min(y,y-d*len),10,len);glow(X,y,46,'#ffe86bcc');disc(X,y,11,'#fff')}
function earth(x,y,r){glow(x,y,r*2.4,'#3f8cff88');disc(x,y,r,'#3f8cff');c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.fillStyle='#57b86d';[[-.4,-.3,.45,.3],[.35,.25,.35,.5],[-.3,.6,.25,.3]].forEach(e=>{c.beginPath();c.ellipse(x+e[0]*r,y+e[1]*r,e[2]*r,e[3]*r,.4,0,TAU);c.fill()});c.restore()}
function cap(a,b,al,k='#fff'){txt(a,540,308,80,k,{al});txt(b,540,392,52,'#b9c4e6',{al,w:700})}
function ring(y,d,k){if(d>0&&d<.6){const q=d/.6;c.globalAlpha=1-q;c.strokeStyle=k;c.lineWidth=7*(1-q)+1;c.beginPath();c.arc(X,y,20+110*out(q),0,TAU);c.stroke();c.globalAlpha=1}}
function render(t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03040c');g.addColorStop(1,'#0c1230');c.fillStyle=g;c.fillRect(0,0,W,H);ST.forEach(s=>{c.globalAlpha=.3+.3*Math.sin(t*1.4+s[3]);disc(s[0],s[1],s[2],'#fff')});c.globalAlpha=1;
 c.strokeStyle='#ffffff26';c.lineWidth=2;c.setLineDash([4,14]);c.beginPath();c.moveTo(X,Y0);c.lineTo(X,Y1);c.stroke();c.setLineDash([]);
 const z=clamp((t-SEC-.25)/.5);
 if(z<1){c.save();c.globalAlpha=1-z;earth(X,Y0,15);disc(X,Y1,4.1,'#e4e4ea');glow(X,Y1,26,'#e4e4ea66');
  const u=(t-A0)/LT;if(u>0&&u<4){const i=Math.floor(u),f=u-i,up=i%2==0,y=up?lerp(Y0,Y1,f):lerp(Y1,Y0,f);photon(y,up?-1:1,Math.min(190,f*900))}c.globalAlpha=1-z;
  txt('Moon',X+60,Y1+12,42,'#fff',{a:'left',w:800,ls:0});txt('Earth',X+60,Y0+14,42,'#fff',{a:'left',w:800,ls:0});txt('384,400 km',X+60,(Y0+Y1)/2,40,'#8e9ac8',{a:'left',w:700,ls:0});txt('1.3 seconds each way',X+60,(Y0+Y1)/2+50,34,'#8e9ac8',{a:'left',w:600,ls:0});
  txt('Real time. Sizes and distance to scale.',520,1520,30,'#8e9ac8',{w:600,ls:0});c.restore();for(let i=0;i<=4;i++)ring(i%2?Y1:Y0,t-A0-i*LT,'#ffe86b')}
 if(z>0){c.save();c.globalAlpha=z;const s=sunT(t),y=lerp(YS,Y0,s/499);glow(X,Y1,190,'#ffae2baa');disc(X,Y1,58,'#ffd54a');disc(X,Y1,46,'#fff0a0');
  MK.forEach(m=>{const my=lerp(YS,Y0,m[1]/499);disc(X,my,m[3],m[2]);txt(m[0],X+60,my+13,38,s>=m[1]?'#fff':'#7f8ab8',{a:'left',w:800,ls:0})});earth(X,Y0,26);
  txt('Sun',X+100,Y1+14,42,'#fff',{a:'left',w:800,ls:0});txt('Earth',X+60,Y0+14,42,'#fff',{a:'left',w:800,ls:0});
  if(t>S0&&s<499)photon(y,1,Math.min(190,y-YS));
  const mm=Math.floor(s/60),ss=String(Math.floor(s%60)).padStart(2,'0');txt(mm+':'+ss,X-90,(Y0+Y1)/2+20,118,s>=499?'#ffe86b':'#fff',{a:'right'});txt(t<S1?'real time':s<499?'60x speed':'light travel time',X-94,(Y0+Y1)/2+72,38,t<S1?'#ff6b8a':'#8e9ac8',{a:'right',w:700,ls:0});
  txt('Distance to scale. Sun and planets enlarged.',520,1520,30,'#8e9ac8',{w:600,ls:0});c.restore();ring(Y0,t-END,'#ffe86b');MK.forEach(m=>ring(lerp(YS,Y0,m[1]/499),t-S1-(m[1]-RT)/K,m[2]))}
 if(t<2.9)cap('This is the speed of light.','In real time',1);else if(t<SEC+.25)cap('Nothing is faster.','Earth to Moon: 1.3 seconds',clamp((t-2.9)*6));else if(t<S0+1.3)cap('Now from the Sun…','Same speed, real time',clamp((t-SEC-.25)*6));else if(t<S1)cap('It IS moving. Look close.','Space is just that big',clamp((t-S0-1.3)*6));else if(t<END)cap('OK, 60x faster','Or we’d be here 8 minutes',clamp((t-S1)*6));else cap('8 minutes 19 seconds','You see the Sun as it WAS',clamp((t-END)*8),'#ffe86b')}
