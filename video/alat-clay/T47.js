import * as M from './mesin.js';const{kubi,oyen,taruh,raih,meja,tangan,teks,seg,lerp,cl,puncak,apel,bolaMain,buku,sebar,semburan,sikuKubi,sikuOyen,HJ,rnd}=M;
const BM=[[20,'apel'],[125,'bola'],[245,'buku']],MJ=120,ZM=130;
const benda=(z=ZM,y=MJ,X=BM.map(b=>b[0]))=>{taruh(apel(),X[0],y,z,1.45);taruh(bolaMain(),X[1],y,z,1.6);const b=buku();b.rotation.set(.0,-.25,0);taruh(b,X[2],y,z,1.6)};
// titik jatuh kuman di permukaan apel, bola, buku, meja, dan Oyen
const S=[];for(let i=0;i<9;i++){const a=i*2.4,u=.75-1.5*(i+.5)/9,c=Math.sqrt(1-u*u);S.push([20+Math.sin(a*.8)*c*44,MJ+45+u*36,ZM+Math.abs(Math.cos(a*.8))*c*44+5])}
for(let i=0;i<9;i++){const a=i*2.4,u=.8-1.6*(i+.5)/9,c=Math.sqrt(1-u*u);S.push([125+Math.sin(a)*c*50,MJ+53+u*50,ZM+Math.abs(Math.cos(a))*c*50+4])}
for(let i=0;i<8;i++)S.push([190+i*15,MJ+(i%2?40:20+rnd(i)*14),i%2?ZM+rnd(i)*50-10:ZM+52]);for(let i=0;i<7;i++)S.push([-20+i*52,MJ+3,ZM+72+rnd(i)*16]);
const OY=[[268,250,18],[330,205,24],[300,170,30],[368,240,14],[250,340,20],[372,345,10],[318,395,4]];S.push(...OY);
export default{kode:'T47',judul:'Bersin ke Siku',dur:30,latar:{dinding:0xf3c77a,karpet:0x7fc4d8,tinggi:6.1},
bunyi:[['pop',.35,.16],['napas',.9,.35,.8],['napas',1.9,.45,1],['hatsyi',3,.75],['wus',3.05,.3],['pop',3.05,.2],...[...Array(12)].map((_,i)=>['tetes',3.5+i*.09,.16]),['pop',5.5,.16],['pop',7.35,.16],['tetes',8,.2],['tetes',8.5,.2],['tetes',9,.2],['pop',10.8,.18],['meong',11.1,.14],['seru',11.3,.18],['pop',14.3,.16],['wus',14.9,.14],['ting',15.4,.22,1568],['napas',17.2,.4,1],['hatsyi',18.4,.4],['pop',18.45,.2],['pop',20,.2],['lonceng',20.05,.26,1318],['lonceng',20.2,.26,1760],['pop',22.3,.16],['napas',22.7,.22,.7],['hatsyi',23.6,.25],['lonceng',24.1,.2,1568],['pop',25.9,.18],['kecipak',26,.4,3],['gosok',26.3,.2,2.8],['meong',28.6,.13]],
adegan(t){let tx='',cam=M.sudut(9,2960-9*(t%7),370);
 if(t<7){taruh(meja(400,MJ,210,0xf0f3f7),140,0,ZM);benda();const h=t<3?Math.max(seg(t,.9,1.6)*(1-seg(t,1.65,1.85))*.6,seg(t,1.9,2.9)):0,b=t>=3&&t<3.45;
  const k={x:-255,s:2.1,z:60,hadap:.42,lx:3,ly:0,mulut:'senyum'};if(t<.85){k.mulut='datar';k.lx=2}else if(t<3)Object.assign(k,{mulut:'o',mata:h>.45?'rapat':'biasa',ly:h*13,lx:-h*4,sq:-.05*h,kiri:[-70,60+h*30,30],kanan:[70,60+h*30,30]});else if(b)Object.assign(k,{mulut:'besar',mata:'rapat',ly:-14,lx:12,sq:.1,kiri:[-92,70,0],kanan:[88,60,0]});else Object.assign(k,{mulut:t<5.4?'o':'miring',ly:t<5.4?0:-3,lx:7,kanan:t>5.4?[34,66,62]:[72,66,30]});
  const p=tangan(k,[4,74,64]);semburan(t,3.02,p,.08);sebar(t,3.05,p,S);
  const o={x:318,s:1.95,z:-130,hadap:-.3,lx:-7,ly:-2,mulut:t<2.9?'biasa':'o'};if(t>3&&t<4.6){o.mata='rapat';o.kiri=[-50,112,44];o.kanan=[50,112,44]}else if(t<3&&t>1.7){o.mulut='o'}kubi(k,t);oyen(o,t);
  tx=teks(t,.35,2.95,['Ha… ha…'],{f:170})+teks(t,3.05,5.2,['HATSYI!'],{f:206,c:M.KUNING})+teks(t,5.5,6.95,['Ups…'],{f:170})}
 else if(t<14){const c=t>10.6;cam=c?{...M.sudut(6,2050,330,235)}:{...M.sudut(12,1500-12*(t-7),215,132)};if(c)cam=M.sudut(7,2560-10*(t-10.6),345,70);taruh(meja(400,MJ,210,0xf0f3f7),140,0,ZM);benda();sebar(99,0,[0,0,0],S,1);
  const o={x:318,s:1.95,z:-130,hadap:c?-.15:-.3,lx:c?Math.sin(t*4)*3-2:-6,ly:c?-9:-7,mulut:'o'};if(c&&t>11.4){o.alis='cemas';o.kiri=[-66,104+Math.sin(t*12)*6,40];o.kanan=[66,104-Math.sin(t*12)*6,40]}oyen(o,t);if(c)kubi({x:-195,s:2,z:-20,hadap:.45,lx:7,ly:0,mulut:'cemberut',alis:'cemas',kiri:[-40,70,58],kanan:[40,70,58]},t);
  tx=teks(t,7.35,10.55,['Kumannya','ke mana-mana!'])+teks(t,10.8,13.95,['Oyen kena juga!'],{f:132})}
 else if(t<22){cam=M.sudut(7,2700-10*(t-14),340);const k={x:-215,s:2.15,z:30,hadap:.3,lx:7,ly:2,mulut:'senyum'},o={x:225,s:2.1,z:30,hadap:-.3,lx:-7,ly:-1,mulut:'biasa'};
  if(t>14.9&&t<17){o.pakai=sikuOyen();o.kanan=[34,92,0];o.hadap=-.1;o.mata=t>15.3&&t<16.4?'biasa':'biasa';o.lx=-8}else if(t<14.9)o.kanan=[58,110,40];M.kilau(t,15.35,225,300,150,1.7);
  const h=seg(t,17.2,18.3)*(1-seg(t,18.35,18.45)),sk=t>17.9&&t<21.3;if(t>17.1&&t<17.9)Object.assign(k,{mulut:'o',mata:h>.4?'rapat':'biasa',ly:h*12});if(sk){k.pakai=sikuKubi();k.kanan=[52,88,0];k.hadap=.12;k.mulut='datar';k.mata=t<18.9?'rapat':'biasa';k.ly=t<18.35?h*11:t<18.8?-12:0;k.sq=t>18.35&&t<18.7?.08:0;k.lx=t>18.9?6:0}
  if(t>15&&t<17){k.mulut='o'}if(t>18.4&&t<21.3){const p=tangan(k,[2,82,90]);for(let i=0;i<13;i++){const a=i*2.4,r=9+i*2.3,u=M.back(cl((t-18.42-i*.015)/.2));taruh(M.bola(5.5,5.5,4,M.clay(0x35d04f,{r:.5}),0,0,0),p[0]+Math.cos(a)*r*1.9,p[1]+Math.sin(a)*r*.62,p[2]-Math.abs(Math.cos(a)*r)*.35,2*u*(.7+rnd(i)*.4)+.001)}}
  if(t>19.9){o.mulut='buka';o.mata=t>20.4&&t<21.5?'tawa':'biasa';o.kiri=[-62,126,26];o.kanan=[62,126,26];o.naik=Math.abs(Math.sin(t*6))*9;if(t>21.3)k.mulut='besar';M.kilau(t,20,-215,190,170,2,12)}else if(t>18.3)o.mulut='o';
  kubi(k,t);oyen(o,t);tx=teks(t,14.3,17.3,['Coba lagi,','ke lipatan siku'],{f:126})+teks(t,18.4,19.75,['Hatsyi!'],{f:170})+teks(t,20,21.95,['Tertahan!'],{f:176,c:M.KUNING})}
 else{cam=M.sudut(9,3040-9*(t-22),365);const cu=t>25.7,j=0,k={x:-300,s:2,z:0,hadap:.25,lx:cu?2:7,ly:cu?-6:-6,mulut:'senyum'},o={x:300,s:2,z:0,hadap:-.25,lx:cu?-2:-7,ly:cu?-5:-6,mulut:'biasa'},h={x:0,s:1.5,z:40,warna:HJ,fase:1,lx:0,ly:0,mulut:'senyum'};
  if(!cu){const g=seg(t,22.7,23.5)*(1-seg(t,23.55,23.65)),s=t>23.2&&t<25;if(t>22.6&&t<23.2)Object.assign(h,{mulut:'o',mata:'rapat',ly:g*12});if(s){h.pakai=sikuKubi();h.kanan=[52,88,0];h.mulut='datar';h.mata=t<23.95?'rapat':'biasa';h.ly=t<23.6?g*10:t<23.9?-11:0;h.sq=t>23.6&&t<23.9?.08:0}if(t>24.1){k.mulut='besar';o.mulut='buka';k.kanan=[66,126,26];o.kiri=[-60,126,26];M.kilau(t,24.1,0,150,140,1.7,10)}
   taruh(apel(),-150,0,250,1.35);taruh(bolaMain(),150,0,250,1.5)}
  else{const g=Math.sin(t*12)*9;for(const[a,f,s]of[[k,kubi,0],[h,kubi,1],[o,oyen,2]]){a.kiri=[-13+g,74+g*.4,64];a.kanan=[13-g,74-g*.4,66];const p=tangan(a,[0,74,72]);M.busa(t+s,p[0],p[1],p[2],(s===1?30:40),seg(t,25.8,26.8)*(1-0*seg(t,29,30)));for(let i=0;i<4;i++){const u=((t-26.2)*.42+i/4+s*.13)%1;if(t>26.4)M.gelembung(p[0]+Math.sin(u*7+i*2)*46,p[1]+40+u*330,p[2]+20,(9+rnd(i+s)*11)*Math.min(1,u*6)*Math.min(1,(1-u)*8)+.01)}}
   if(t>27.6){k.mulut=h.mulut='besar';o.mulut='buka';k.mata=h.mata=o.mata=t>28.2&&t<29.5?'tawa':'biasa'}}
  kubi(k,t);kubi(h,t);oyen(o,t);tx=teks(t,22.3,25.6,['Teman-teman','jadi aman!'],{f:130})+teks(t,25.9,30.5,['Lalu cuci','tangan!'],{f:150,c:M.KUNING})}
 return{cam,tx}}};
