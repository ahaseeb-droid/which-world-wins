const DUR=20.6,T0=1.2,SP=7,RR=104,TW=720,TH=240;
const P=[['Earth',23.93],['Jupiter',9.93],['Venus',5832],['Saturn',10.56],['Mars',24.62],['Neptune',16.11]].map((p,i)=>({n:p[0],h:p[1],x:i%2?760:300,y:590+(i>>1)*330}));
const col={Earth:'#5aa2ff',Jupiter:'#f0c79a',Venus:'#f5d98a',Saturn:'#ecd59a',Mars:'#ff8a5c',Neptune:'#6f8cff'};
const TX={};P.forEach((p,k)=>{const q=document.createElement('canvas');q.width=TW;q.height=TH;const g=q.getContext('2d'),r=rng(k*13+5);
 const el=(f,x,y,a,b,o=0)=>{g.fillStyle=f;for(const s of[-TW,0,TW]){g.beginPath();g.ellipse(x+s,y,a,b,o,0,TAU);g.fill()}};
 const bands=(cs)=>cs.forEach((h,i)=>{g.fillStyle=h;g.fillRect(0,i*TH/cs.length,TW,TH/cs.length+1)});
 if(p.n=='Earth'){g.fillStyle='#2f7df0';g.fillRect(0,0,TW,TH);[[90,80,60,38],[130,160,30,50],[300,70,50,30],[330,140,45,55],[470,70,95,42],[560,175,42,24],[640,110,24,20]].forEach(e=>el('#4fb06a',...e,.3));[0,TH].forEach(y=>el('#fff',360,y,400,20));for(let i=0;i<11;i++)el('#ffffffbb',r()*TW,30+r()*180,40+r()*40,6+r()*5)}
 if(p.n=='Jupiter'){bands(['#c9a27c','#f0dcc0','#b06b42','#f6e6cf','#e2b88c','#a65f3a','#f3dcc0','#c48f66','#b98d6b']);for(let i=0;i<26;i++)el(['#fff4e066','#8f4f2e55'][i%2],r()*TW,20+r()*200,30+r()*40,4+r()*4);el('#b5381f',210,158,40,20)}
 if(p.n=='Venus'){bands(['#e8c16a','#f3d78f','#e0b560','#f6e0a4','#e5bd6c','#eed08a']);for(let i=0;i<20;i++)el('#fff3c855',r()*TW,r()*TH,60+r()*60,7+r()*6,.15)}
 if(p.n=='Saturn'){bands(['#c9ab72','#e8d29c','#d9bd84','#f2e2b6','#dcc08a','#c8a970','#b8985f']);for(let i=0;i<14;i++)el('#fff6d866',r()*TW,30+r()*180,26+r()*30,4+r()*3)}
 if(p.n=='Mars'){g.fillStyle='#e0673c';g.fillRect(0,0,TW,TH);for(let i=0;i<30;i++)el(['#9c3a1f88','#f0956a88'][i%2],r()*TW,25+r()*190,12+r()*45,8+r()*16,r());el('#fff',360,0,400,16)}
 if(p.n=='Neptune'){bands(['#3858d6','#4a70ee','#3f62e0','#5b84f8','#4468e6','#3553cc']);el('#1f3596',260,140,44,19);for(let i=0;i<14;i++)el('#dbe6ff88',r()*TW,30+r()*180,26+r()*36,3+r()*3)}
 TX[p.n]=q});
const r0=rng(21),ST=[...Array(240)].map(()=>[r0()*W,r0()*H,r0()*1.7+.4,r0()*6]);
const TJ=T0+99.3/SP,TS=T0+105.6/SP;
P.forEach((p,i)=>{for(let n=1;n<=10;n++){const t=T0+n*p.h/SP;if(t<TS+.01&&p.n!='Venus')EV.push({t,k:'pluck',f:[261,523,0,440,294,349][i]*(1+.03*n),g:p.n=='Jupiter'?.4:.24})}});
EV.push({t:0,k:'pad',f:55,d:DUR,g:.16},{t:TJ,k:'burst',f:200,g:.5},{t:TS,k:'bell',f:587,g:.35},{t:TS+1,k:'thud',f:60,g:.9});[523,659,784,1046].forEach((f,i)=>EV.push({t:TJ+i*.07,k:'bell',f,g:.38}));
function globe(p,rot,R){const q=TX[p.n];for(let x=-R;x<R;x+=2){const u=((Math.asin(clamp((x+1)/R,-1,1))/TAU-rot)%1+1)%1,h=Math.sqrt(R*R-(x+1)*(x+1));c.drawImage(q,Math.min(TW-3,u*TW),TH/2*(1-h/R),3,TH*h/R,p.x+x,p.y-h,2.6,h*2)}
 const a=((rot%1)+1)%1*TAU;if(Math.cos(a)>0)disc(p.x+Math.sin(a)*R,p.y,11*Math.max(.35,Math.cos(a)),'#ff2f5e');
 const s=c.createRadialGradient(p.x-R*.35,p.y-R*.4,R*.1,p.x,p.y,R*1.02);s.addColorStop(0,'#ffffff22');s.addColorStop(.5,'#0000');s.addColorStop(1,'#000c');disc(p.x,p.y,R+1,s)}
