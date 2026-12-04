// Renderiza peças animadas (carrossel ou página única) de um HTML mestre.
// Cada <section class="slide" id="..." data-dur="s"> tem elementos com data-in/data-fx,
// e a página expõe window.setT(id, t). Saída por slide: <prefixo>-N.png (quadro final),
// <prefixo>-N.mp4 (animação 1080x1350) e, se pedido, <prefixo>-sequencia.mp4 (todos em sequência).
// A logo do perfil (config/perfil.json) é inserida automaticamente em cada slide.
// Áudio: por padrão cada MP4 leva trilha própria (pad grave + toque a cada data-in), normalizada em -16 LUFS.
// --trilha <arquivo> usa uma trilha fornecida (cortada na duração, com fade); --mudo gera sem áudio.
// Uso: node animar.cjs <mestre.html> <pasta-saida> <prefixo> [--fps 15] [--sequencia] [--gif] [--trilha f.mp3] [--mudo]
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const fs=require('fs');const path=require('path');
(async()=>{
 const a=process.argv.slice(2);const [html,out,pre]=a;const fps=+(a[a.indexOf('--fps')+1]||15)||15;
 const seq=a.includes('--sequencia'),gif=a.includes('--gif'),mudo=a.includes('--mudo');const trilha=a.includes('--trilha')?path.resolve(a[a.indexOf('--trilha')+1]):null;let off=0;fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
 await p.goto('file://'+path.resolve(html),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 // Logo do perfil em todo slide (canto superior direito), salvo data-sem-logo no slide.
 const logo=JSON.parse(fs.readFileSync(path.join(__dirname,'..','config','perfil.json'),'utf8')).marca.logo;
 await p.evaluate(lg=>{document.querySelectorAll('section.slide:not([data-sem-logo])').forEach(sl=>{
   const bg=getComputedStyle(sl).backgroundColor.match(/\d+/g).map(Number);const escuro=(bg[0]+bg[1]+bg[2])/3<128;
   const w=60,h=Math.round(w*(lg.proporcao||1));const d=document.createElement('div');d.className='logo-perfil';
   d.style.cssText=`position:absolute;right:88px;top:74px;width:${w}px;height:${h}px;z-index:50`;
   d.innerHTML=`<svg width="${w}" height="${h}" viewBox="${lg.viewbox}">${lg.svg.replaceAll('{principal}',escuro?'#ece6dc':'#0e0e0e').replaceAll('{destaque}','#ff5a1f')}</svg>`;
   if(getComputedStyle(sl).position==='static')sl.style.position='relative';sl.appendChild(d);});},logo);
 const slides=await p.$$eval('section.slide',s=>s.map(x=>({id:x.id,dur:+(x.dataset.dur||6),ins:[...new Set([...x.querySelectorAll('[data-in]')].map(e=>+e.dataset.in).filter(v=>v>=0))].sort((m,n)=>m-n)})));
 const lista=[];
 for(const [i,s] of slides.entries()){
  const tmp=fs.mkdtempSync(path.join(out,'q'));const el=await p.$('#'+s.id);
  const n=Math.round(s.dur*fps);
  for(let f=0;f<n;f++){await p.evaluate(([id,t])=>setT(id,t),[s.id,f/fps]);await el.screenshot({path:`${tmp}/f${String(f).padStart(4,'0')}.png`});}
  const base=`${out}/${pre}-${i+1}`;fs.copyFileSync(`${tmp}/f${String(n-1).padStart(4,'0')}.png`,base+'.png');
  const vid=mudo?base+'.mp4':`${tmp}/v.mp4`;
  execFileSync('ffmpeg',['-loglevel','error','-y','-framerate',''+fps,'-i',`${tmp}/f%04d.png`,'-c:v','libx264','-preset','slow','-crf','24','-pix_fmt','yuv420p','-movflags','+faststart',vid]);
  if(!mudo){const d=s.dur,fo=Math.max(0,d-0.8);let ain;
   if(trilha){ain=['-ss',''+off,'-i',trilha];off+=d;}
   else{const toques=s.ins.map(ti=>`0.22*sin(2*PI*1320*t)*exp(-28*(t-${ti}))*gte(t,${ti})`).join('+')||'0';
    const pad='0.05*(sin(2*PI*110*t)+0.6*sin(2*PI*164.8*t)+0.35*sin(2*PI*261.6*t))*(0.75+0.25*sin(2*PI*0.25*t))';
    ain=['-f','lavfi','-i',`aevalsrc=exprs='${pad}+${toques}':s=44100:d=${d}`];}
   execFileSync('ffmpeg',['-loglevel','error','-y','-i',vid,...ain,'-filter_complex',`[1:a]atrim=0:${d},asetpts=N/SR/TB,aformat=channel_layouts=stereo,afade=t=in:d=0.4,afade=t=out:st=${fo}:d=0.8,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100[a]`,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','128k','-t',''+d,'-movflags','+faststart',base+'.mp4']);}
  if(gif) execFileSync('ffmpeg',['-loglevel','error','-y','-framerate',''+fps,'-i',`${tmp}/f%04d.png`,'-vf','fps=12,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=48[p];[b][p]paletteuse=dither=none',base+'.gif']);
  fs.rmSync(tmp,{recursive:true});lista.push(base+'.mp4');console.log('ok',base);
 }
 if(seq){const l=`${out}/lista.txt`;fs.writeFileSync(l,lista.map(f=>`file '${path.resolve(f)}'`).join('\n'));
  execFileSync('ffmpeg',['-loglevel','error','-y','-f','concat','-safe','0','-i',l,'-c','copy','-movflags','+faststart',`${out}/${pre}-sequencia.mp4`]);fs.rmSync(l);console.log('ok sequencia');}
 await b.close();
})();
