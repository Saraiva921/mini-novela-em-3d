const {chromium}=require('playwright');const fs=require('fs');
const path=require('path');const S=path.resolve(__dirname),EP=path.resolve(__dirname,'../egua-mana-ep2'),OUT=S+'/frames';fs.mkdirSync(OUT,{recursive:true});
const F='file://'+S+'/node_modules/@fontsource/';
const FONTS=[['Luckiest Guy',400,'luckiest-guy/files/luckiest-guy-latin-400-normal.woff2'],['Nunito',600,'nunito/files/nunito-latin-600-normal.woff2'],['Nunito',800,'nunito/files/nunito-latin-800-normal.woff2'],['Nunito',900,'nunito/files/nunito-latin-900-normal.woff2']].map(([f,w,u])=>`@font-face{font-family:"${f}";src:url(${F+u}) format("woff2");font-weight:${w}}`).join('\n');
const FPS=+process.argv[2]||30,T0=+(process.argv[3]||0),T1=+(process.argv[4]||58);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:720,height:1280}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({body:fs.readFileSync(S+'/node_modules/three/build/three.min.js'),contentType:'text/javascript'});if(u.includes('fonts.googleapis'))return r.fulfill({body:FONTS,contentType:'text/css'});if(u.startsWith('file:'))return r.continue();return r.abort()});
await p.goto('file://'+EP+'/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>document.fonts.ready);
await p.evaluate(()=>__capture());
if(T0===0){const wav=await p.evaluate(()=>__renderAudio());fs.writeFileSync(S+'/audio.wav',Buffer.from(wav,'base64'))}
const st=Date.now();
for(let f=Math.round(T0*FPS);f<Math.round(T1*FPS);f++){await p.evaluate(t=>__renderAt(t),f/FPS);await p.screenshot({path:`${OUT}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});if(f%150===0)console.log(f,((Date.now()-st)/1000).toFixed(0)+'s')}
await b.close();console.log('done')})();
