import * as M from './mesin.js';const{kubi,oyen,taruh,teks,seg,lerp,cl,puncak,semangka,HJ}=M;
const H=150,A=.33,D=225,S=1.75,ay=(u,f,g,k=3.2)=>u<0?f:Math.max(-A,Math.min(A,g+(f-g)*Math.exp(-u*k)*Math.cos(u*8)));
const jatuh=(u,f,g)=>u<0?f:u<.32?lerp(f,g,(u/.32)**2):g+(f-g)*.13*Math.abs(Math.sin((u-.32)*8))*Math.exp(-(u-.32)*4);
const miring=t=>t<7?jatuh(t-2.15,A,-A):t<14?ay(t-8.7,-A,-.17):t<22?ay(t-15.4,-.17,0,2.2):jatuh(t-26.05,0,A);
const di=(a,d,n)=>[d*Math.cos(a)-n*Math.sin(a),H+d*Math.sin(a)+n*Math.cos(a)];
export default{kode:'T12',judul:'Jungkat-jungkit',dur:30,latar:{jenis:'taman'},
bunyi:[['burung',.3,.13],['pop',.35,.16],['hop',1.45,.25],['tap',2.15,.5],['boing',2.3,.4],['tap',2.47,.35],['pop',3.4,.18],['meong',5.2,.13],['pop',7.35,.16],['wus',8,.16],['plek',8.7,.4],['derit',8.8,.25],['pop',10.6,.18],['pop',14.3,.16],['wus',14.8,.14],['plek',15.4,.4],['derit',15.5,.25],['derit',16.3,.14],['pop',17.6,.2],['lonceng',17.65,.28,1318],['lonceng',17.8,.28,1568],['lonceng',17.95,.28,2093],['meong',19.4,.12],['pop',22.3,.16],['ting',22.9,.24,1318],['ting',23.6,.24,1318],['hop',25.4,.25],['tap',26.05,.5],['boing',26.15,.4],['tap',26.4,.35],['pop',26.6,.2],['seru',26.7,.28],['meong',28.2,.13]],
adegan(t){let tx='';const cam=M.sudut(8,3220-8*(t%7),395),a=miring(t),nK=14-30*S,nO=14-18*S;
 taruh(M.kerucut(54,82,M.clay(0xf4602a,{r:.5}),0,-6,0),0,0,-6,2);const g=M.jungkat();const w=taruh(g,0,H,0,2);w.parent.rotation.z=a;
 const s3=t>=14&&t<22,s4=t>=22,im=s3&&t>17.5||s4&&t<25.4,kb=t>26.1;
 // Kubi
 const p=di(a,-D,nK+(puncak(t,2.4,3)*70)+(t<2.2&&t>.4?Math.abs(Math.sin(t*5))*5:0)),q1=t>8.7,q2=t>15.4,pel=[[-34,50,64],[34,50,64]];
 const k={x:p[0],y:p[1],z:14,s:S,hadap:.16,lx:5,ly:0,mulut:'senyum'};
 if(t<2.15)Object.assign(k,{lx:7,ly:4,kanan:[64,96,40]});else if(t<7)Object.assign(k,{lx:Math.sin(t*4)*4+3,ly:-6,mulut:t<5.4?'o':'miring',kiri:[-86,118+Math.sin(t*13)*10,20],kanan:[86,118-Math.sin(t*13)*10,20]});
 else if(t<14){k.kiri=q1?pel[0]:[-78,110,40];k.kanan=q1?pel[1]:[40,96,64];k.ly=q1?(t<9.6?-6:0):5;k.lx=q1&&t>9.6?7:-6;k.mulut=t<9.4?'o':t>10.6?'miring':'senyum';if(t>10.6)k.ly=-4}
 else{k.kiri=pel[0];k.kanan=pel[1];k.ly=t<15.4?8:0;k.lx=t<15.4?0:6;k.mulut=t<15.4?'o':im||kb?'besar':'senyum';if(im)k.mata=(t>18.6&&t<21)||(t>24&&t<25.2)?'tawa':'biasa';if(kb){k.mata=t>27.4&&t<29.4?'tawa':'biasa';k.ly=t<27.4?6:0}}
 const kg=kubi(k,t);kg.parent.rotation.z=a;
 // semangka di pangkuan dan di kepala
 if(t>7.95){const u=cl((t-7.95)/.75),e=di(a,-D,nK+45*S),x=lerp(-640,e[0],u),y=lerp(430,e[1],u)+Math.sin(Math.PI*u)*210,m=taruh(semangka(),x,y,14+78*S*u,1.85);m.rotation.z=u<1?-u*5:.3;m.rotation.x=.35}
 if(t>14.8){const u=cl((t-14.8)/.6),e=di(a,-D,nK+159*S+47),y=lerp(1050,e[1],u*u)+puncak(t,15.4,15.75)*26,m=taruh(semangka(),e[0],y,14,1.85);m.rotation.z=(1-u)*2+a+Math.sin(t*2.2)*.05;m.rotation.x=.4}
 // Oyen
 const uo=cl((t-1.45)/.7),e=di(a,D,nO),j=puncak(t,2.5,2.9)*10+(im?Math.abs(Math.sin(t*6))*0:0),o={s:S,z:14,hadap:-.16,lx:-6,ly:0,mulut:'biasa'};
 o.x=t<2.15?lerp(400,e[0],uo):e[0];o.y=t<2.15?lerp(4,e[1],uo)+Math.sin(Math.PI*uo)*150:e[1]+j;if(t<1.45)o.jalan=.6;
 if(t>=2.15&&t<7)Object.assign(o,{ly:7,mulut:t>3?'buka':'o',mata:t>5&&t<6.4?'tawa':'biasa'});else if(t>=7&&t<14)Object.assign(o,{ly:4,mulut:t>9.4?'biasa':'o'});else if(im)Object.assign(o,{mulut:'buka',mata:k.mata,kiri:[-62,140+Math.sin(t*8)*7,30],kanan:[62,140-Math.sin(t*8)*7,30]});else if(kb)Object.assign(o,{mulut:t<27.4?'o':'buka',ly:-7,mata:k.mata,kiri:[-66,112+Math.sin(t*13)*9,30],kanan:[66,112-Math.sin(t*13)*9,30]});else if(s4)o.mulut='o';
 const og=oyen(o,t);og.rotation.z=t>=2.15?a:0;
 // garis datar saat seimbang
 if(im){const z=s3?seg(t,17.5,18):1;for(let i=0;i<13;i++){const x=-468+i*78;if(Math.abs(x)<=500*z)taruh(M.tabung([M.V(-11,0,0),M.V(0,0,0),M.V(11,0,0)],2.6,M.clay(0xffffff),4),x,H-42,120,2)}M.kilau(t,17.55,-D,H+190,90,2.2,10);M.kilau(t,17.7,D,H+190,90,2.2,10);if(s4){M.kilau(t,22.9,-D,H+170,120,2);M.kilau(t,23.6,D,H+170,120,2)}}
 // Kubi Hijau ikut naik
 if(t>25.2){const sH=1.25,u=cl((t-25.4)/.65),f=di(a,-392,14-30*sH),h={s:sH,warna:HJ,z:40,hadap:.35,lx:6,ly:u<1?3:0,mulut:'besar',fase:1,mata:k.mata,kiri:[-70,128,20],kanan:[70,128,20]};h.x=lerp(-660,f[0],u);h.y=lerp(20,f[1],u)+Math.sin(Math.PI*u)*230;const hg=kubi(h,t);hg.parent.rotation.z=u<1?0:a}
 if(t<7)M.kilau(t,2.2,D+120,40,60,1.3);
 tx=teks(t,.35,3.2,['Oyen naik…'],{f:150})+teks(t,3.4,6.9,['Kubi…','melayang?!'])+teks(t,7.35,10.4,['Tambah satu','semangka…'])+teks(t,10.6,13.95,['…belum cukup'],{f:146})+teks(t,14.3,17.4,['Tambah','satu lagi…'])+teks(t,17.6,21.95,['Seimbang!'],{f:176,c:M.KUNING})+teks(t,22.3,25.5,['Kiri sama','dengan kanan'])+teks(t,26.6,30.5,['Eh… miring','lagi!'],{f:150,c:M.KUNING});
 return{cam,tx}}};
