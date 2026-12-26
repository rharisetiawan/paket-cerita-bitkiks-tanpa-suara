import * as M from './mesin.js';const{kubi,oyen,taruh,raih,teks,seg,lerp,cl,puncak,semangka,semangkaBelah,irisan,helm,tali,sepeda,pakaiHelm,pakaiHelmOyen}=M;
const naik=(t,bx,put,o={})=>{const s=2;const b=taruh(sepeda(put),bx,o.lom||0,0,s);b.rotation.y=-.12;const k={x:bx-46,y:76+(o.lom||0),z:4,s:1.8,hadap:.5,lx:6,ly:0,mulut:'besar',...o};k.kanan=raih(k,[bx+92,212,60]);k.kiri=o.kiri||[-52,56,62];if(o.helm){const h=pakaiHelm();h.add(tali());k.pakai=h}return kubi(k,t)};
const TJ=14.75,Y0=640,R=56,jt=u=>Y0-.5*5200*u*u,TI=TJ+Math.sqrt(2*(Y0-R)/5200);
export default{kode:'T49',judul:'Helm Semangka',dur:30,latar:{jenis:'taman'},
bunyi:[['burung',.2,.13],['pop',.35,.16],['kring',.8,.3],['wus',2.6,.16],['rem',2.75,.25],['pop',3.6,.16],['seru',3.7,.25],['meong',5,.13],['pop',7.35,.16],['pluk',8.2,.25],['tap',9.2,.35],['ting',9.3,.24,1760],['pop',10.8,.16],['ting',11.2,.18,1318],['ting',11.5,.18,1318],['pop',14.25,.14],['wus',14.75,.2],['tap',TI,.6],['belah',TI,.6],['hop',TI+.4,.2],['pop',15.7,.2],['seru',15.9,.25],['pop',18.6,.2],['lonceng',18.65,.28,1318],['lonceng',18.8,.28,1760],['pop',22.3,.16],['kring',22.5,.3],['wus',23.2,.12],['pop',25.5,.2],['lonceng',25.55,.26,1318],['lonceng',25.7,.26,1568],['lonceng',25.85,.26,2093],['remas',26.9,.25],['kring',27.6,.28],['meong',28.5,.12]],
adegan(t){let tx='',cam=M.sudut(9,2900-10*(t%7),345);
 if(t<7){const u=1-(1-cl(t/2.7))**1.7,bx=lerp(-430,-105,u);naik(t,bx,-(bx)/64,{hadap:.5,lx:t>2.8?7:6,ly:t>2.8?2:0,mulut:t>2.8?(t>3.6?'miring':'o'):'besar',rot:puncak(t,2.6,3)*7,kiri:t>4.4?[-66,120+Math.sin(t*8)*8,40]:undefined});
  const st=seg(t,2.2,2.6),o={x:lerp(740,300,seg(t,1.2,2.2)),s:2.1,z:30,hadap:-.42,jalan:t>1.2&&t<2.2?1:0,lx:-8,ly:2,mulut:t>2.4?'buka':'biasa',alis:undefined};if(st>0)o.kiri=[lerp(-54,-46,st),lerp(58,122,st),lerp(32,78,st)];oyen(o,t);
  if(t>3.7)M.pikir(t,3.8,6.95,-190,700,[-150,540],M.G(M.kertasGbr(M.G(),1,1),(()=>{const h=helm();h.position.y=-22;h.rotation.x=.25;return h})(),M.tabung([M.V(-62,-44,60),M.V(0,0,62),M.V(62,44,60)],7,M.clay(0xe0394f,{r:.5}),12)),.72);
  tx=teks(t,.35,3.4,['Dekat saja, kok…'],{f:134})+teks(t,3.6,6.9,['Tidak usah helm?'],{f:130,y:345})}
 else if(t<22){cam=M.sudut(7,2980-6*(t-7),400);const L=t>=TJ,u=t-TJ,X=[-135,135],h1=t>9.2,K={x:-362,s:2,z:-10,hadap:.3,lx:6,ly:10,mulut:'senyum'},O={x:356,s:2,z:-10,hadap:-.3,lx:-6,ly:9,mulut:'biasa'};
  const nk=t<8.2?0:seg(t,10.2,10.8),yA=lerp(R+4,Y0,nk);let y1=yA,y2=yA;if(L){const g=Math.sqrt(2*(Y0-R)/5200);if(u<g)y1=y2=jt(u);else{y2=0;const v=u-g;y1=R+6+(v<.75?120*Math.abs(Math.sin(v/.75*Math.PI)):v<1.15?28*Math.sin((v-.75)/.4*Math.PI):0)}}
  // semangka berhelm (kiri)
  const pc=t>TI,q=M.G(semangka());q.rotation.x=.3;const sg=M.G(q);if(h1){const h=helm();h.scale.set(.37,.4,.37);h.position.y=5+90*(1-seg(t,8.9,9.25));sg.add(h)}if(h1||t>8.9){}taruh(sg,X[0],y1,60,2);if(pc)sg.rotation.z=Math.sin((t-TI)*5)*.12*Math.exp(-(t-TI)*.9);
  if(!pc){const p=M.G(semangka());p.rotation.x=.3;taruh(p,X[1],y2,60,2)}else{const v=seg(t,TI,TI+.35);for(const s of[-1,1]){const b=M.G(semangkaBelah());b.rotation.set(.95,0,-s*lerp(1.2,.35,v));taruh(b,X[1]+s*lerp(8,72,v),lerp(60,52,v)+puncak(t,TI,TI+.35)*46,70+(s>0?10:0),2)}M.ceceran(t,TI,X[1],50,95,18)}
  if(t>=8.9&&t<9.25){}
  const up=nk>.02;if(!L&&up){K.kanan=raih(K,[X[0]-28,y1-46,66]);O.kiri=raih(O,[X[1]+28,y2-46,66])}else if(!up&&t>8.2&&t<9.6){const w=seg(t,8.2,8.7);K.kanan=raih(K,[lerp(-250,X[0]-10,w),lerp(150,R+130+90*(1-seg(t,8.9,9.25)),w),80]);K.ly=0;O.ly=-3;O.lx=-8}else{K.ly=t<10?-2:0;O.ly=t<10?-3:0}
  if(!h1&&t>8.2){const h=helm();h.scale.setScalar(.37);taruh(h,lerp(-250,X[0],seg(t,8.2,8.7)),lerp(150,R+14,seg(t,8.2,8.7))+90*2*(1-seg(t,8.9,9.25))*seg(t,8.2,8.7),62,2)}
  if(t>10.9&&t<TJ+.3){for(let i=0;i<9;i++)taruh(M.tabung([M.V(-9,0,0),M.V(0,0,0),M.V(9,0,0)],2.2,M.clay(0xffffff),4),-240+i*60,Y0-R-12,20,2)}
  if(L){K.ly=O.ly=pc?-5:-3;if(pc){const b=t>18.6;K.mulut=b?'besar':'o';O.mulut=b?'buka':'o';K.lx=b?4:9;O.lx=b?-9:-5;K.alis=b?undefined:'cemas';K.kiri=[-68,124,30];K.kanan=b?raih(K,[X[0]-70,150,80]):[68,124,30];if(!b){O.kiri=[-56,120,34];O.kanan=[56,120,34]}K.lompat=puncak(t,TI+.1,TI+.5)*18;if(b)K.ly=-4}else{K.kanan=[70,150,40];O.kiri=[-60,150,30]}}
  if(t>15.8&&t<18.4){const s=M.seru();s.scale.setScalar(M.back(cl((t-15.8)/.25))+.001);taruh(s,X[1],210,60)}if(t>18.6){const b=M.bintang();b.scale.setScalar(M.back(cl((t-18.6)/.25)));taruh(b,X[0],255+Math.sin(t*5)*6,60);M.kilau(t,18.65,X[0],255,70,1)}
  M.kilau(t,9.25,X[0],R+60,110,1.1);kubi(K,t);oyen(O,t);
  tx=teks(t,7.35,10.5,['Percobaan:','dua semangka'])+teks(t,10.8,14.2,['Sama tinggi…'],{f:146})+teks(t,14.25,15.4,['…jatuh!'],{f:160})+teks(t,15.7,18.4,['Tanpa helm:','pecah!'])+teks(t,18.6,21.95,['Pakai helm:','utuh!'],{c:M.KUNING})}
 else{const u=seg(t,22.2,25),bx=lerp(-800,-120,u),j=t>25.5?Math.abs(Math.sin((t-25.5)*6.5))*9:0,tw=t>26.4&&t<28.8;naik(t,bx,-bx/64,{helm:1,mulut:'besar',mata:tw?'tawa':'biasa',lx:t>25?4:6,ly:1,lom:j,kiri:t>25.3?[-94,132+Math.sin(t*9)*9,14]:undefined});
  const h=pakaiHelmOyen(0x3d5ef0),o={x:300,s:2.1,z:20,hadap:-.3,lx:t<25?-8:-5,ly:1,mulut:t>26.8&&(t%.6)<.3?'biasa':'buka',mata:tw?'tawa':'biasa',pakai:h,naik:j*.6,kiri:[-26,96,62],kanan:[62,136+Math.sin(t*8)*8,24]};oyen(o,t);const p=M.tangan(o,o.kiri),ir=taruh(irisan(),p[0]-4,p[1]+34,p[2]+18,1.7);ir.rotation.z=-.15;if(t>25.5)M.kertas(t,25.55,-60,500,26);
  taruh(semangkaBelah(),130,50,190,1.7).rotation.x=.75;
  tx=teks(t,22.3,25.2,['Kepala','cuma satu…'])+teks(t,25.5,30.5,['Pakai helm!'],{f:168,c:M.KUNING})}
 return{cam,tx}}};
