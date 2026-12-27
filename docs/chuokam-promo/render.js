const { chromium } = require('playwright'); const fs=require('fs');
const S='/tmp/claude-0/-home-user-Edward-Portfolio/5c1e49c8-7a29-5d4e-b8ee-690fa012f8ff/scratchpad/promo';
(async () => {
  const b = await chromium.launch();
  for (const [q,dir] of [['','frames'],['?nocopy=1','frames-hero']]) {
    fs.rmSync(S+'/'+dir,{recursive:true,force:true}); fs.mkdirSync(S+'/'+dir);
    const p = await b.newPage({viewport:{width:1920,height:1080}, deviceScaleFactor:1});
    await p.goto('file://'+S+'/promo.html'+q); await p.waitForTimeout(2000); await p.evaluate(()=>document.fonts.ready);
    const fps=30, dur=30;
    for (let f=0; f<fps*dur; f++) { await p.evaluate(v=>window.seek(v), f/fps); await p.screenshot({path:`${S}/${dir}/f${String(f).padStart(4,'0')}.jpg`, type:'jpeg', quality:90}); }
    await p.close(); console.log(dir,'done');
  }
  await b.close();
})();
