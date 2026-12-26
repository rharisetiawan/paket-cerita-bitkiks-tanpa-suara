import * as M from './mesin.js';const{kubi,oyen,taruh,raih,teks,seg,lerp,cl,meja,liatBola,gumpal,bungaLiat,daunKecil,HJ}=M;
const R=0xd9273c,K=0xf6c21c,B=0x2f62d8,J=0xf07a1a,U=0x7d3fb4,H=0x35a84a,MJ=105,Z=130,Y=MJ+44,XB=[-96,0,96];
// satu percobaan campur: a,b warna, c hasil, t0 mulai
const coba=(t,t0,a,b,c)=>{const u=seg(t,t0,t0+.7),k=seg(t,t0+.7,t0+2.3);if(u<1){taruh(liatBola(a),lerp(-150,-30,u),Y,Z,1);taruh(liatBola(b),lerp(150,30,u),Y,Z,1);return 0}
 const g=gumpal(a,b,c,k,52),w=Math.sin(t*13)*(1-k);g.scale.set(1.15+w*.16,.95-w*.16,1.05);g.rotation.y=k*7;g.rotation.z=w*.1;taruh(g,0,MJ+50,Z,1);return k};
const uleni=(o,t,t0,sx)=>{const u=seg(t,t0,t0+.5)*(1-seg(t,t0+2.2,t0+2.5));if(u<=0)return;const w=Math.sin(t*13+sx)*16;o[sx<0?'kanan':'kiri']=raih(o,[sx*(66+w*.5),Y+30+w,Z+6]).map((v,i)=>lerp([sx<0?97:-54,50,20][i],v,u))};
export default{kode:'B03',judul:'Tiga Warna Ajaib',dur:30,latar:{dinding:0xf4b8a6,karpet:0x9ad3c8,tinggi:5.7},
bunyi:[['pop',.35,.16],['pluk',.8,.2],['pluk',1.1,.2],['pluk',1.4,.2],['pop',3.9,.16],['ting',4.3,.18,1318],['pop',7.3,.16],['wus',7.7,.16],['remas',8.4,.35],['remas',8.9,.35],['remas',9.4,.35],['tumbuh',9,.2,1.2],['pop',10.5,.22],['lonceng',10.6,.24,1568],['meong',11.4,.13],['pop',14.2,.16],['remas',15.1,.35],['remas',15.6,.35],['pop',16.7,.22],['lonceng',16.8,.22,1318],['pop',18.1,.16],['remas',19,.35],['remas',19.5,.35],['pop',20.6,.22],['lonceng',20.7,.22,1760],['pop',22.3,.16],['tumbuh',22.5,.25,2],['pluk',23.3,.2],['pluk',23.8,.2],['pluk',24.3,.2],['hop',25.2,.2],['pop',25.7,.2],['lonceng',25.8,.24,1318],['lonceng',25.95,.24,1568],['lonceng',26.1,.24,2093],['meong',28.3,.13]],
adegan(t){let tx='';const cam=M.sudut(9,2620-9*(t%7),385),k={x:-250,s:2.15,z:-110,hadap:.12,lx:6,ly:-7,mulut:'senyum',kiri:[-84,50,20]},o={x:250,s:2.05,z:-110,hadap:-.15,lx:-5,ly:-7,mulut:'biasa'};
 taruh(meja(980,MJ,250,0xf0f3f7),0,0,Z);
 if(t<7){[R,K,B].forEach((c,i)=>{const a=.75+i*.3,u=cl((t-a)/.3);if(u>0)taruh(liatBola(c),XB[i],Y+(1-u)*260+Math.abs(Math.sin(cl((t-a-.3)/.3)*Math.PI))*22,Z,1)});if(t>3.8){k.mulut='o';k.ly=5;k.kanan=[34,70,64];M.pikir(t,3.9,6.9,20,540,[-170,370],(()=>{const q=daunKecil();q.scale.setScalar(1.7);return q})(),1)}
  tx=teks(t,.35,3.7,['Cuma ada','tiga warna'],{f:142,y:365})+teks(t,3.9,6.95,['Kalau mau hijau?'],{f:128})}
 else if(t<14){taruh(liatBola(R),330,Y,Z-20,.8);const q=coba(t,7.6,K,B,H);uleni(k,t,8.1,-1);uleni(o,t,8.1,1);if(q>=1){M.kilau(t,10.45,0,Y,Z+20,2,12);k.mulut='besar';o.mulut='buka';if(t>10.7&&t<13){k.kiri=[-88,146,18];k.kanan=[88,146,18];o.kiri=[-58,128,24];o.kanan=[58,128,24];k.mata=o.mata=t>11.4&&t<12.8?'tawa':'biasa'}}
  tx=teks(t,7.3,10.3,['Kuning + biru…'],{f:140})+teks(t,10.5,13.95,['HIJAU!'],{f:220,c:'#5BE07A'})}
 else if(t<22){const d=t>=18,t0=d?18.2:14.3,q=d?coba(t,t0,R,B,U):coba(t,t0,R,K,J);taruh(liatBola(H),-330,Y,Z-20,.8);if(d)taruh(liatBola(J),330,Y,Z-20,.8);uleni(k,t,t0+.4,-1);uleni(o,t,t0+.4,1);if(q>=.99){M.kilau(t,t0+2.35,0,Y,Z+20,2,12);k.mulut='besar';o.mulut='buka'}
  tx=teks(t,14.2,16.5,['Merah + kuning…'],{f:132})+teks(t,16.7,17.95,['JINGGA!'],{f:200,c:'#FF9A3D'})+teks(t,18.1,20.4,['Merah + biru…'],{f:140})+teks(t,20.6,21.95,['UNGU!'],{f:220,c:'#C79BFF'})}
 else{const g=seg(t,22.5,25.2);taruh(bungaLiat(g*1.05,[R,K,B,H,J,U]),0,MJ,Z,1.35);[R,K,B].forEach((c,i)=>taruh(liatBola(c),-345+i*62,MJ+22*1.05,Z+50,.5));[J,U,H].forEach((c,i)=>taruh(liatBola(c),220+i*62,MJ+22*1.05,Z+50,.5));
  k.ly=-3;o.ly=-3;if(t<25){k.kanan=raih(k,[-60,MJ+100+g*120,Z-10]);o.kiri=raih(o,[60,MJ+100+g*120,Z-10])}else{const j=i=>Math.abs(Math.sin((t-25)*6.2+i))*11,w=t>26.4&&t<28.6?'tawa':'biasa';Object.assign(k,{mulut:'besar',mata:w,lompat:j(0),kiri:[-86,146,18],kanan:[80,146,18]});Object.assign(o,{mulut:'buka',mata:w,naik:j(1),kiri:[-56,128,24],kanan:[60,128,24]});M.kertas(t,25.75,0,560,22)}
  tx=teks(t,22.3,25.5,['Tiga warna…'],{f:156})+teks(t,25.7,30.5,['…jadi enam!'],{f:170,c:M.KUNING})}
 kubi(k,t);oyen(o,t);return{cam,tx}}};
