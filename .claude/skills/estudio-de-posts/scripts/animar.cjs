// Renderiza peças animadas (carrossel ou página única) de um HTML mestre.
// Cada <section class="slide" id="..." data-dur="s"> tem elementos com data-in/data-fx,
// e a página expõe window.setT(id, t). Saída por slide: <prefixo>-N.png (quadro final),
// <prefixo>-N.mp4 (animação 1080x1350) e, se pedido, <prefixo>-sequencia.mp4 (todos em sequência).
// A logo do perfil (config/perfil.json) é inserida automaticamente em cada slide.
// Áudio: DESLIGADO por padrão (pedido de 09/12). Com --com-som: trilha livre (CC0) de assets/sons/trilhas, contínua entre os slides, + efeitos CC0 de assets/sons/efeitos,
// mixado e normalizado em -16 LUFS. Créditos em assets/sons/CREDITOS.md.
// Efeitos: por padrão só uma "transicao" na primeira entrada de cada slide. Para outros, marque o elemento com
// data-som="clique|toque-suave|alerta|transicao|transicao-curta" (ou data-som="nenhum" para calar a entrada).
// --trilha <nome-ou-arquivo> escolhe a trilha (padrão: sorteada pelo prefixo); --sem-efeitos tira os efeitos.
// Uso: node animar.cjs <mestre.html> <pasta-saida> <prefixo> [--fps 15] [--sequencia] [--gif] [--com-som [--trilha data-packet] [--sem-efeitos]]
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const fs=require('fs');const path=require('path');
(async()=>{
 const a=process.argv.slice(2);const [html,out,pre]=a;const fps=+(a[a.indexOf('--fps')+1]||15)||15;
 const seq=a.includes('--sequencia'),gif=a.includes('--gif'),mudo=!a.includes('--com-som');const semFx=a.includes('--sem-efeitos');const SONS=path.join(__dirname,'..','assets','sons');
 const trilhas=fs.readdirSync(path.join(SONS,'trilhas')).filter(f=>f.endsWith('.mp3')).sort();
 const pedida=a.includes('--trilha')?a[a.indexOf('--trilha')+1]:null;
 const trilha=pedida?(fs.existsSync(pedida)?path.resolve(pedida):path.join(SONS,'trilhas',pedida.replace(/\.mp3$/,'')+'.mp3')):path.join(SONS,'trilhas',trilhas[[...pre].reduce((h,c)=>h+c.charCodeAt(0),0)%trilhas.length]);
 const VOL={transicao:0.35,'transicao-curta':0.35,clique:1.6,'toque-suave':1.4,alerta:1.2};let off=0;fs.mkdirSync(out,{recursive:true});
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
 const slides=await p.$$eval('section.slide',s=>s.map(x=>({id:x.id,dur:+(x.dataset.dur||6),sons:(()=>{const els=[...x.querySelectorAll('[data-in]')].filter(e=>+e.dataset.in>=0).sort((m,n)=>m.dataset.in-n.dataset.in);
   const r=els.filter(e=>e.dataset.som&&e.dataset.som!=='nenhum').map(e=>({t:+e.dataset.in,som:e.dataset.som}));
   if(els.length&&!els[0].dataset.som)r.unshift({t:+els[0].dataset.in,som:'transicao'});
   return r.filter((v,i)=>r.findIndex(w=>w.t===v.t&&w.som===v.som)===i);})()})));
 const lista=[];
 for(const [i,s] of slides.entries()){
  const tmp=fs.mkdtempSync(path.join(out,'q'));const el=await p.$('#'+s.id);
  const n=Math.round(s.dur*fps);
  for(let f=0;f<n;f++){await p.evaluate(([id,t])=>setT(id,t),[s.id,f/fps]);await el.screenshot({path:`${tmp}/f${String(f).padStart(4,'0')}.png`});}
  const base=`${out}/${pre}-${i+1}`;fs.copyFileSync(`${tmp}/f${String(n-1).padStart(4,'0')}.png`,base+'.png');
  const vid=mudo?base+'.mp4':`${tmp}/v.mp4`;
  execFileSync('ffmpeg',['-loglevel','error','-y','-framerate',''+fps,'-i',`${tmp}/f%04d.png`,'-c:v','libx264','-preset','slow','-crf','24','-pix_fmt','yuv420p','-movflags','+faststart',vid]);
  if(!mudo){const d=s.dur,fo=Math.max(0,d-0.8);
   const fx=semFx?[]:s.sons.filter(e=>VOL[e.som]&&e.t<d);
   const ins=['-i',vid,'-stream_loop','-1','-i',trilha,...fx.flatMap(e=>['-i',path.join(SONS,'efeitos',e.som+'.wav')])];off+=d;
   const fxf=fx.map((e,k)=>`[${k+2}:a]aformat=channel_layouts=stereo,aresample=44100,volume=${VOL[e.som]},adelay=${Math.round(e.t*1000)}:all=1[f${k}];`).join('');
   const mix=fx.length?`[m]${fx.map((e,k)=>`[f${k}]`).join('')}amix=inputs=${fx.length+1}:normalize=0:duration=first[x];[x]`:'[m]';
   execFileSync('ffmpeg',['-loglevel','error','-y',...ins,'-filter_complex',`[1:a]atrim=${off-d}:${off},asetpts=N/SR/TB,aformat=channel_layouts=stereo,aresample=44100,volume=0.8[m];${fxf}${mix}afade=t=in:d=0.4,afade=t=out:st=${fo}:d=0.8,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100[a]`,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','128k','-t',''+d,'-movflags','+faststart',base+'.mp4']);}
  if(gif) execFileSync('ffmpeg',['-loglevel','error','-y','-framerate',''+fps,'-i',`${tmp}/f%04d.png`,'-vf','fps=12,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=48[p];[b][p]paletteuse=dither=none',base+'.gif']);
  fs.rmSync(tmp,{recursive:true});lista.push(base+'.mp4');console.log('ok',base);
 }
 if(seq){const l=`${out}/lista.txt`;fs.writeFileSync(l,lista.map(f=>`file '${path.resolve(f)}'`).join('\n'));
  execFileSync('ffmpeg',['-loglevel','error','-y','-f','concat','-safe','0','-i',l,'-c','copy','-movflags','+faststart',`${out}/${pre}-sequencia.mp4`]);fs.rmSync(l);console.log('ok sequencia');}
 await b.close();
})();
