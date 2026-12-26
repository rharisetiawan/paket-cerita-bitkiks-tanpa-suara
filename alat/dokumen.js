const fs=require('fs'),D=require('docx'),T=require('./semua.js'),{KUNCI}=require('./cerita.js');
const {Document,Packer,Paragraph:P,TextRun:R,Table,TableRow,TableCell,WidthType,ShadingType,BorderStyle,HeadingLevel,ImageRun,Footer,PageNumber,AlignmentType,LevelFormat,Bookmark,InternalHyperlink,VerticalAlign}=D;
const OUT=require('path').join(__dirname,'..')+'/',F='Arial',N='0D2350',O='C8460F',L=10206; // lebar isi A4 margin 0,59 inci
const BUKA_G="Create an image using exactly the same three clay characters and the same handmade claymation style as the first image (same faces, clothes, Kubi design with arms, legs, orange shoes). Vertical 9:16, full-bleed. Keep the top quarter as empty plain backdrop. No text, no letters, no numbers, no logos, no watermark. Scene:";
const BUKA_K="Animate this exact image as a vertical 9:16 claymation stop-motion shot, handmade plasticine look, slightly stepped motion. Keep the characters, clothes, colours and background exactly as in the image. Locked-off camera with a very slow gentle push-in. The empty plain backdrop at the top must stay empty. No text, no captions, no speech, no talking, no music; only soft playful sound effects. Action:";
const ADIK="The little brother is a clay boy of about 5 with short black hair, a green t-shirt and navy shorts.";
const promptG=(a,s)=>{let g=a.g.replace('no numbers','');let x=`${BUKA_G} ${g} Only show the characters named in this scene.`;if(/little brother/.test(g))x+=' '+ADIK;if(s.judul==='Enam atau Sembilan?')x=x.replace('no letters, no numbers','no letters, no other numbers')+' The big orange clay shape is the only numeral allowed.';return x};
const promptK=a=>`${BUKA_K} ${a.k}${/Kubi/.test(a.g)?' '+KUNCI:''}`;
const p=(t,o={})=>new P({spacing:{after:o.after??100,before:o.before??0,line:o.line??276},keepNext:o.keepNext,keepLines:o.keepLines,alignment:o.align,numbering:o.num&&{reference:o.num,level:0},children:(Array.isArray(t)?t:[t]).map(x=>typeof x==='string'?new R({text:x,size:o.size??21,color:o.color,bold:o.bold}):x)});
const b=(t,o={})=>new R({text:t,bold:true,size:21,...o});
const gr={style:BorderStyle.SINGLE,size:4,color:'D5DAE6'},brd={top:gr,bottom:gr,left:gr,right:gr};
const sel=(isi,w,o={})=>new TableCell({width:{size:w,type:WidthType.DXA},borders:brd,verticalAlign:VerticalAlign.CENTER,shading:o.fill&&{type:ShadingType.CLEAR,fill:o.fill,color:'auto'},margins:{top:70,bottom:70,left:110,right:110},children:(Array.isArray(isi)?isi:[isi]).map(x=>typeof x==='string'?new P({spacing:{after:0,before:0},children:[new R({text:x,size:o.size??20,bold:o.bold,color:o.color})]}):x)});
const tabel=(ws,kepala,baris)=>new Table({width:{size:ws.reduce((a,x)=>a+x,0),type:WidthType.DXA},columnWidths:ws,rows:[new TableRow({tableHeader:true,cantSplit:true,children:kepala.map((k,i)=>sel(k,ws[i],{fill:N,bold:true,color:'FFFFFF'}))}),...baris.map(r=>new TableRow({cantSplit:true,children:r.map((c,i)=>c instanceof TableCell?c:sel(c,ws[i]))}))]});
const h=(t,lv,o={})=>new P({heading:lv,pageBreakBefore:o.baru,children:o.id?[new Bookmark({id:o.id,children:[new R(t)]})]:[new R(t)]});
const H1=HeadingLevel.HEADING_1,H2=HeadingLevel.HEADING_2,H3=HeadingLevel.HEADING_3;
const doc=(judul,anak)=>new Document({title:judul,creator:'BitKids',description:judul,
 styles:{default:{document:{run:{font:F,size:21,color:'1D2433'}},title:{run:{font:F,size:52,bold:true,color:N},paragraph:{spacing:{before:0,after:120},keepNext:true}},
  heading1:{run:{font:F,size:34,bold:true,color:N},paragraph:{spacing:{before:300,after:120},keepNext:true}},
  heading2:{run:{font:F,size:28,bold:true,color:O},paragraph:{spacing:{before:160,after:80},keepNext:true}},
  heading3:{run:{font:F,size:23,bold:true,color:N},paragraph:{spacing:{before:200,after:80},keepNext:true}}}},
 numbering:{config:[{reference:'langkah',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:480,hanging:360}}}}]},{reference:'butir',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:480,hanging:280}}}}]}]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:850,bottom:850,left:850,right:850,footer:400}}},footers:{default:new Footer({children:[new P({alignment:AlignmentType.RIGHT,children:[new R({text:judul+'  ·  ',size:16,color:'6B7486'}),new R({children:[PageNumber.CURRENT],size:16,color:'6B7486'})]})]})},children:anak}]});
