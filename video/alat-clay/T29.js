import * as M from './mesin.js';const{kubi,oyen,taruh,raih,meja,tangan,teks,seg,lerp,cl,puncak,balonG,sobek,bulu,T,V,rnd}=M;
const MJ=100,N=14,PX=-10,PZ=110;
const datar=i=>({p:[PX+(rnd(i*3+1)-.5)*330,MJ+5+i*.5,PZ+(rnd(i*5+2)-.5)*130],a:rnd(i+8)*3});
const arahB=i=>{const f=(i*2.39996)%6.283,v=.35-1.15*((i+.5)/N);const c=Math.sqrt(1-v*v),x=Math.cos(f)*c,z=Math.abs(Math.sin(f)*c)*.95+.12;return V(x,v,z).normalize()};
const Zv=V(0,0,1),qd=a=>new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,a)),qn=(n,a)=>new T.Quaternion().setFromUnitVectors(Zv,n).multiply(new T.Quaternion().setFromEuler(new T.Euler(0,0,a)));
const kertasDi=(i,p,q)=>{const g=taruh(sobek(i),...p,1.75);g.parent.quaternion.copy(q)};
const TBN=[[-40,132,56],[30,68,56],[44,136,55],[-30,66,56],[2,150,54],[-50,98,54],[50,92,54],[0,54,57],[-20,140,56],[24,144,56],[-52,60,53],[54,62,53],[8,96,60],[-8,42,56]];
export default{kode:'T29',judul:'Balon Penarik Kertas',dur:30,latar:{dinding:0x84c4e8,karpet:0xf0b8c4,jendela:false,bingkai:false},
bunyi:[['pop',.35,.16],['wus',2,.12],['hop',3,.1],['wus',4,.1],['hop',5,.1],['pop',3.9,.16],['huff',5.8,.18],['pop',7.35,.16],['decit',8,.35,.5],['decit',8.6,.35,.5],['decit',9.2,.35,.5],['decit',9.8,.35,.5],['meong',10.5,.13],['setrum',10.9,.3,1.2],['pop',11.2,.2],['setrum',12.6,.2,.8],['pop',14.3,.14],['wus',14.5,.13],['setrum',15.6,.25,.5],...[...Array(10)].map((_,i)=>['pluk',15.9+i*.13,.3]),['pop',15.95,.24],['pop',18.6,.18],['lonceng',18.7,.26,1318],['lonceng',18.85,.26,1760],['meong',20,.12],['pop',22.3,.16],['decit',22.9,.3,.45],['decit',23.4,.3,.45],['decit',23.9,.3,.45],['setrum',24.4,.3,1],...[...Array(11)].map((_,i)=>['pluk',25.5+i*.1,.3]),['pop',25.9,.2],['seru',26.8,.18],['meong',28.2,.14],['hop',28.8,.14]],
adegan(t){let tx='';const cam=M.sudut(16,2600-9*(t%7),340);taruh(meja(650,MJ,300,0xf0c24b),0,0,70);
 const o={x:-215,s:2,y:30,z:-190,hadap:.12,lx:6,ly:-6,mulut:'biasa'},k={x:215,s:2.1,y:34,z:-190,hadap:-.15,lx:-6,ly:-6,mulut:'senyum'};let B=[60,440,-40],tempel=null;
 const pegang=()=>{k.kiri=raih(k,[B[0]+66,B[1]-34,B[2]-6])};
 if(t<7){const d=seg(t,2,2.9)*(1-seg(t,3.5,4))+seg(t,4.4,5)*(1-seg(t,5.9,6.4));B=[lerp(60,PX,d),lerp(440,228,d),lerp(-40,PZ,d)];pegang();for(let i=0;i<N;i++){const e=datar(i);kertasDi(i,e.p,qd(e.a))}o.lx=t<2?6:5;k.ly=o.ly=lerp(0,-9,d);if(t>5.2){k.mulut='miring';o.mulut='o'}
  tx=teks(t,.35,3.6,['Balon biasa,','kertas biasa'])+teks(t,3.9,6.95,['Tidak ada','yang terjadi…'])}
 else if(t<14){for(let i=0;i<N;i++){const e=datar(i);kertasDi(i,e.p,qd(e.a))}const g=t>7.9&&t<10.4,a=seg(t,7.4,7.9),b=seg(t,10.5,11);B=[lerp(lerp(60,-215+(g?Math.sin((t-7.9)*10.5)*62:0),a),-20,b),lerp(lerp(440,520,a),560,b),lerp(-40,-150,a)];pegang();const h=seg(t,8.6,11.1);
  o.pakai=bulu(t,h);if(g){o.mata='tawa';o.miring=Math.sin((t-7.9)*10.5+1)*.07;o.sq=.02;k.mulut='besar'}else if(t>10.5){o.mulut='o';o.lx=4;o.ly=9;k.mulut='o';if(t>11.6){o.kanan=[60,112,34];o.kiri=[-60,112,34]}if(t>12.4){k.mulut='besar';k.mata='tawa'}}k.ly=6;k.lx=-8;
  M.setrum(t,8.2,13.9,-215,470,-60,120,7);tx=teks(t,7.35,10.7,['Digosok ke','bulu dulu…'])+teks(t,11.2,13.95,['Bulunya berdiri!'],{f:128})}
 else if(t<22){const d=seg(t,14.4,15.5),n=seg(t,18.2,18.9);B=[lerp(-20,PX,d),lerp(lerp(560,262,d),405,n),lerp(-150,PZ,d)-n*40];pegang();o.pakai=bulu(t,1);
  for(let i=0;i<N;i++){const e=datar(i),a0=15.75+i*.13,u=cl((t-a0)/.24),m=i<11;if(!m||u<=0){const gt=t>15&&m?Math.abs(Math.sin(t*22+i))*5*seg(t,15,15.7):0;kertasDi(i,[e.p[0],e.p[1]+gt,e.p[2]],qd(e.a));continue}const w=arahB(i),s=[B[0]+w.x*79,B[1]+w.y*93,B[2]+w.z*79],q=qd(e.a).slerp(qn(w,e.a),u);kertasDi(i,e.p.map((v,j)=>lerp(v,s[j],u)),q)}
  M.setrum(t,15.4,17.6,B[0],B[1]-60,B[2]+40,90,5);k.ly=o.ly=lerp(-9,0,n);const s=t>15.9;if(s){k.mulut='besar';o.mulut=t<18?'o':'buka';if(n>.5){k.mata=o.mata=t>19.6&&t<21.2?'tawa':'biasa';o.kiri=[-60,122,30];o.kanan=[60,122,30];o.naik=Math.abs(Math.sin(t*6))*7}}else{k.mulut='o';o.mulut='biasa'}
  M.kilau(t,18.7,B[0],B[1],B[2]+60,1.7,10);tx=teks(t,14.3,15.6,['Sekarang…'],{f:150})+teks(t,15.9,18.35,['Hop!'],{f:210,c:M.KUNING})+teks(t,18.6,21.95,['Kertasnya','menempel!'],{f:140,c:M.KUNING})}
 else{const g=t>22.7&&t<24.6,a=seg(t,22.3,22.7),b=seg(t,24.6,25.1),kx=215,by=lerp(405,175,a);B=[lerp(lerp(PX,kx-6+(g?Math.sin((t-22.7)*11)*42:0),a),20,b),lerp(by,430,b),lerp(PZ-40,-15,a)];o.pakai=bulu(t,1);k.ly=t<25.2?-8:0;k.lx=t<25.2?-3:-2;k.rot=g?Math.sin((t-22.7)*11)*3:0;const L=t>25.4;if(!L)k.mulut='besar';else{k.mulut=t<27?'o':'miring';k.lx=t<27?Math.sin(t*7)*7:-5;k.ly=t<27?-5:0}
  pegang();if(L)k.kanan=[82,112+Math.sin(t*7)*6,20];
  for(let i=0;i<N;i++){const w=arahB(i),m=i<11,e=datar(i),n0=V(0,0,1),A=m?[B[0]+w.x*79,B[1]+w.y*93,B[2]+w.z*79]:e.p,qa=m?qn(w,e.a):qd(e.a),a0=25.4+i*.1,u=cl((t-a0)/.3);if(i%4===1&&m||u<=0){kertasDi(i,A,qa);continue}const s=tangan(k,TBN[i]),h=(k.hadap||0),q=qa.clone().slerp(qn(V(Math.sin(h),0,Math.cos(h)),e.a),u);kertasDi(i,A.map((v,j)=>lerp(v,s[j],u)+(j===1?Math.sin(Math.PI*u)*50:0)),q)}
  M.setrum(t,22.9,26.6,kx,230,-40,170,7);if(t>25.6){o.mulut='buka';o.mata=t>26.6&&t<29?'tawa':'biasa';o.lx=8;o.ly=0;o.kanan=[24,98,52]}
  tx=teks(t,22.3,25.5,['Namanya','listrik statis'])+teks(t,25.9,30.5,['Lho… Kubi','ditempeli juga!'],{c:M.KUNING})}
 oyen(o,t);kubi(k,t);taruh(balonG(),...B,2);return{cam,tx}}};
