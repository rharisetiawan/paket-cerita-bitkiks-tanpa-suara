import * as M from './mesin.js';const{kubi,oyen,taruh,raih,meja,teks,seg,lerp,cl,puncak,cicak,buaya,naga,pikir,HJ}=M;
const CK=[300,640,-560];const ck=(t,s=1.7,g=1)=>{const q=M.G(cicak(t,g));q.rotation.z=.5;taruh(q,CK[0],CK[1],CK[2],s)};
export default{kode:'T53',judul:'Dari Cicak Jadi Naga',dur:30,latar:{dinding:0xe9a9b4,karpet:0x8fd0c8,bingkai:false},
bunyi:[['pop',.35,.16],['cicak',.9,.4],['langkah',3.1,4.1,11,.3,1,-.9,-.4],['pop',4.4,.25],['cicak',4.6,.25],['pop',7.35,.16],['wus',7.8,.18],['pop',7.75,.25],['krak',8.2,.4],['krak',8.8,.4],['pop',10.65,.16],['wus',10.9,.25],['pop',10.95,.3],['gaung',11.2,.5],['gaung',12.4,.55],['seru',11.5,.3],['langkah',13.1,13.9,16,.35,1.1,0,.6],['pop',14.3,.16],['klontang',14.15,.45],['klontang',14.45,.35],['klontang',14.7,.3],['getar',14.9,2.4,.22],['pop',17.7,.16],['tap',18.4,.25],['tap',18.9,.25],['pop',20.35,.22],['lonceng',20.4,.2,1318],['pop',22.3,.16],['wus',23.35,.2],['pop',23.5,.35],['wus',24.1,.2],['pop',24.25,.35],['cicak',25,.45],['pop',25.35,.18],['lonceng',25.4,.26,1318],['lonceng',25.55,.26,1760],['meong',26.8,.13],['klontang',27.2,.18],['langkah',26.2,29.4,7,.2,1.1,-.3,.3]],
adegan(t){let tx='',cam={zm:1.02+.02*(t%7)/7,y:300};
 if(t<7){ck(t);const a=seg(t,.8,1.1)*(1-seg(t,3.6,3.9)),cr=seg(t,4,4.3),k={x:-20,s:2.1,z:20,hadap:lerp(.55,-.5,seg(t,3.4,3.8)),lx:t<3.5?8:-7,ly:t<3.5?8:0,mulut:t<.9?'o':t<3.5?'senyum':'senyum',lompat:puncak(t,.9,1.2)*14};
  k.kanan=[lerp(lerp(76,96,a),22,cr),lerp(lerp(62,150,a),78,cr),lerp(lerp(16,10,a),74,cr)];k.kiri=[lerp(-76,-22,cr),lerp(62,78,cr),lerp(16,74,cr)];kubi(k,t);
  if(cr>.5){const q=M.G(cicak(t));q.rotation.z=1.2;taruh(q,-10,700,20,.01)}
  kubi({x:lerp(-760,-335,seg(t,3,4.1)),s:2,z:0,hadap:.5,warna:HJ,jalan:t<4.1?1:0,lx:7,ly:t>4.4?5:0,mulut:t>5?'o':'senyum',fase:1},t);
  const c=M.G(cicak(t));c.rotation.z=.9;pikir(t,4.35,6.95,-160,745,[-60,460],c,.78);tx=teks(t,.35,6.85,['Kubi melihat cicak','di dinding'])}
 else if(t<14){const n=t>10.6,g=n?t-10.6:t-7,lb=seg(g,.6,1.5),bg=Math.sin(t*7)*4*lb,gy=n&&(t>11.2&&t<11.9||t>12.4&&t<13)?Math.sin(t*70)*5:0;cam.gx=gy;
  const lari=cl((t-13.2)/.8)**1.5;const h={x:n?-335+lari*900:-290,s:2.1,z:n?-60:10,hadap:n?.5:.45,warna:HJ,lx:7,ly:n?6:0,mulut:n?'o':'besar',alis:n?'cemas':undefined,jalan:lari>0?1.4:0,fase:1};if(!n){h.kiri=[-lerp(60,104,lb),lerp(70,112,lb)+bg,24];h.kanan=[lerp(60,104,lb),lerp(70,112,lb)-bg,24]}kubi(h,t);
  const o={x:n?lari*800:215,s:2.1,z:n?30:0,hadap:n?.35+lari:-.45,lx:n?5:-7,ly:n?0:5,mulut:n?'buka':t>8.4?'o':'biasa',jalan:lari>0?1.4:0};if(n){o.kiri=[-lerp(56,92,lb),lerp(58,132,lb)+bg,30];o.kanan=[lerp(56,92,lb),lerp(58,132,lb)-bg,30]}oyen(o,t);
  if(n)kubi({x:335+lari*900,s:2.05,z:-20,hadap:-.5+lari*1.2,lx:-7,ly:7,mulut:'o',alis:'cemas',sq:.03*Math.sin(t*45)*(g>1?1:0),kiri:g>1?[-46,66,66]:undefined,kanan:g>1?[46,66,66]:undefined,jalan:lari>0?1.4:0},t);
  if(!n){const b=M.G(buaya(t));b.scale.setScalar(.84);b.position.x=-8;pikir(t,7.7,10.6,-20,750,[-215,480],b,1)}else{const b=M.G(naga(t));b.scale.setScalar(.98);b.position.set(-8,-6,0);pikir(t,10.9,13.35,0,765,[15,545],b,1.18)}
  tx=teks(t,7.35,10.45,['Kata Kubi Hijau:','buaya!'],{y:360})+teks(t,10.65,13.95,['Kata Oyen: naga!'],{y:330})}
 else if(t<22){cam={zm:1.08+.03*(t-14)/8,y:260};const gt=t<17.5?1:.25,e=i=>Math.sin(t*46+i*2)*3.2*gt,li=t>18.2&&t<20.2?(t<18.8?-1:t<19.4?1:-1):0,ak=seg(t,20.3,20.7),d=t<14.35?lerp(-60,0,seg(t,14,14.35)):0;
  const S=1.78,pg={topi:1,alis:'cemas'};oyen({x:-235+e(0),y:d*0,s:1.62,z:0,topi:1,hadap:.1+(t>20.5?.35:0),lx:t>20.5?8:li*8,mulut:t<17.5?'gemetar':'o',kiri:[-26,66,50],kanan:[26,66,50]},t);
  kubi({...pg,x:235+e(1),s:S,z:0,warna:HJ,hadap:-.1-(t>20.5?.35:0),lx:t>20.5?-8:-li*8,mulut:t<17.5?'miring':'o',kiri:[-30,66,68],kanan:[30,66,68],fase:1},t);
  kubi({...pg,x:0+e(2),s:S,z:60,lx:t<20.3?li*7:0,ly:t>19.4&&t<20.3?5:0,mulut:t<17.5?'miring':t<20.3?'datar':'senyum',alis:t<20.3?'cemas':undefined,kiri:[-30,66,68],kanan:[lerp(30,58,ak),lerp(66,158,ak),lerp(68,62,ak)]},t);
  const m=meja(930,470,330,0xc98a4e);taruh(m,0,0,-10);if(t>20.35&&t<22){const q=M.seru();q.scale.setScalar(M.back(cl((t-20.35)/.25)));taruh(q,0,545,40)}
  tx=teks(t,14.3,17.5,['Semua','bersembunyi!'])+teks(t,17.7,21.95,['Siapa yang','melihat sendiri?'])}
 else{const z=seg(t,24.4,25.3);cam={zm:lerp(1.02,1.12,z)+.02*(t-22)/8,y:400,x:10*z};ck(t,lerp(1.7,2.3,z),t>25?1.6:1);const tw=t>26.2,jp=i=>tw?Math.abs(Math.sin((t-26.2)*7+i))*10:0;
  kubi({x:98,s:1.95,z:60,topi:1,hadap:.4,lx:7,ly:8,mulut:t<23.5?'senyum':'besar',mata:tw?'tawa':'biasa',kanan:tw?[70,120,30]:[94,150,10],lompat:jp(0)},t);
  oyen({x:-128,s:1.85,z:0,topi:1,hadap:.45,lx:7,ly:8,mulut:tw?'buka':t<24.4?'o':'biasa',mata:tw?'tawa':'biasa',naik:jp(1),kiri:tw?[-62,130,24]:undefined||[-54,58,32],kanan:tw?[62,130,24]:[54,58,32]},t);
  kubi({x:-322,s:1.8,z:-60,topi:1,warna:HJ,hadap:.45,lx:7,ly:7,mulut:tw?'besar':'o',mata:tw?'tawa':'biasa',lompat:jp(2),fase:1},t);
  const f=t<23.4?0:t<24.15?1:2,ob=[()=>{const b=M.G(naga(t));b.scale.setScalar(.92);return b},()=>{const b=M.G(buaya(t));b.scale.setScalar(.8);b.position.x=-8;return b}][f];if(ob)pikir(t,22.15,25,-250,790,[-215,520],ob(),1);M.kilau(t,23.42,-250,790,60,1);M.kilau(t,24.17,-250,790,60,1);
  if(t>24.95&&t<30){const h=M.hati();h.scale.setScalar(M.back(cl((t-26.3)/.3))*.8+.001);if(t>26.3)taruh(h,CK[0]-35,CK[1]+190+Math.sin(t*4)*8,CK[2]+30)}
  tx=teks(t,22.3,25.1,['Cek ke','sumbernya…'],{y:360})+teks(t,25.35,30.5,['Halo, cicak!'],{f:146,c:M.KUNING,y:330})}
 return{cam,tx}}};
