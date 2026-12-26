import * as M from './mesin.js';const{T,kubi,oyen,taruh,teks,seg,lerp,cl,siluet,telinga,lampuLantai,datar,mesh,HJ}=M;
const LZ=430,WZ=-590,LX=0; // lampu di depan, dinding di belakang
const bes=z=>(LZ-WZ)/(LZ-z);
const cahayaDinding=(r=1)=>{const q=mesh(new T.CircleGeometry(1,60),datar(0xf2c25e,1.75));q.castShadow=q.receiveShadow=false;q.scale.set(560*r,560*r,1);const h=mesh(new T.CircleGeometry(1,60),datar(0xb98a5c,1.25));h.castShadow=h.receiveShadow=false;h.scale.set(620*r,620*r,1);taruh(h,LX,470,WZ,1*100/100);taruh(q,LX,470,WZ+2,1)};
const bay=(o,x,z,s,dy=0)=>{const b=bes(z);taruh(siluet(o),LX+(x-LX)*b,40+dy,WZ+5,s*b)};
export default{kode:'B02',judul:'Bayangan Raksasa',dur:30,latar:{dinding:0x6d6a9c,karpet:0x7a6fb0,jendela:false,bingkai:false},
bunyi:[['jangkrik',.1,.08],['pop',.35,.14],['derit',1.6,.12],['wus',3.1,.2],['gaung',3.3,.22],['seru',3.7,.2],['pop',3.6,.16],['getar',4.3,2.2,.1],['pop',7.35,.16],['klik',7.9,.4],['langkah',8.2,10.2,8,.2,1.1,-.2,.3],['pop',10.8,.2],['ting',10.9,.22,1568],['meong',11.6,.13],['pop',14.3,.16],['tumbuh',14.7,.22,1.4],['pop',16.3,.2],['pop',18.1,.16],['langkah',18.2,19.7,9,.16,1.5,0,0],['pluk',19.8,.25],['pop',19.9,.16],['pop',22.3,.18],['lonceng',22.4,.2,1318],['hop',23.4,.16],['hop',24.4,.16],['hop',25.4,.16],['pop',26.1,.18],['lonceng',26.2,.22,1568],['lonceng',26.35,.22,2093],['meong',28.2,.13]],
adegan(t){let tx='',cam=M.sudut(5,2620-8*(t%7),400),ch={kunci:.42,kubah:.62,warna:[.72,.76,1]};
 const h={x:0,s:1.15,z:180,warna:HJ,fase:1,mulut:'senyum',pakai:telinga(Math.sin(t*6)*.05)},lamp=()=>taruh(lampuLantai(),LX,0,LZ-30,.62);
 if(t<7){const u=seg(t,3,3.9);if(t>2.9){cahayaDinding(lerp(.6,1,u));const s=2.9*u+.01,g=Math.sin(t*2.4)*8;taruh(siluet({jenis:'telinga',kiri:[-104,132+g,0],kanan:[104,132-g,0],tl:g*.4}),0,lerp(-250,60,u),WZ+5,s*1)}
  const k={x:-200,s:2.05,z:60,hadap:.15,lx:4,mulut:'senyum'},o={x:210,s:1.95,z:60,hadap:-.15,lx:-4,mulut:'biasa'};
  if(t<3)tx=teks(t,.35,2.9,['Malam-malam…'],{f:122});else{const g=Math.sin(t*34)*4;if(t>3.5){Object.assign(k,{x:-135+g*.5,mulut:'o',alis:'cemas',lx:6,ly:8,kiri:[-52,92,64],kanan:[52,92,64]});Object.assign(o,{x:140-g*.5,mulut:'gemetar',lx:-5,ly:9,kiri:[-42,112,52],kanan:[42,112,52]})}tx=teks(t,3.6,6.95,['Itu… APA?!'],{f:176,c:M.KUNING})}
  kubi(k,t);oyen(o,t)}
 else if(t<14){const u=seg(t,8.2,10.2),k={x:lerp(-360,-245,u),s:1.85,z:lerp(0,60,u),hadap:.3,lx:8,ly:-3,mulut:t<10.6?'datar':'besar',alis:t<10.6?'cemas':undefined,jalan:u>0&&u<1?1:0,kanan:[84,72,52]},o={x:lerp(420,265,u),s:1.8,z:0,hadap:-.3,lx:-8,ly:-4,mulut:t<10.6?'gemetar':'buka',jalan:u>0&&u<1?1:0};
  cahayaDinding();const g=Math.sin(t*4)*8;h.z=180;h.kiri=[-92,132+g,14];h.kanan=[92,132-g,14];h.mulut='besar';bay({jenis:'telinga',kiri:[-92,132+g,0],kanan:[92,132-g,0]},0,180,.68);if(t>7.9){const p=M.tangan(k,k.kanan),q=M.senter(1);taruh(q,p[0]+20,p[1],p[2]+16,1.1)}
  if(t>10.4){kubi(h,t);lamp();0}else{const v=1-seg(t,9.9,10.4);kubi(h,t);lamp()}
  if(t>10.7)M.kilau(t,10.8,0,200,190,2);kubi(k,t);oyen(o,t);tx=teks(t,7.35,10.5,['Ayo periksa…'],{f:150,y:350})+teks(t,10.8,13.95,['Kubi Hijau?!'],{f:168,c:M.KUNING,y:350})}
 else if(t<22){const j=seg(t,18.1,19.8),z=lerp(lerp(100,195,seg(t,14.6,16)),-230,j),b=Math.sin(t*3)*7;cahayaDinding();h.x=75*j;h.z=z;h.jalan=(t>14.6&&t<16)||(j>0&&j<1)?1:0;h.kiri=[-92,120+b,14];h.kanan=[92,120-b,14];h.mulut=t>16&&t<18?'besar':'senyum';bay({jenis:'telinga',kiri:[-92,120+b,0],kanan:[92,120-b,0]},h.x,z,.68);kubi(h,t);lamp();
  const k={x:-258,s:1.85,z:40,hadap:.3,lx:7,ly:t<18?7:-2,mulut:t>16&&t<18?'o':'senyum'},o={x:272,s:1.8,z:40,hadap:-.3,lx:-7,ly:t<18?8:-2,mulut:t>16&&t<18?'o':'biasa'};if(t>20){k.mulut='besar';o.mulut='buka'}kubi(k,t);oyen(o,t);
  tx=teks(t,14.3,16.1,['Dekat lampu…'],{f:150})+teks(t,16.3,17.95,['…BESAR!'],{f:210,c:M.KUNING,y:335})+teks(t,18.1,19.75,['Jauh dari lampu…'],{f:128})+teks(t,19.9,21.95,['…kecil'],{f:120})}
 else{const g=i=>Math.sin(t*6.2+i*2)*22,lo=i=>Math.abs(Math.sin(t*6.2+i))*14;cahayaDinding();const A=[{x:-215,z:-120,s:1.7,l:lo(0)},{x:0,z:60,s:1.05,l:lo(1)},{x:215,z:-120,s:1.65,l:lo(2)}];
  const w=t>26.1&&t<28.8?'tawa':'biasa',K=i=>[[-88,128+g(i),14],[88,128-g(i),14]];
  A.forEach((a,i)=>{const[p,q]=K(i);bay({jenis:['kubi','telinga','oyen'][i],kiri:i===2?[-70,130+g(i),0]:p,kanan:i===2?[70,130-g(i),0]:q},a.x*.92,a.z,a.s*(i===1?.62:.5),i===1?150:a.l*2)});
  const[p0,q0]=K(0),[p1,q1]=K(1);kubi({x:-215,z:-120,s:1.7,hadap:.12,lx:3,mulut:'besar',mata:w,lompat:lo(0),kiri:p0,kanan:q0},t);kubi({...h,z:60,s:1.05,mulut:'besar',mata:w,lompat:lo(1),kiri:p1,kanan:q1},t);oyen({x:215,z:-120,s:1.65,hadap:-.12,mulut:'buka',mata:w,naik:lo(2),kiri:[-64,128+g(2),24],kanan:[64,128-g(2),24]},t);lamp();if(t>26.1)M.kertas(t,26.2,0,600,18);
  tx=teks(t,22.3,25.9,['Main bayangan!'],{f:150})+teks(t,26.1,30.5,['Diperiksa dulu,','tidak seram lagi'],{f:124,c:M.KUNING})}
 return{cam,tx,cahaya:ch}}};