function cap(a,b,al,k='#fff'){txt(a,540,308,78,k,{al});txt(b,540,392,52,'#b9c4e6',{al,w:700})}
function render(t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070616');g.addColorStop(1,'#1d1442');c.fillStyle=g;c.fillRect(0,0,W,H);ST.forEach(s=>{c.globalAlpha=.35+.35*Math.sin(t*1.5+s[3]);disc(s[0],s[1],s[2],'#fff')});c.globalAlpha=1;
 const hr=Math.max(0,t-T0)*SP,fin=t>TS+1;
 P.forEach(p=>{const n=hr/p.h,done=n>=10,R=p.n=='Saturn'?80:RR,rk=p.n=='Jupiter'?1:2;c.save();if(fin&&p.n!='Venus')c.globalAlpha=.3;
  const tilt=p.n=='Saturn';if(tilt){c.strokeStyle='#d9c391';c.lineWidth=13;c.beginPath();c.ellipse(p.x,p.y,R*1.5,R*.32,-.12,Math.PI,TAU);c.stroke()}
  globe(p,p.n=='Venus'?-n:n,R);
  if(tilt){c.beginPath();c.lineWidth=13;c.ellipse(p.x,p.y,R*1.5,R*.32,-.12,0,Math.PI);c.stroke()}
  c.lineWidth=9;c.lineCap='round';c.strokeStyle='#ffffff1f';c.beginPath();c.arc(p.x,p.y,RR+24,0,TAU);c.stroke();if(n>.001){c.strokeStyle=done?'#fff':col[p.n];c.beginPath();c.arc(p.x,p.y,RR+24,-TAU/4,-TAU/4+TAU*Math.min(1,n/10));c.stroke()}
  txt(p.n,p.x-8,p.y+RR+70,36,'#fff',{a:'right',w:800,ls:0});txt(done?(rk==1?'1st':'2nd'):n.toFixed(p.n=='Venus'?2:1),p.x+10,p.y+RR+70,40,col[p.n],{a:'left'});
  if(p.n=='Jupiter'&&t>TJ&&t<TJ+.6){const k=(t-TJ)/.6;c.globalAlpha=1-k;c.strokeStyle='#fff';c.lineWidth=10*(1-k)+1;c.beginPath();c.arc(p.x,p.y,RR+24+120*out(k),0,TAU);c.stroke()}
  if(fin&&p.n=='Venus'){c.strokeStyle='#ff2f5e';c.lineWidth=8;c.beginPath();c.arc(p.x,p.y,RR+37+3*Math.sin(t*8),0,TAU);c.stroke()}c.restore()});
 if(t<3.4)cap('First to 10 spins wins.','Pick your planet',1);else if(t<7)cap('Every spin is one day','1 second here = 7 hours',clamp((t-3.4)*6));else if(t<11)cap('Jupiter or Saturn?','It’s going to be close',clamp((t-7)*6));else if(t<TJ)cap('Is Venus even trying?','Zero spins so far',clamp((t-11)*6));else if(!fin)cap('JUPITER WINS','Its day is under 10 hours',clamp((t-TJ)*8),'#ffd9a8');else cap('Venus needs 6.7 years','to finish the same race',clamp((t-TS-1)*8),'#f5d98a');
 txt('Time elapsed: '+Math.floor(hr/24)+' days '+Math.floor(hr%24)+' hours. Planet sizes not to scale.',530,1535,28,'#9aa4cf',{w:600,ls:0})}
