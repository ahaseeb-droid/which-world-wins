const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);
const c=cv.getContext('2d');const TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const out=x=>1-Math.pow(1-clamp(x),3);
const back=x=>{x=clamp(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function txt(s,x,y,size,col,o={}){c.save();c.font=`${o.w||900} ${size}px "${o.f||'Inter Display'}"`;c.fillStyle=col;c.textAlign=o.a||'center';c.textBaseline='alphabetic';c.letterSpacing=(o.ls??-size*.02)+'px';c.globalAlpha*=o.al??1;if(o.s){c.translate(x,y);c.scale(o.s,o.s);x=y=0}if(o.tn)c.fontVariantCaps='normal';c.fillText(s,x,y);c.restore()}
const disc=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()};
let EV=[];