const simpan=async(n,d)=>{fs.writeFileSync(OUT+n,await Packer.toBuffer(d));console.log(n,(fs.statSync(OUT+n).size/1e6).toFixed(2)+' MB')};
const baris=(t,o)=>t.split('\n').map(x=>p(x,{after:30,...o}));
const halaman=s=>{const panjang=s.adegan.length>4,w=680,img=fs.readFileSync(OUT+'sketsa/'+s.id+'.png'),lb=img.readUInt32BE(16),tg=img.readUInt32BE(20),pakai=w;
 const ws=panjang?[950,2350,4506,2400]:[1050,3650,5506];
 return[h(`${s.id}. ${s.judul}`,H2,{baru:true,id:s.id}),p([b('Belajar: '),s.belajar+(/[.!?]$/.test(s.belajar)?' ':'. '),b('Durasi: '),s.durasi],{after:120}),
 new P({spacing:{after:140},alignment:AlignmentType.CENTER,children:[new ImageRun({type:'png',data:img,transformation:{width:pakai,height:Math.round(pakai*tg/lb)},altText:{title:s.judul,name:s.id,description:`Sketsa ${s.adegan.length} adegan cerita ${s.judul}`}})]}),
 tabel(ws,panjang?['Detik','Teks di layar','Yang terjadi','Efek suara']:['Detik','Transkrip di layar','Yang terjadi'],s.adegan.map(a=>[a.t,sel(a.teks,ws[1],{bold:true}),a.aksi,...(panjang?[a.bunyi]:[])])),
 ...(s.musik?[h('Musik',H3),p(s.musik)]:[]),
 h('Ajak anak berpikir',H3),p(s.tanya),
 h('Caption',H3),...baris(s.caption),...(s.wa?[h('Pesan WhatsApp',H3),p(s.wa)]:[])]};
