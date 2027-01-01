const{chromium}=require('playwright'),fs=require('fs'),{spawn,execFileSync}=require('child_process');
const[,,name,mode]=process.argv,D=__dirname;
function wav(ev,dur,file){const SR=48000,n=Math.ceil(dur*SR),b=new Float32Array(n);let s=7;const nz=()=>{s=(s*16807)%2147483647;return s/1073741823.5-1};
 for(const e of ev){const L={tick:.05,thud:.6,bell:1.4,pluck:.5,burst:.6,pad:e.d}[e.k],o=Math.floor(e.t*SR);let lp=0,ph=0;for(let i=0;i<L*SR&&o+i<n;i++){const t=i/SR,w=2*Math.PI*e.f*t,at=Math.min(1,t/.003);let v=0;
  if(e.k=='tick')v=Math.sin(w)*Math.exp(-t*90);else if(e.k=='thud'){ph+=2*Math.PI*e.f*(1+2.5*Math.exp(-t*30))/SR;lp+=.12*(nz()-lp);v=Math.sin(ph)*Math.exp(-t*7)+lp*1.5*Math.exp(-t*22)}
  else if(e.k=='bell')v=(Math.sin(w)+.35*Math.sin(w*2.01)*Math.exp(-t*4)+.15*Math.sin(w*3.98)*Math.exp(-t*9))*Math.exp(-t*3.6)*.6;
  else if(e.k=='pluck')v=(Math.sin(w)+.4*Math.sin(2*w)*Math.exp(-t*12)+.2*Math.sin(3*w)*Math.exp(-t*20))*Math.exp(-t*9)*.7;
  else if(e.k=='burst'){lp+=.35*(nz()-lp);v=lp*Math.exp(-t*8)}
  else v=(Math.sin(w)+.6*Math.sin(w*1.5)+.5*Math.sin(w*2.005)+.25*Math.sin(w*3.01))*.5*Math.min(1,t/1.2,(L-t)/1)*(.8+.2*Math.sin(t*1.3));
  b[o+i]+=v*at*e.g}}
 const o=Buffer.alloc(44+n*2);o.write('RIFF');o.writeUInt32LE(36+n*2,4);o.write('WAVEfmt ',8);o.writeUInt32LE(16,16);o.writeUInt16LE(1,20);o.writeUInt16LE(1,22);o.writeUInt32LE(SR,24);o.writeUInt32LE(SR*2,28);o.writeUInt16LE(2,32);o.writeUInt16LE(16,34);o.write('data',36);o.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)o.writeInt16LE(Math.tanh(b[i])*30000|0,44+i*2);fs.writeFileSync(file,o)}
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});
 await p.setContent('<body style="margin:0"></body>');await p.addScriptTag({content:fs.readFileSync(D+'/common.js','utf8')+fs.readFileSync(D+'/'+name+'.js','utf8')+';window.API={DUR,EV,g:t=>{c.globalAlpha=1;render(t);return cv.toDataURL("image/jpeg",.95).slice(23)}}'});
 await p.evaluate(async()=>{for(const w of[500,600,700,800,900])await document.fonts.load(w+' 40px "Inter Display"')});
 const{DUR,EV,I}=await p.evaluate(()=>({DUR:API.DUR,EV:API.EV,I:window.INFO}));console.log(name,DUR,I?JSON.stringify(I):'');
 const T=process.env.TMPD;
 if(mode=='still'){let i=0;for(const f of process.argv.slice(4))fs.writeFileSync(`${T}/${name}_${i++}.jpg`,Buffer.from(await p.evaluate(t=>API.g(t),+f),'base64'));execFileSync('ffmpeg',['-y','-v','error','-i',`${T}/${name}_%d.jpg`,'-vf','scale=432:-1,tile='+i+'x1','-frames:v','1',`${T}/${name}_sheet.png`])}
 else{wav(EV,DUR,`${T}/${name}.wav`);const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','60','-i','-','-i',`${T}/${name}.wav`,'-c:v','libx264','-preset','medium','-crf','17','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',`${D}/../${name}.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<Math.floor(DUR*60);f++){const b=Buffer.from(await p.evaluate(t=>API.g(t),f/60),'base64');if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
 await br.close()})();
