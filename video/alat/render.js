// node render.js [detik,detik,...]  tanpa argumen = semua frame
const fs=require('fs'),{chromium}=require('playwright'),{gambar}=require('./adegan.js');
const S=process.env.KERJA,FPS=24,DUR=34,font=fs.readFileSync(__dirname+'/lilita.ttf').toString('base64');
(async()=>{const uji=process.argv[2]&&process.argv[2].split(',').map(Number),fr=uji||[...Array(FPS*DUR)].map((_,i)=>i/FPS);fs.mkdirSync(S+(uji?'/uji':'/fr'),{recursive:true});
 const b=await chromium.launch();let n=0;await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent(`<style>@font-face{font-family:Lilita;src:url(data:font/ttf;base64,${font})}body{margin:0;overflow:hidden}</style><div id=a></div>`);await p.evaluate(()=>document.fonts.load('20px Lilita'));
  while(n<fr.length){const i=n++;await p.evaluate(h=>{document.getElementById('a').innerHTML=h},gambar(fr[i]));await p.screenshot({path:uji?`${S}/uji/u${String(i).padStart(2,'0')}.jpg`:`${S}/fr/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:uji?80:96})}}));await b.close();console.log(fr.length,'frame')})();
