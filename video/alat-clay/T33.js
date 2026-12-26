import * as M from './mesin.js';const{kubi,oyen,taruh,raih,teks,seg,lerp,cl,puncak,campur,tangan,ulat,kepompong,kupu,daunBesar,LUBDAUN,tabung,V,clay}=M;
const GX=-215,GY=668,GZ=30,DX=-215,DY=400;
const pohon=n=>{const b=clay(0x8a5a34,{r:.75,b:1.4}),h=clay(0x3f8f3a,{r:.6});taruh(tabung([V(-420,-10,-20),V(-405,220,-20),V(-425,440,-10),V(-370,600,10),V(-290,665,20),V(-190,676,GZ),V(-70,655,GZ+5)],17,b,50),0,0,0,1);taruh(tabung([V(-410,330,-10),V(-400,370,10),V(-398,DY-4,30)],9,h,16),0,0,0,1);taruh(daunBesar(n),DX,DY,34,1.95);
 for(const[x,y,r]of[[-86,680,.5],[-330,700,2.4]]){const q=M.daunKecil();q.rotation.z=r;taruh(q,x,y,20,2.2)}};
const gigit=[1.5,2.7,3.9,5.1];
export default{kode:'T33',judul:'Ulat Mencari Kamar',dur:30,latar:{jenis:'taman',fajar:1},
bunyi:[['burung',.2,.12],['pop',.35,.16],...gigit.flatMap(a=>[['kunyah',a-.35,.4],['pluk',a,.2]]),['pop',3.9,.16],['pop',5.25,.2],['ting',5.3,.22,1568],['hop',5.35,.16],['pop',7.35,.16],['tumbuh',8.6,.25,1.5],['pop',10.6,.16],['hop',11.2,.14],['pop',14.3,.16],['meong',14.5,.13],['tap',14.9,.25],['pop',17.7,.16],['wus',17.8,.1],['jangkrik',18.2,.1],['wus',19.2,.1],['jangkrik',19.6,.1],['wus',20.6,.1],['jangkrik',21,.08],['pop',22.3,.18],['getar',22.4,.7,.12],['krak',23.3,.35],['krak',23.5,.3],['tumbuh',23.6,.25,1],['lonceng',24.6,.24,1318],['lonceng',24.75,.24,1568],['lonceng',24.9,.24,2093],['kepak',24.6,.13],['kepak',25.5,.12],['pop',24.7,.18],['pluk',26.7,.2],['pop',26.95,.18],['lonceng',27.1,.2,1760],['meong',28.3,.13]],
adegan(t){let tx='',langit=0x62acd6,cahaya={};const cam=M.sudut(6,2960-9*(t%7),395);
 const k={x:235,s:2.05,z:30,hadap:-.35,lx:-7,ly:7,mulut:'senyum'};
 if(t<7){const n=gigit.filter(a=>t>=a).length;pohon(n);const i=cl(n,0,3),G=LUBDAUN[Math.min(n,3)],P=n?LUBDAUN[n-1]:[60,2,0],u=n<4?seg(t,(n?gigit[n-1]:0)+.15,gigit[n]-.4):1,Q=n<4?G:[34,1.4,0],px=DX+lerp(P[0],Q[0],u)*1.95,py=DY+lerp(P[1],Q[1],u)*1.95+4,m=n<4&&t>gigit[n]-.45;
  const q=ulat(t,{jalan:.6,kunyah:m?1:0});q.rotation.z=.12*Math.sin(t*2);const nk=seg(t,5.15,5.85),e=1-nk,bz=(a,b,c)=>e*e*a+2*e*nk*b+nk*nk*c;q.rotation.z+=Math.sin(Math.PI*nk)*.9;taruh(q,n<4?px+10:bz(DX-46*1.95+10,-330,-120),n<4?py+8:bz(DY-6*1.95+12,640,713),n<4?92:lerp(92,GZ,nk),1.5);if(m||n&&t<gigit[n-1]+.3)for(let j=0;j<5;j++){const f=(t*2+j/5)%1;taruh(M.bola(5,4,4,clay(0x4fae45),0,0,0),px+(M.rnd(j)-.5)*90,py-20-f*130,110,1)}
  k.kiri=[-86,122+(n?puncak(t,gigit[n-1],gigit[n-1]+.35)*16:0),40];k.mulut=n===4?'o':'senyum';if(t>5.6)k.mulut='besar';
  tx=teks(t,.35,3.6,['Ulat kecil','makan terus…'])+teks(t,3.9,5.05,['Nyam… nyam…'],{f:140})+teks(t,5.25,6.95,['Empat lubang!'],{f:150,c:M.KUNING})}
 else{const w=t<14?seg(t,8.6,10.2):1;pohon(4);
  if(t<14){if(w<1){const q=ulat(t,{gantung:1,n:6});q.rotation.z=-1.57+Math.sin(t*3)*.08;const g=M.G(q);g.scale.setScalar(Math.max(.01,1-w*.75));taruh(g,GX,GY-190+w*70,GZ+10,1.5)}
   if(w>0){const q=kepompong(0);q.scale.set(lerp(.35,1,w),lerp(.6,1,w),lerp(.35,1,w));q.rotation.z=Math.sin(t*2.6)*.06;taruh(q,GX,GY-14,GZ+22,2.05)}M.kilau(t,10.15,GX,GY-90,90,1.5);
   if(t>10.5){k.mulut='cemberut';k.alis='cemas';k.kiri=[-66,98,42];k.kanan=[66,98,42];k.x=lerp(235,170,seg(t,10.9,11.7));k.jalan=t>10.9&&t<11.7?.7:0;k.miring=0;k.rot=-6*seg(t,11.7,12.2)}else{k.mulut=t<8.4?'senyum':'o'}
   tx=teks(t,7.35,10.3,['Lalu ia','membungkus diri'])+teks(t,10.6,13.95,['Sakit, ya?'],{f:156})}
  else{const mt=t>17.75&&t<21.9?.5-.5*Math.cos(Math.PI*2*(t-17.75)/1.383):0,ma=mt;langit=campur(0x62acd6,0x24345f,ma);cahaya={kunci:lerp(1,.34,ma),kubah:lerp(1,.62,ma),warna:[lerp(1,.62,ma),lerp(.955,.72,ma),lerp(.88,1,ma)]};
   if(ma>.35){const q=M.bulan();taruh(q,310,690,-420,2*seg(ma,.35,.8)+.001);[[-60,930],[120,1010],[-330,1000],[430,1040]].forEach(([x,y],i)=>taruh(M.G(M.bola(4,4,2,clay(0xfff3c0,{r:.4}),0,0,0)),x,y,-440,1.6*seg(ma,.4,.9)*(1+.2*Math.sin(t*6+i))+.001))}
   const kk=t<17.75?0:seg(t,17.75,21.9),o={x:350,s:1.85,z:-10,hadap:-.35,lx:-7,ly:7,mulut:'biasa'};k.x=95;k.s=1.85;k.z=40;k.hadap=-.4;
   if(t<22){const q=kepompong(kk);q.rotation.z=Math.sin(t*2)*.035;taruh(q,GX,GY-14,GZ+22,2.05);
    if(t<17.7){const a=seg(t,14.1,14.6),b=seg(t,14.85,15.3);k.kiri=raih(k,[lerp(20,-110,a)+b*90,lerp(300,480,a)-b*190,80]);o.mulut=t<16.6?'buka':'biasa';o.kiri=[-58,lerp(60,136,seg(t,14.4,14.8))+Math.sin(t*12)*6,44];k.mulut=t<15?'cemberut':t<16.4?'o':'senyum';if(t<15)k.alis='cemas';if(t>15.6){k.kiri=undefined;delete k.kiri;delete o.kiri;o.kanan=[24,100,52];k.lx=t<16.6?7:-7}}
    else{const tdr=ma>.55;k.mata=o.mata=tdr?'tutup':'biasa';k.kiri=[-30,70,60];k.kanan=[30,70,60];k.rot=tdr?4:0;k.mulut=tdr?'datar':'senyum';if(tdr)M.zet(t,14,22,130,390,60)}
    tx=teks(t,14.3,17.5,['Jangan dibantu,','ia sedang berubah'],{f:110})+teks(t,17.7,21.95,['Sabar…'],{f:170})}
   else{const gt=t<23.4?Math.sin(t*38)*.09*seg(t,22.3,22.7):0,bk=seg(t,23.3,23.6);const q=kepompong(1,bk>.5?1:0);q.rotation.z=gt+Math.sin(t*2)*.03;taruh(q,GX,GY-14,GZ+22,2.05);M.kilau(t,23.35,GX,GY-90,110,2,12);
    const kp=tangan({...k,rot:0},[0,158,4]),J=seg(t,24.6,26.7),hg=t>=26.7,m=seg(t,23.4,24.4);
    if(t>23.35){const p=[lerp(GX,kp[0],J)+Math.sin(J*Math.PI*2)*130,lerp(GY-150,kp[1]+52,J)+Math.sin(J*Math.PI)*95+(hg?0:Math.sin(t*9)*10*J*(1-J)*4),lerp(GZ+70,kp[2]+8,J)],b=kupu(t,{buka:m,kepak:t<24.5?0:hg?.6:1,laju:hg?3:17});b.rotation.z=hg?.06*Math.sin(t*2):Math.sin(t*4)*.18*J;taruh(b,p[0],p[1]+(hg?2:0),p[2],lerp(.5,hg?1.75:1.9,m))}
    k.ly=hg?10:lerp(8,9,J);k.lx=hg?0:lerp(-8,2,J);o.lx=hg?-8:lerp(-8,-6,J);o.ly=8;k.hadap=lerp(-.4,-.08,seg(t,25.8,26.6));if(t<23.3){k.mulut='o';o.mulut='o'}else{k.mulut='besar';o.mulut='buka';o.mata=t>27.4&&t<29?'tawa':'biasa';if(t>24.6){o.kiri=[-60,126,26];o.kanan=[60,126,26]}if(t>24.6&&t<26.3){k.kiri=[-72,124,24];k.kanan=[72,124,24]}}
    tx=teks(t,22.3,24.4,['Eh… gerak!'],{f:156})+teks(t,24.7,26.75,['Kupu-kupu!'],{f:160,c:M.KUNING})+teks(t,26.95,30.5,['Halo lagi,','ulat kecil!'],{c:M.KUNING})}
   oyen(o,t)}}
 kubi(k,t);return{cam,tx,langit,cahaya}}};