(async()=>{
 const J='80 Cerita BitKids Tanpa Suara',a=[];
 a.push(new P({heading:HeadingLevel.TITLE,children:[new R(J)]}),p('Tanpa narasi. Ceritanya dipahami dari gambar dan transkrip singkat di layar. Tiap cerita mengajarkan satu hal dan berakhir dengan satu pertanyaan untuk anak.',{size:23,after:200}));
 a.push(h('Cara memakai',H1));
 ['Pilih cerita dari daftar di bawah. Klik judulnya untuk membuka halamannya.','Baca sketsa dan transkripnya. Ubah kalimat yang kurang pas sebelum gambar dibuat.','Setelah ceritanya disetujui, buka file prompt sesuai temanya. Setiap prompt sudah lengkap, tinggal disalin.','Di Gemini, buat obrolan baru, unggah bahan/ref.png, lalu kirim prompt gambar satu per satu di obrolan yang sama.','Untuk klip, buat satu obrolan baru per adegan, unggah gambar adegannya, lalu kirim prompt klip. Potong hasilnya sesuai kolom detik.','Pasang transkrip di CapCut atau Canva, lalu tutup dengan Bumper Penutup 9x16.'].forEach(x=>a.push(p(x,{num:'langkah',after:60})));
 a.push(h('Yang perlu diperhatikan',H1));
 ['Sketsa hanya menunjukkan siapa dan benda apa yang ada di adegan. Posisi serta detailnya mengikuti prompt gambar.','Jangan minta AI menulis teks di gambar. Semua transkrip dipasang saat penyuntingan, di luar 250 piksel teratas dan 300 piksel terbawah.','Pakai Lilita One putih dengan tepi navy. Di latar kuning, krem, atau biru muda: navy dengan tepi putih.','Video boleh benar-benar hening. Kalau memakai musik, pilih yang bebas untuk iklan.','Nyalakan label AI saat mengunggah, dan cantumkan "Gambar dibuat dengan bantuan AI".','Percobaan dengan air hangat, magnet, balon, baterai, dan benda kecil dilakukan bersama orang dewasa.'].forEach(x=>a.push(p(x,{num:'butir',after:60})));
 a.push(h('Saran lima cerita pertama',H1),p('Bendanya sedikit, alurnya cepat dipahami tanpa suara, dan akhirnya lucu, jadi cocok untuk uji coba.'));
 const cari=id=>T.flatMap(t=>t.cerita).find(s=>s.id===id);const tautan=s=>new InternalHyperlink({anchor:s.id,children:[new R({text:s.judul,size:20,color:'1F4FD8',underline:{}})]});
 ['T03','T21','T28','T53','T64'].forEach(id=>a.push(new P({numbering:{reference:'butir',level:0},spacing:{after:50},children:[new R({text:id+'  ',bold:true,size:20}),tautan(cari(id))]})));
 a.push(h('Daftar 80 cerita',H1,{baru:true}));
 T.forEach((t,i)=>{a.push(h(`${t.no}. ${t.nama}`,H3));a.push(tabel([850,3500,5856],['No.','Judul','Yang dipelajari'],t.cerita.map(s=>[s.id,sel(new P({spacing:{after:0},children:[tautan(s)]}),3500),s.belajar])))});
 T.forEach(t=>{const x=t.cerita.flatMap(halaman);x[0]=undefined;const s=t.cerita[0];
  a.push(h(`Tema ${t.no}: ${t.nama}`,H1,{baru:true}),p(t.ket+'.',{after:160}),h(`${s.id}. ${s.judul}`,H2,{id:s.id}),...x.slice(1))});
 await simpan('80 Cerita BitKids Tanpa Suara.docx',doc(J,a));
 for(const t of T){const j=`Prompt ${t.no} - ${t.nama}`,c=[new P({heading:HeadingLevel.TITLE,children:[new R(j)]}),p('Prompt gambar: satu obrolan Gemini per cerita, unggah bahan/ref.png dulu, kirim satu per satu. Prompt klip: satu obrolan baru per adegan, unggah gambar adegannya. Salin seluruh isi kotak.')];
  t.cerita.forEach((s,i)=>{c.push(h(`${s.id}. ${s.judul}`,H1));
   for(const[nm,f]of[['Prompt gambar',a=>promptG(a,s)],['Prompt klip',promptK]]){c.push(h(nm,H2));s.adegan.forEach((a,k)=>{c.push(new P({spacing:{before:100,after:50},keepNext:true,children:[new R({text:`Adegan ${k+1}  `,bold:true,size:20,color:N}),new R({text:`(detik ${a.t}) ${a.teks}`,size:19,color:'6B7486'})]}));
    c.push(new Table({width:{size:L,type:WidthType.DXA},columnWidths:[L],rows:[new TableRow({cantSplit:true,children:[sel(f(a),L,{fill:'F4F6FB',size:18})]})]}))})}});
  await simpan(j+'.docx',doc(j,c))}
})();
