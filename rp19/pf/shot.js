const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k of ['A','B','C'])for(let i=0;i<(k=='A'?6:4);i++){await p.goto('file://'+process.cwd()+`/${k}${i}.html`);await p.waitForTimeout(250);await p.screenshot({path:`${k}${i}.png`});}await b.close();})();
