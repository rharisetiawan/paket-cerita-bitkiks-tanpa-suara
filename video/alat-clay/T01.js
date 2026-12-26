import * as M from './mesin.js';const{kubi,oyen,taruh,raih,teks,seg,lerp,cl,puncak,semut,tanahKolam,stik,batu,bunga,daunKecil,TK}=M;
const ST=i=>-252-i*78,ZA=118;
const papan=(x,y,z,r,l=150)=>{const q=taruh(stik(l),x,y,z,2);q.parent.rotation.z=r;return q};
const DIP=[-68,42,-.18],SB1=[-122,TK+13,.0],SB2=[122,TK+17,.0];
export default{kode:'T01',judul:'Jembatan Semut',dur:30,latar:{jenis:'taman'},
bunyi:[['burung',.3,.12],['langkah',.1,2.2,26,.1,3.2,-.5,-.1],['pop',.35,.16],['rem',2.1,.16],['hop',2.6,.12],['wus',4,.14],['tap',4.75,.45],['plung',4.95,.35],['pop',5.2,.18],['pop',7.35,.16],['wus',8.2,.14],['tap',8.95,.45],['plung',9.15,.35],['plung',9.25,.25],['pop',10.3,.16],['huff',11.4,.2],['pop',14.3,.16],['plung',15.65,.5],['wus',17,.14],['tap',17.7,.4],['wus',18,.14],['tap',18.75,.45],['ting',18.95,.3,1760],['pop',19.1,.2],['meong',20.3,.12],['langkah',22.1,25.2,26,.12,3.2,-.4,.4],['pop',22.3,.2],['lonceng',22.35,.26,1318],['lonceng',22.5,.26,1568],['lonceng',22.65,.26,2093],['langkah',25.1,26.3,11,.25,1.1,-.4,0],['derit',26.25,.3],['krak',26.62,.6],['krak',26.75,.45],['byur',27,.75],['plung',27,.5],['tetes',27.7,.25],['tetes',28,.25],['hop',27.75,.16],['hop',27.9,.16],['pop',28.05,.2],['meong',29,.13]],
adegan(t){let tx='';const cam=M.sudut(20,2520-8*(t%7),300,t<14?-62:t<22?-14:t<25.4?0:lerp(0,14,seg(t,25.4,26.4)));taruh(tanahKolam(),0,0,0,2);for(const[x,z,c]of[[-430,-260,0xffffff],[440,-300,0xf093a0],[-455,330,0xf093a0],[430,340,0xffffff],[250,420,0xffffff],[-120,470,0xf093a0]])taruh(bunga(c),x,TK,z,1.8);
 const k={x:0,y:TK,z:-250,s:2.05,hadap:-.12,lx:-6,ly:-9,mulut:'senyum'},sm=(x,i,o={},y=TK,z=ZA)=>taruh(semut(t,{fase:i*1.7,...o}),x,y,z,1.75);
 const antre=(o={})=>{for(let i=0;i<4;i++)sm(ST(i),i,{lx:5,...o})};
 if(t<7){for(let i=0;i<4;i++){const u=cl((t+.05)/(2.1+i*.1)),x=ST(i)-330*(1-u)+puncak(t,2.1+i*.1,2.35+i*.1)*9;sm(x,i,{jalan:u<1?1:0,lx:u<1?4:Math.sin(t*3+i)*4})}
  const a=cl((t-4)/.75),d=seg(t,4.75,4.95),pg=t>3.7&&t<4.9;if(t>3.7){const x=lerp(lerp(60,-68,a),DIP[0],d),y=lerp(lerp(158,TK+12,a*a),DIP[1],d);papan(x,y,lerp(-60,70,a),lerp(lerp(.3,0,a),DIP[2],d)+Math.sin((t-4.95)*14)*.03*Math.exp(-(t-4.95)*3)*(t>4.95));if(pg)k.kiri=raih(k,[x-20,y+20,lerp(-70,55,a)])}
  M.percik(t,4.92,55,24,80,10,.6);M.cincinAir(t,4.95,60,27,80,.9);
  if(t<3.7){k.kiri=[-54,70,54];k.kanan=[54,70,54];k.ly=-10}else if(t>4.95){k.mulut='o';k.kiri=[-58,112,54];k.kanan=[58,112,54];k.lx=-2;k.ly=-10}
  tx=teks(t,.35,3.6,['Eh… buntu?'],{f:156})+teks(t,5.1,6.95,['Kurang panjang!'],{f:136})}
 else if(t<14){antre({lx:t>11?Math.sin(t*4)*5:5});papan(...DIP.slice(0,2),70,DIP[2]);const a=cl((t-8.2)/.75),d=seg(t,8.95,9.15);
  if(t>7.5){const x=lerp(lerp(90,-68,a),DIP[0],d),y=lerp(lerp(165,TK+12,a*a),DIP[1],d),z=lerp(-60,116,a);papan(x,y,z,lerp(lerp(.3,0,a),DIP[2],d));if(t<9.1)k.kiri=raih(k,[x-10,y+20,z-15])}
  M.percik(t,9.12,55,24,120,10,.6);M.cincinAir(t,9.15,60,27,125,.9);k.mulut=t<9.1?'besar':'miring';if(t>9.1&&t<10.2)k.mulut='o';
  if(t>10.2){k.kanan=[46+Math.sin(t*9)*5,146,34];k.kiri=[-66,64,30];k.rot=-5;k.lx=-3;k.ly=t>12.4?5:-9}
  tx=teks(t,7.35,10,['Ditambah satu?'],{f:142})+teks(t,10.3,13.95,['…tetap','kurang panjang'])}
 else if(t<22){antre({lx:5});k.x=-185;k.hadap=.12;k.lx=6;const o={x:215,y:TK,z:-250,s:1.95,hadap:-.2,lx:-7,ly:-6,mulut:'biasa'};
  const j=cl((t-15.2)/.45),yb=t<15.2?300:lerp(300,18,j*j);o.x=lerp(560,215,seg(t,14.1,14.9));o.jalan=t<14.9?.8:0;
  const bx=t<15.2?o.x-150:lerp(o.x-150,0,j),bz=lerp(-130,85,j);taruh(batu(),bx,yb+Math.sin(Math.PI*j)*70,bz,2);if(t<15.25){o.kiri=raih(o,[bx+25,yb-30,bz-20]);o.kanan=[20,84,60]}M.percik(t,15.62,0,30,95,16,1);M.cincinAir(t,15.65,0,27,95,1.6);
  // stik satu diluruskan ke batu, stik dua digeser ke kanan
  const a=seg(t,16.9,17.7),b=seg(t,17.95,18.75),L=(p,q,u)=>p.map((v,i)=>lerp(v,q[i],u)),p1=L(DIP,SB1,a),p2=L(DIP,SB2,b);papan(p1[0],p1[1]+Math.sin(Math.PI*a)*60,lerp(70,92,a),p1[2]);papan(p2[0],p2[1]+Math.sin(Math.PI*b)*110,lerp(116,96,b),p2[2]);
  if(t>16.7&&t<17.75)k.kanan=raih(k,[p1[0]+10,p1[1]+24+Math.sin(Math.PI*a)*60,70]);else if(t>=17.75&&t<18.85)k.kanan=raih(k,[p2[0]-20,p2[1]+24+Math.sin(Math.PI*b)*110,75]);
  const s=t>18.9;if(s){const jj=Math.abs(Math.sin((t-18.9)*6))*10;Object.assign(k,{mulut:'besar',lompat:jj,mata:t>20&&t<21.4?'tawa':'biasa',kiri:[-70,126,24],kanan:[70,126,24]});Object.assign(o,{mulut:'buka',naik:jj,mata:k.mata,kiri:[-62,128,24],kanan:[62,128,24]});M.kilau(t,18.92,0,110,110,2.4,12)}else{k.mulut=t<15.6?'senyum':t<16.6?'o':'senyum';if(t>15.6&&t<16.8)o.kiri=[-66,70+Math.sin(t*10)*6,60]}
  oyen(o,t);tx=teks(t,14.3,18.6,['Kalau disambung?'],{f:122})+teks(t,19,21.95,['Sampai!'],{f:180,c:M.KUNING})}
 else{const jatuh=t>26.95,u=cl((t-26.65)/.32),patah=t>=26.65,o={x:225,y:TK,z:-250,s:1.95,hadap:-.2,lx:-7,ly:-6,mulut:t>26.2&&t<27.6?'o':'buka',mata:(t>23.4&&t<24.8)||t>28?'tawa':'biasa'};
  taruh(batu(),0,18,85,2);const lk=puncak(t,26.2,26.9)*.0+(t>26.2?seg(t,26.2,26.6):0);
  if(!patah){papan(SB1[0],SB1[1]-lk*7,92,-lk*.09);papan(SB2[0],SB2[1]-lk*7,96,lk*.09)}else{const g=Math.sin(t*2.4)*.03,v=u;[[-128,40,105,.12,.35],[-70,27,200,.02,-.5],[82,27,205,0,.6],[136,42,95,-.14,-.3]].forEach(([x,y,z,r,yy],i)=>{const q=papan(lerp(i<2?-122:122,x,v),lerp(TK+10,y,v)+Math.sin(Math.PI*v)*60*(i%2?1:.5),lerp(94,z,v),r+g*(i%2?1:-1)+(1-v)*(i%2?.5:-.4),72);q.rotation.y=yy*v})}
  const akhir=[486,408,330,252];for(let i=0;i<4;i++){const x0=ST(i)+Math.max(0,t-22.15)*246,s=x0>=akhir[i],x=Math.min(x0,akhir[i])-(i<2?152*seg(t,27.9,28.6):0),y=x>-272&&x<272?TK+17:TK;if(t>27.7&&i>=2){const w=cl((t-27.7-(i-2)*.14)/.5),tx_=i===2?52:-52;sm(lerp(x,tx_,w),i,{daun:0,jalan:0,lx:0},lerp(y,272,w)+Math.sin(Math.PI*w)*130,lerp(ZA,150,w))}else sm(x,i,{jalan:s?0:1,lx:s?-8:4,daun:t>27.7&&i>=2?0:1},y+(s&&t<26?Math.abs(Math.sin(t*8+i))*10:0))}
  if(t>27.95){const w=M.back(cl((t-27.95)/.35)),d=daunKecil();d.scale.set(1,1.15,.55);const p=taruh(d,0,392+Math.sin(t*3)*4,150,6*w);p.parent.rotation.set(-.85,0,Math.sin(t*2.3)*.05)}
  if(t<25.3){k.x=-235;k.hadap=.25;k.lx=6;k.ly=-6;const jj=Math.abs(Math.sin(t*6))*9;k.lompat=jj;o.naik=jj*.8;k.mulut='besar';k.mata=o.mata;k.kiri=[-70,126,24];k.kanan=[70,126,24];o.kiri=[-62,128,24];o.kanan=[62,128,24];const m=seg(t,24.9,25.3);k.z=lerp(-250,-120,m);k.x=lerp(-235,-345,m)}
  else if(!patah){const m=seg(t,25.25,25.6),n=cl((t-25.55)/.75);k.x=lerp(-345,0,n);k.z=lerp(-120,95,m);k.y=TK+(k.x>-290?16:0)-lk*9;k.s=1.95;k.hadap=n<1?.8:.1;k.jalan=n<1?1:0;k.lx=n<1?6:0;k.ly=n<1?0:-9;k.mulut=n<1?'senyum':'o';k.kiri=[-84,92,20];k.kanan=[84,92,20]}
  else{k.x=0;k.z=112;k.s=1.95;k.y=lerp(TK+10,-34,u*u);k.hadap=0;k.lx=0;k.ly=t>28.1?7:0;const b=puncak(t,27.55,27.75)||puncak(t,27.9,28.1);k.mulut=t<27.3?'o':'miring';if(t>28.4)k.mulut='senyum';k.mata=b>.4?'tutup':'biasa';k.basah=t>27?1:0;k.kiri=[-80,t<27.4?128:60,30];k.kanan=[80,t<27.4?128:60,30];o.kiri=[-26,96,54]}
  M.percik(t,26.95,0,40,150,26,1.7);M.percik(t,27.02,0,40,130,18,1.2);M.cincinAir(t,27,0,27,120,2);M.cincinAir(t,27.4,0,27,120,2);
  oyen(o,t);tx=teks(t,22.3,25.3,['Berhasil!'],{f:176,c:M.KUNING})+teks(t,27.4,30.5,['Coba, perbaiki,','coba lagi!'],{c:M.KUNING,f:128,y:360})}
 kubi(k,t);return{cam,tx}}};
