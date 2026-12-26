import * as M from './mesin.js';const{kubi,oyen,taruh,raih,tangan,teks,seg,lerp,cl,puncak,peti,kue,NAV}=M;
const Z=120,S=1.12,XP=0,LY=62*S,KU='#FFC83D',ME='#FF7B7B',HI='#6BE38A',PJ='KucingBiru7Loncat';
const ketik=(t,t0,s,dt=.28)=>s.slice(0,cl(Math.floor((t-t0)/dt)+1,0,s.length)),titik=n=>'•'.repeat(n);
const tek=(t0,n,dt,v=.2)=>[...Array(n)].map((_,i)=>['klik',t0+i*dt,v]);
export default{kode:'B05',judul:'Sandi Rahasia',dur:30,latar:{dinding:0xa9d6a4,karpet:0xf2b48c,tinggi:5.7},
bunyi:[['pop',.35,.16],['tap',1.5,.4],['pop',3.4,.16],...tek(3.8,4,.35),['klik',5.5,.4],['ting',5.6,.18,1318],['pop',7.35,.16],['langkah',7.2,8.6,7,.12,1.4,.5,.1],...tek(9.2,4,.28),['lonceng',10.5,.2,1046],['derit',10.6,.2],['kunyah',11.3,.4],['kunyah',11.9,.4],['pop',11.2,.18],['seru',12.6,.2],['pop',14.3,.16],...tek(14.9,PJ.length,.13,.17),['pop',18.1,.16],['lonceng',17.5,.2,1568],['pop',22.3,.14],...tek(22.6,4,.16),['gaung',23.4,.14],...tek(24,4,.16),['gaung',24.8,.14],['meong',25.3,.14],['pop',26,.18],['klik',26.3,.4],['derit',26.5,.2],['lonceng',26.6,.24,1318],['lonceng',26.75,.24,1568],['kunyah',28.2,.35],['kunyah',28.9,.35]],
adegan(t){let tx='',s='',w='#ffffff',bg='#14204e',b=0,n=5,gx=0;const cam=M.sudut(9,2620-9*(t%7),365),k={x:-250,s:2.15,z:-110,hadap:.12,lx:6,ly:-7,mulut:'senyum',kiri:[-84,50,20]},o={x:250,s:2.05,z:-110,hadap:-.15,lx:-5,ly:-7,mulut:'biasa'};
 const tik=(q,sx)=>{q[sx<0?'kanan':'kiri']=raih(q,[XP+sx*(40+Math.sin(t*22)*14),LY+34+Math.abs(Math.sin(t*11))*10,Z+118])};
 if(t<7){b=1-seg(t,1,1.5);if(t<1.6){k.kanan=raih(k,[-60,lerp(300,160,seg(t,1,1.5)),lerp(-10,150,seg(t,1,1.5))])}o.x=lerp(250,300,seg(t,3,3.6));o.lx=t>3?8*Math.sin(t*2):-5;
  if(t>3.6){s=ketik(t,3.8,'1234',.35);w=KU;if(t<5.4)tik(k,-1);if(t>5.5){bg='#1d7a45';w='#fff';k.mulut='besar'}if(t<3.8)s=''}else s='SANDI?';if(t>3.7)o.lx=-7;
  tx=teks(t,.35,3.2,['Kue Kubi','dikunci dulu'],{f:134,y:365})+teks(t,3.4,6.95,['Sandinya: 1234'],{f:136})}
 else if(t<14){const u=seg(t,7.2,8.6);o.x=lerp(480,250,u);o.jalan=u<1?.8:0;const pk=t>12.4;k.x=-900;
  if(t>9.1&&t<10.5){tik(o,1);s=ketik(t,9.2,'1234',.28);w=KU}else if(t<9.1)s='SANDI?';else{s='TERBUKA';bg='#1d7a45';b=seg(t,10.6,11);n=t>11.1?3:5}
  if(t>11&&t<13.9){const m=tangan(o,[10,104,66]);if(!pk){o.kiri=[-4,100,62];o.mulut=Math.sin(t*16)>0?'buka':'biasa';o.mata='tawa';const q=kue();q.rotation.x=1.2;taruh(q,m[0]-24,m[1]+0,m[2]+20,1.25)}else{o.mulut='o';o.lx=-9;o.ly=0;o.kiri=[-30,80,60];o.kanan=[30,80,60]}for(let i=0;i<7;i++){const f=(t*1.7+i/7)%1;if(!pk)taruh(M.bola(4,3,4,M.clay(0xc98a45),0,0,0),m[0]-30+(i-3)*13,m[1]-20-f*120,m[2]+30,1.2)}}
  if(pk){k.x=lerp(-520,-250,seg(t,12.4,12.9));k.mulut='o';k.alis='cemas';k.ly=0;k.lx=9;k.kiri=[-88,132,18]}
  tx=teks(t,7.35,10.4,['1234… gampang','ditebak!'],{f:128,y:370})+teks(t,11.2,13.95,['Nyam!'],{f:200,c:M.KUNING})}
 else if(t<22){o.x=290;const e=14.9+PJ.length*.13;if(t<e+.25){s=ketik(t,14.9,PJ,.13);if(t<14.9)s='SANDI BARU?';w=KU;if(t>14.8)tik(k,-1);k.mulut=t<e?'datar':'besar'}else if(t<18){s=PJ;bg='#1d7a45';k.mulut='besar';M.kilau(t,e+.3,0,LY+80,Z+130,2.4,14)}else{s=titik(10);w='#fff';k.kanan=[14,80,66];k.mulut='o';k.lx=0;k.ly=0;o.lx=-8}
  o.mata=t>14.6&&t<17.6?'tutup':'biasa';if(t>14.4&&t<17.8)o.hadap=.85*seg(t,14.4,14.8)*(1-seg(t,17.4,17.8));n=3;
  tx=teks(t,14.3,17.9,['Yang panjang','dan aneh!'],{f:138,y:365})+teks(t,18.1,21.95,['Cuma Ayah Bunda','yang boleh tahu'],{f:118,y:370,c:M.KUNING})}
 else{n=3;if(t<25.9){const A=t<23.9?22.6:24,v=t-A;k.x=-255;k.lx=7;k.mulut='senyum';if(v<.75){s=v<0?'SANDI?':titik(cl(Math.floor(v/.16)+1,0,4));w=KU;tik(o,1);o.mulut='datar'}else{s='SALAH';bg='#a3202f';gx=t-A<1.2?Math.sin(t*50)*5:0;o.mulut='cemberut';o.alis='cemas';if(t>25){o.ly=-9;o.kiri=[-30,66,60];o.kanan=[30,66,60]}}
   tx=teks(t,22.3,25.8,['Oyen coba… gagal!'],{f:118})}
  else{s='TERBUKA';bg='#1d7a45';b=seg(t,26.4,26.8);n=t>27?1:3;const m=t>28,g=t>27.1;if(t<26.6)tik(k,-1);k.mulut='besar';o.mulut='buka';if(g){const u=seg(t,27.1,27.9),p=[lerp(-40,70,u),lerp(330,335,u)+Math.sin(u*Math.PI)*30,60];
    if(!m){k.kanan=raih(k,[p[0]-20,p[1]-10,p[2]-10]);const q=kue();q.rotation.x=1.2;taruh(q,p[0],p[1],p[2],1.35);o.kiri=raih(o,[lerp(150,95,u),325,50])}else{for(const[a,h]of[[k,[24,86,70]],[o,[10,104,66]]]){a[a===k?'kanan':'kiri']=[a===k?26:-4,a===k?74:100,66];const c=tangan(a,h),q=kue();q.rotation.x=1.2;taruh(q,c[0]-(a===o?24:-10),c[1],c[2]+20,1.2)}k.mata=o.mata='tawa';k.lx=o.lx=0;o.mulut=Math.sin(t*14)>0?'buka':'biasa';k.mulut=Math.sin(t*14+2)>0?'besar':'senyum'}}
   tx=teks(t,26,30.5,['Mau kue?','Minta saja!'],{f:142,y:360,c:M.KUNING})}}
 taruh(peti(b,s||' ',w,bg,n),XP+gx,0,Z,S);kubi(k,t);oyen(o,t);return{cam,tx}}};
