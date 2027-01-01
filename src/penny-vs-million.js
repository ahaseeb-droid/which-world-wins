const B=1370,MH=760,ds=[0];let q0=1.9;for(let d=1;d<=30;d++){ds[d]=q0;q0+=d<=12?.27:d<=20?.34:d<=27?.58:1.05}const DUR=ds[30]+4;
const val=d=>d<1?.01:.01*Math.pow(2,d-1),fm=v=>v<100?'$'+v.toFixed(2):'$'+Math.floor(v).toLocaleString('en-US');
for(let d=1;d<=30;d++){EV.push({t:ds[d],k:'pluck',f:196*Math.pow(2,d/12),g:.42});if(d>20)EV.push({t:ds[d],k:'thud',f:60+d,g:(d-20)*.07})}
EV.push({t:ds[28]+.1,k:'burst',f:200,g:.5});[523,659,784,1046].forEach((f,i)=>EV.push({t:ds[30]+.35+i*.08,k:'bell',f,g:.4}));EV.push({t:0,k:'pad',f:49,d:DUR,g:.13},{t:0,k:'bell',f:523,g:.3});
const mr=rng(2),CF=[...Array(70)].map(()=>[mr()*W,mr()*700,mr()*6,mr()*TAU,200+mr()*260]);
function tower(x,w,h,step,a,b,edge){const y=B-h;c.save();c.beginPath();c.roundRect(x,y,w,h,[Math.min(14,h/2),Math.min(14,h/2),0,0]);c.clip();c.fillStyle=a;c.fillRect(x,y,w,h);c.fillStyle=b;if(step>3)for(let k=0;k*step<h;k++)c.fillRect(x,B-(k+1)*step,w,Math.max(1.5,step*.16));c.fillStyle='#ffffff30';c.fillRect(x,y,w*.16,h);c.fillStyle='#00000018';c.fillRect(x+w*.8,y,w*.2,h);edge&&edge(y);c.restore()}
function render(t){let d=0;while(d<30&&ds[d+1]<=t)d++;const e=d?out((t-ds[d])/.22):1,v=d<2?.01:lerp(val(d-1),val(d),e),sc=MH/Math.max(1.12e6,v*1.04);const over=v>1e6;
 c.fillStyle=over?'#ffd23f':'#f4efe4';c.fillRect(0,0,W,H);c.strokeStyle=over?'#00000012':'#1113240f';c.lineWidth=2;for(let y=560;y<B;y+=90){c.beginPath();c.moveTo(70,y);c.lineTo(950,y);c.stroke()}
 const ink='#14162b',sub='#5c5f74';
 const h1=1e6*sc,h2=Math.max(7,v*sc);
 tower(130,330,h1,1e5*sc,'#1f9d63','#0f6e42',y=>{if(h1>300){c.globalAlpha=.9;for(let k=0;k<10;k++){c.fillStyle='#e9f7ec';c.fillRect(130+135,B-(k+1)*1e5*sc+1e5*sc*.16,60,1e5*sc*.84)}c.globalAlpha=1}});
 tower(560,330,h2,Math.max(13,0),'#d9793d','#a9521f');
 c.fillStyle=ink;c.fillRect(70,B,880,7);
 txt('$1,000,000',295,B-h1-24,54,'#0f6e42');const pop=1+.1*Math.exp(-(t-ds[d])*9)*(d?1:0);txt(fm(v),725,B-h2-26,v>1e5?62:58,'#a3430f',{s:pop});
 txt('Cash today',295,B+58,40,ink,{w:800});txt('1¢, doubled daily',725,B+58,40,ink,{w:800});
 if(t<ds[1]){txt('$1,000,000 now,',540,300,92,ink);txt('or 1¢ that doubles',540,392,80,'#a3430f');txt('every day for 30 days?',540,478,80,'#a3430f')}
 else{txt('DAY '+d,540,345,150,ink,{s:pop});const L=d<8?'Pick one. Quick.':d<14?'Regretting the penny?':d<16?'Halfway: $163. Ouch.':d<20?'Won’t even buy a used car':d<24?'Still under $50,000':d<28?'Wait for it…':d<30?'The penny just passed the million':'5x the million';txt(L,540,430,54,over?ink:sub,{w:800})}
 if(d==30&&t>ds[30]+1.3){const a=back((t-ds[30]-1.3)/.3);c.save();c.translate(295,800);c.scale(a,a);c.fillStyle=ink;c.beginPath();c.roundRect(-215,-105,430,210,26);c.fill();txt('Took the cash?',0,-28,44,'#fff',{w:700});txt('−$4,368,709',0,48,56,'#ffd23f');c.restore()}
 if(d>=28){const z=t-ds[28];CF.forEach((p,i)=>{const y=-700+p[1]+z*p[4];c.save();c.translate(p[0]+Math.sin(z*2+p[2])*22,y);c.rotate(p[3]+z*2.4);c.scale(1,Math.cos(z*5+p[2]));c.fillStyle=['#1f9d63','#d9793d','#14162b','#fff'][i%4];c.fillRect(-10,-6,20,12);c.restore()})}}
