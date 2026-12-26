import * as M from './mesin.js';const{kubi,oyen,taruh,raih,tangan,meja,teks,seg,lerp,cl,puncak,bumi,stikerKubi,senter,sinar,topiTidur,dudukan,campur}=M;
const jendela=()=>{const r=M.clay(0xf4ece0,{r:.7}),K=(w,h,d,x,y,z,c=r)=>M.bentuk(s=>{s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.closePath()},d,c,2).translateX(x).translateY(y).translateZ(z);
 taruh(M.G(K(172,150,6,0,0,0),K(154,132,5,0,0,5,M.clay(0x24336e,{r:.6})),K(188,12,20,0,-80,2)),-215,560,-590,2);taruh(M.bulan(),-250,585,-560,1.7);for(const[x,y,s]of[[-130,640,.5],[-120,520,.38],[-330,480,.42]]){const b=M.bintang();b.scale.setScalar(s*.6);taruh(b,x,y,-560,2)}};
const malam=(k,h=0)=>({kunci:lerp(1,.4,k)+h,kubah:lerp(1,.62,k)+h,warna:[lerp(1,.66,k),lerp(.955,.74,k),lerp(.88,1,k)]});
const bola=(t,x,y,z,r,put,mode)=>{const q=bumi(r/2,put),f=((put+.5)%(2*Math.PI)),sudut=put+0;taruh(q,x,y,z,2);const s=stikerKubi(mode<.5,mode>=.5);s.scale.setScalar(r/2/62*.9);const g=M.G(s);s.position.set(0,r/2*.04,r/2+3);q.putar.add(g);return q};
export default{kode:'T39',judul:'Senter Jadi Matahari',dur:30,latar:{dinding:0x8f8fd8,karpet:0x8fd0c8,jendela:false,bingkai:false},
bunyi:[['jangkrik',.1,.12],['pop',.35,.16],['pop',3.4,.16],['pop',3.7,.25],['jangkrik',2.8,.1],['dengkur',4.4,.2],['dengkur',5.7,.2],['pop',7.35,.16],['klik',8.6,.5],['ting',8.65,.26,1568],['pop',10.7,.16],['tap',11.2,.3],['ting',11.3,.24,2093],['pop',14.3,.16],['dengkur',14.5,.22],['wus',15.6,.12],['putar',15.6,.22,3.4],['pop',18.2,.18],['lonceng',18.5,.28,1318],['lonceng',18.65,.28,1760],['burung',19.2,.16],['pop',22.3,.16],['wus',22.6,.14],['wus',23.3,.14],['wus',24,.14],['klik',25.3,.45],['pluk',25.5,.25],['pop',25.9,.18],['jangkrik',25.6,.1],['dengkur',26.6,.28],['dengkur',28.2,.28]],
adegan(t){let tx='',cam,L=malam(1);
 if(t<7){cam=M.sudut(8,2700-14*t,380);jendela();const b=t>3.5;kubi({x:150,s:2.35,z:0,hadap:t<3?-.45:-.2,lx:t<3?-7:-6,ly:t<3?7:9,mulut:t<3?'datar':t<5?'o':'miring',pakai:topiTidur(),kiri:b?[-30,72,64]:undefined,rot:Math.sin(t*1.5)*1.5},t);
  const s=M.G(M.matahari(t*.3,{tidur:1}));s.scale.setScalar(.72);M.pikir(t,3.6,6.95,235,695,[190,540],s,.82);if(t>3.95)M.zet(t,3.3,6.6,265,700,40,0x3d5ef0);
  tx=teks(t,.35,3.2,['Malam hari…'],{f:150})+teks(t,3.4,6.9,['Mataharinya tidur?'],{f:122,y:345})}
 else if(t<14){cam=M.sudut(8,2960-12*(t-7),340);const on=t>8.6,G=[-50,310,40];L=malam(1,on?.05:0);taruh(meja(470,72,250,0xc98a4e),G[0],0,40);taruh(dudukan(),G[0],G[1]-48+0,G[2],1.55);
  const o={x:362,s:2.05,z:-10,hadap:-.42,lx:-7,ly:1,mulut:on?'buka':'biasa'},sx=172+Math.sin(t*3)*3,sy=306;o.kiri=raih(o,[sx+44,sy-4,72]);const k={x:-365,s:2.05,z:0,hadap:.42,lx:7,ly:3,mulut:on?'o':'senyum',pakai:topiTidur()};
  const st=t>11.2,u=seg(t,10.7,11.2)*(1-seg(t,11.4,11.9));k.kanan=u>0?raih(k,[lerp(-270,-125,u),lerp(200,325,u),lerp(60,165,u)]):[70,70,40];
  const q=bumi(56,-.55,on?[1,.12,.42]:[-.3,.2,-1]);taruh(q,...G,2);if(st){const s=stikerKubi(true,false);s.scale.setScalar(.8*M.back(cl((t-11.2)/.25))+.001);s.position.set(0,4,58);q.putar.add(s);M.kilau(t,11.25,-110,325,165,.8)}
  const S=taruh(senter(on),sx,sy,72,1.5);S.parent.rotation.z=Math.PI/2+.08;if(on)sinar([sx-58,sy-4,-40],[G[0]+12,G[1],-40],32,103,.22+.02*Math.sin(t*9));kubi(k,t);oyen(o,t);M.kilau(t,8.65,sx-70,sy,110,1.2);
  tx=teks(t,7.35,10.5,['Senter jadi','matahari…'])+teks(t,10.7,13.95,['…bola jadi Bumi'],{f:146})}
 else if(t<22){cam=M.sudut(4,2560-10*(t-14),420);const put=lerp(-1.0,.72,seg(t,15.5,19)),lt=t>17.75,q=bumi(135,put,[1,.12,.3]),s=stikerKubi(!lt,lt),j=lt?Math.abs(Math.sin((t-17.8)*6))*5:0;s.scale.set(1.75,1.75-(lt?0:.12),1.75);s.position.set(0,2+j,146);taruh(q,0,400,0,2);q.putar.add(s);L={kunci:.32,kubah:.55,warna:[.66,.74,1]};
  sinar([660,412,-250],[30,400,-250],100,262,.24);const mt=M.G(M.matahari(t));mt.scale.setScalar(1.25);taruh(mt,485,410,40,2);
  const A=put,wx=Math.sin(A)*292*.98,wz=Math.cos(A)*292;if(!lt)M.zet(t,14.1,17.7,wx+20,470,wz*.9);M.kilau(t,17.8,wx,410,wz+30,1.5);
  const lab=(x,s,c,a)=>`<g transform="translate(${x} 0)">${teks(t,a,21.95,[s],{f:92,y:1480,c,r:0})}</g>`;
  tx=teks(t,14.3,17.6,['Bumi berputar…'],{f:146})+teks(t,17.9,21.95,['Yang gelap','jadi terang!'],{c:M.KUNING})+lab(-255,'malam','#BFD0FF',14.6)+lab(230,'siang',M.KUNING,14.8)}
 else{cam=M.sudut(8,2700-10*(t-22),365);jendela();const mt=t>25.3,u=seg(t,22.5,25),pus=t>24.2&&t<25.5,tr=seg(t,25.4,25.9);L=malam(1,mt?-.06:.04);
  const k={x:-120,s:2.2,z:0,y:0,hadap:u*Math.PI*6+(pus?Math.sin(t*9)*.12:0),pakai:topiTidur(),mulut:mt?'senyum':pus?'miring':'besar',lx:0,ly:0,kiri:[-92,96,10],kanan:[92,96,10],jalan:t<25&&t>22.5?.7:0,rot:pus?Math.sin(t*10)*7:0};
  if(pus)k.mata='rapat';if(mt){k.mata='tutup';k.mulut=(t%1.6)<.8?'o':'datar';k.hadap=.1;k.kiri=[-40,60,60];k.kanan=[40,60,60];k.sq=.03*Math.sin(t*2.2)}
  const kg=kubi(k,t);if(tr>0){kg.parent.rotation.z=tr*1.15;kg.parent.position.x=lerp(-1.2,.35,tr);kg.parent.position.y=lerp(0,.95,tr);
   taruh(M.G(M.bola(92,32,50,M.clay(0xfff4e2,{r:.9,b:1.6}),0,0,0,1.6)),-255,58,-10,2)}
  if(mt)M.zet(t,26,30.5,-185,395,90);
  const o={x:322,s:2.05,z:-10,hadap:-.42,lx:-7,ly:mt?-5:2,mulut:mt?'biasa':'buka'};if(mt){o.kiri=[-30,92,54];o.kanan=[30,92,54]}else{o.kiri=raih(o,[196,238,96]);const S=taruh(senter(t<25.3),150,242,98,1.4);S.parent.rotation.z=Math.PI/2-.05;sinar([96,240,98],[-60,235,40],30,130,.2)}oyen(o,t);
  tx=teks(t,22.3,25.4,['Matahari','tidak tidur…'])+teks(t,25.9,30.5,['…kita yang tidur!'],{f:130,c:M.KUNING})}
 return{cam,tx,cahaya:L}}};
