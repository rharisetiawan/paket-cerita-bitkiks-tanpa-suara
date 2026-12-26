import * as M from './mesin.js';const{kubi,oyen,taruh,raih,teks,seg,lerp,cl,puncak,gajah,pagarLubang,kertasGbr,pancur,HJ}=M;
const LB=[[-275,232,84],[0,176,76],[275,262,88]];
const T2=[7,9.35,11.7,14];
export default{kode:'T74',judul:'Gajah dari Lubang Kecil',dur:30,latar:{jenis:'taman'},
bunyi:[['burung',.3,.13],['pop',.35,.16],['ting',1.1,.2,1318],['ting',1.45,.2,1568],['ting',1.8,.2,1760],['hop',2.9,.18],['hop',3.1,.18],['hop',3.3,.18],['seru',4.6,.2],['meong',5.4,.12],['wus',7,.13],['pop',7.5,.25],['hop',7.6,.2],['wus',9.35,.13],['pop',9.85,.25],['meong',9.95,.14],['wus',11.7,.13],['pop',12.2,.25],['hop',12.3,.2],['pop',14.3,.16],['sret',15.1,.35],['sret',16,.35],['sret',16.9,.35],['pop',17.2,.14],['wus',18.6,.18],['ting',18.8,.3,1568],['seru',19,.3],['wus',22.1,.14],['derit',22.2,.3],['derit',22.7,.25],['pop',23.2,.2],['gajah',23.3,.5],['wus',25,.12],['gajah',25.4,.35],['siram',25.7,.5,3.6],['pop',25.9,.2],['byur',25.9,.3],['meong',27.8,.14]],
adegan(t){let tx='',cam=M.sudut(8,3080-10*(t%7),370);
 if(t<7){taruh(pagarLubang('a',-640,640,640,LB),0,0,-90,2);const it=i=>seg(t,2.8+i*.2,3.4+i*.2),kb=seg(t,4.5,4.9);
  // sosok abu-abu bergerak di balik lubang
  for(const[i,[x,y,r]]of LB.entries())taruh(M.bola(r*.62,r*.62,14,M.clay(0x8ea6c6,{r:.7}),0,0,0),x,y,-118,1);
  const P=[{x:-275,d:-85},{x:0,d:-90},{x:275,d:85}],pose=(i,b)=>{const u=it(i);return{x:P[i].x+P[i].d*(1-u)*b,hadap:lerp(lerp(P[i].d<0?.5:-.5,P[i].d<0?2.75:-2.75,u),P[i].d<0?.25:-.25,kb),lompat:puncak(t,2.8+i*.2,3.4+i*.2)*16}};
  const u=t<2.6,a=pose(0,1),b=pose(1,1),c=pose(2,1);kubi({s:1.95,z:lerp(40,10,it(0)),lx:u?7:0,ly:u?1:0,mulut:kb>.5?'o':'senyum',...a,...(kb>.5?{kiri:[-66,120,30],kanan:[66,120,30]}:u?{kanan:[72,108,-10]}:{})},t);kubi({s:1.45,z:lerp(60,10,it(1)),warna:HJ,fase:1,lx:u?7:0,ly:u?1:0,mulut:kb>.5?'o':'senyum',...b,...(kb>.5?{kiri:[-66,120,30],kanan:[66,120,30]}:{})},t);
  oyen({s:1.95,z:lerp(40,10,it(2)),lx:u?-7:0,ly:u?1:0,mulut:kb>.5?'o':'biasa',...c,naik:c.lompat,...(kb>.5?{kiri:[-54,120,34],kanan:[54,120,34]}:{})},t);for(let i=0;i<3;i++)M.kilau(t,1.1+i*.35,LB[i][0],LB[i][1],-50,.9);
  tx=teks(t,.35,4.3,['Ada tiga lubang','di pagar…'])+teks(t,4.6,6.9,['Apa itu?!'],{f:156})}
 else if(t<14){const i=t<T2[1]?0:t<T2[2]?1:2,u=t-T2[i],bu=u>.5;cam=M.sudut(3,2600-22*u,430);taruh(pagarLubang('b',-700,700,1500,[[0,560,262]],{w:200}),0,-60,130,2);
  const ada=[{belalai:1,telinga:0,kaki:0,badan:0},{belalai:0,telinga:1,kaki:0,badan:0},{belalai:0,telinga:0,kaki:1,badan:0}][i],g=M.G(gajah(t*1.2,{ada}));
  if(i===0)taruh(g,-50,-40+Math.sin(t*3)*8,-640,5.9);else if(i===1)taruh(g,-470+Math.sin(t*3)*5,-520,-300,5.6);else taruh(g,252,352+Math.abs(Math.sin(t*3.2))*14,-330,6);if(i===2){taruh(M.bola(700,240,40,M.clay(0x63bb4c,{r:.8}),0,0,0),0,120,-430,1)}
  const j=bu?Math.abs(Math.sin((u-.5)*6))*12:0,sd={z:270,s:2.05,ly:bu?0:7};
  if(i===0)kubi({...sd,x:-235,y:-20,hadap:bu?.18:.9,lx:bu?2:8,mulut:bu?'besar':'o',lompat:j,kanan:bu?[74,140,20]:[60,96,40]},t);else if(i===1)oyen({...sd,x:235,y:-20,s:2,hadap:bu?-.15:-.8,lx:bu?0:-8,mulut:'buka',naik:j,kiri:bu?[-66,146,20]:[-50,96,40]},t);else kubi({...sd,x:-225,y:-20,s:1.8,warna:HJ,fase:1,hadap:bu?.18:.9,lx:bu?2:8,mulut:bu?'besar':'o',lompat:j,kanan:bu?[74,140,20]:[60,96,40]},t);
  tx=teks(t,7.5,9.3,['Ular!'],{f:180})+teks(t,9.85,11.65,['Kipas!'],{f:180})+teks(t,12.2,13.95,['Tiang!'],{f:180})}
 else if(t<22){cam=M.sudut(7,2900-10*(t-14),390);const f=seg(t,18.6,19.1),A=[15.1,16,16.9].map(a=>M.back(cl((t-a)/.3))),pg=(ada,z,s)=>{const q=M.G(gajah(0,{ada,kipas:0}));q.scale.set(.86*s,.86*s,.10);q.position.set(0,-112,z);return q},K=G=>G;
  const N={belalai:0,telinga:0,kaki:0,badan:0},isi=M.G();if(A[1]>.02)isi.add(pg({...N,telinga:1},6,1));if(A[2]>.02)isi.add(pg({...N,kaki:1,badan:f>.02?1:0},7,1));if(f>.02)isi.add(pg({...N,badan:1},8,1));if(A[0]>.02)isi.add(pg({...N,belalai:1},14,1));
  const y=458+Math.sin(t*3)*3,q=kertasGbr(isi,268,262);q.rotation.z=.012*Math.sin(t*2.4);taruh(q,0,y,30,2);[[15.1,0,y+30],[16,110,y+130],[16.9,60,y-170]].forEach(([a,x,h])=>M.kilau(t,a+.05,x,h,90,1.2));M.kilau(t,18.7,0,y,100,3,12);
  const w=t>19,kk=t<18.6,j=w?Math.abs(Math.sin((t-19)*6))*8:0,k={x:-355,s:1.85,z:40,hadap:.45,lx:6,ly:w?6:5,mulut:w?'o':'senyum',lompat:j},o={x:355,s:1.85,z:40,hadap:-.45,lx:-7,ly:w?6:4,mulut:w?'buka':'biasa',naik:j},h={x:0,s:1.35,z:190,warna:HJ,fase:1,hadap:0,lx:0,ly:w?0:9,mulut:w?'besar':'senyum',lompat:j};
  k.kanan=raih(k,[-262,y-110,70]);o.kiri=raih(o,[262,y-110,70]);if(w){k.kiri=[-66,126,30];o.kanan=[58,126,30];h.kiri=[-68,126,30];h.kanan=[68,126,30]}kubi(k,t);oyen(o,t);kubi(h,t);
  tx=teks(t,14.3,18.5,['Gabungkan','ketiganya…'])+teks(t,18.9,21.95,['Lho… ini kan…'],{f:142})}
 else{const b=seg(t,22.2,23.1),sm=seg(t,25.1,25.6),ba=seg(t,26,26.6),tw=t>27&&t<29.4;cam=M.sudut(8,2960-9*(t-22),405);
  for(const s of[-1,1]){const p=taruh(pagarLubang('c'+s,s<0?-640:0,s<0?0:640,640,s<0?[LB[0]]:[LB[2]]),s*lerp(0,430,b),0,-60,2)}
  taruh(gajah(t,{semprot:sm,senang:t>26.2&&t<29}),0,lerp(0,1,b)+Math.abs(Math.sin(t*4))*6*b,-190,2.5);if(sm>.9)pancur(t,25.6,29.6,0,640,170,95,470);
  const kj=puncak(t,23.2,23.7)*22,j=i=>t>26.6?Math.abs(Math.sin((t-26.6)*6.5+i))*9:0,k={x:-352,s:1.9,z:70,hadap:t<25.6?.75:.3,lx:7,ly:7,mulut:t<25.8?'o':'besar',mata:tw?'tawa':'biasa',lompat:kj+j(0),basah:ba},h={x:-150,s:1.3,z:210,warna:HJ,fase:1,hadap:t<25.6?.5:.12,lx:5,ly:8,mulut:t<25.8?'o':'besar',mata:tw?'tawa':'biasa',lompat:kj+j(1),basah:ba},o={x:330,s:1.9,z:90,hadap:t<25.6?-.7:-.3,lx:-7,ly:7,mulut:t<25.8?'o':'buka',mata:tw?'tawa':'biasa',naik:kj+j(2),basah:ba};
  if(t>23.2){k.kiri=[-68,124,30];k.kanan=[68,124,30];h.kiri=[-68,124,30];h.kanan=[68,124,30];o.kiri=[-56,124,30];o.kanan=[56,124,30]}kubi(k,t);kubi(h,t);oyen(o,t);M.kilau(t,23.2,0,430,60,3.4,12);
  tx=teks(t,23.2,25.7,['Gajah!'],{f:184,c:M.KUNING})+teks(t,25.9,30.5,['Kita semua','benar sebagian!'],{f:128,c:M.KUNING,y:345})}
 return{cam,tx}}};
