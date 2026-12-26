import * as M from './mesin.js';const{kubi,oyen,taruh,raih,teks,seg,lerp,cl,puncak,back,kotakMuka,LK,TGK,centang,tunjuk,panah,HJ}=M;
const GP=14,Z=130,lebar=LK.reduce((a,b)=>a+b)+4*GP;
const baris=o=>{let x=-lebar/2;const p=[];for(const i of o){p[i]=x+LK[i]/2;x+=LK[i]+GP}return p};
const tumpuk=o=>{let y=0;const p=[];for(const i of o){p[i]=y+TGK[i]/2;y+=TGK[i]}return p};
const R0=[2,4,0,3,1],R1=[1,2,0,4,3],ASAL=[4,2,3,0,1],URUT=[0,1,2,3,4],PA=baris(R0),PB=baris(R1),TA=tumpuk(ASAL),TU=tumpuk(URUT),PU=baris(URUT);
// langkah membandingkan dua-dua: [posisi kiri, tukar?]
const LGK=[[0,0],[1,1],[2,0],[3,1],[0,1]],T0=14.35,DL=1.5;const KEADAAN=[R1];for(const[p,s]of LGK){const o=[...KEADAAN.at(-1)];if(s)[o[p],o[p+1]]=[o[p+1],o[p]];KEADAAN.push(o)}
if(KEADAAN.at(-1).join()!=='0,1,2,3,4')throw Error('urutan salah '+KEADAAN.at(-1));
for(const[i,[p,s]]of LGK.entries()){const o=KEADAAN[i];if((LK[o[p]]<LK[o[p+1]])!==!!s)throw Error('langkah salah '+i)}
const JG=8.75;
export default{kode:'T18',judul:'Boneka Bertingkat',dur:30,latar:{dinding:0xf2a7a0,karpet:0x8fd0c8,tinggi:6.2},
bunyi:[['pop',.35,.16],['ting',1,.16,1046],['ting',1.25,.16,1318],['ting',1.5,.16,1175],['ting',1.75,.16,1568],['ting',2,.16,1397],['pop',3.8,.16],['tap',4.4,.45],['tap',4.95,.45],['tap',5.5,.45],['tap',6.05,.45],['tap',6.6,.45],['derit',7.2,.22],['derit',7.9,.26],['seru',8.2,.16],['tap',9.05,.6],['tap',9.15,.55],['tap',9.25,.6],['tap',9.38,.5],['tap',9.5,.45],['tap',9.7,.3],['pop',8.95,.2],['pop',11.2,.16],['meong',11.6,.12],
 ['ting',14.6,.18,880],['pop',14.95,.16],['ting',16.1,.18,880],['wus',16.55,.2],['tap',17.1,.4],['ting',17.6,.18,880],['pop',17.95,.16],['ting',19.1,.18,880],['wus',19.55,.2],['tap',20.1,.4],['ting',20.6,.18,880],['wus',21.05,.2],['tap',21.6,.4],
 ['pop',22.3,.16],['tap',22.95,.45],['tap',23.45,.42],['tap',23.95,.39],['tap',24.45,.36],['tap',24.95,.33],['hop',25.6,.25],['boing',26.35,.25],['pop',26.6,.2],['lonceng',26.7,.28,1318],['lonceng',26.85,.28,1568],['lonceng',27,.28,2093],['meong',28.2,.13]],
adegan(t){let tx='';const cam=M.sudut(9,3040-8*(t%7),370);
 const k={x:-265,s:2,z:-190,hadap:.2,lx:4,ly:-9,mulut:'senyum'},o={x:265,s:2,z:-190,hadap:-.2,lx:-4,ly:-8,mulut:'biasa'},kt=(i,x,y,r=0,mk='senyum',z=Z)=>{const p=taruh(kotakMuka(i,mk),x,y,z,2);p.parent.rotation.z=r;return p};
 if(t<11){const a=t<7?0:Math.sin((t-7)*5.2)*.045*(1+(t-7)*1.3)+(t>8.2?(t-8.2)*.18:0),jt=t>JG,mk=t>8.1&&t<10?'o':'senyum';
  ASAL.forEach((i,L)=>{const a0=3.9+L*.55,u=seg(t,a0,a0+.5),dx=(L%2?9:-8)*(L?1:0);if(!jt){const y=TA[i],ax=t<7?0:a*(.6+L*.12),X=dx+y*Math.sin(ax),Y=y*Math.cos(ax);kt(i,lerp(PA[i],X,u),lerp(TGK[i]/2,Y,u)+Math.sin(Math.PI*u)*150,-ax*1.1*u,mk,Z)}
   else{const f=t-JG,ax=a0?.099*(.6+L*.12)+.05:0,x0=dx+TA[i]*Math.sin(ax),y0=TA[i],h=TGK[i]/2,v=70,g=(v+Math.sqrt(v*v+2*2400*Math.max(0,y0-h)))/2400,w=cl(f/(g+.18)),nl=Math.round((PB[i]-x0)/170)||(PB[i]>x0?1:-1),y=f<g?y0+v*f-1200*f*f:h+Math.abs(Math.sin((f-g)*8))*24*Math.exp(-(f-g)*5),mt=i===0||L===0?0:nl>0?-1:1;kt(i,lerp(x0,PB[i],1-(1-w)**1.6),Math.max(h,y)+(w<1?Math.abs(Math.sin(w*Math.PI*2))*(LK[i]-TGK[i])*.32*Math.abs(mt):0),mt*Math.PI*2*w+(1-w)*-ax,mk,Z+(L%2?1:-1)*Math.sin(Math.PI*w)*70)}});
  if(t<3.7){k.lx=Math.sin(t*2.2)*8;o.lx=k.lx;k.kanan=[60,84,50]}else if(t<6.8){const L=cl(Math.floor((t-3.9)/.55),0,4),i=ASAL[L],u=seg(t,3.9+L*.55,4.4+L*.55);k.kanan=raih(k,[lerp(PA[i],0,u)-LK[i]*.3,lerp(TGK[i]/2,TA[i],u)+Math.sin(Math.PI*u)*150,Z-60]);k.ly=lerp(-8,8,L/4);k.lx=8;o.ly=k.ly;o.lx=-8;k.mulut='besar'}
  else if(!jt){k.lx=8;o.lx=-8;k.ly=o.ly=6;k.mulut=t<7.8?'senyum':'o';o.mulut=t<7.6?'biasa':'o';if(t>7.8){k.kanan=[86,110+Math.sin(t*14)*8,40];o.kiri=[-76,110+Math.sin(t*14+1)*8,40]}}
  else{const b=t<9.7;k.mata=o.mata=b?'rapat':'biasa';k.mulut=b?'o':'miring';o.mulut=b?'o':'biasa';k.kiri=[-62,124,34];k.kanan=[62,124,34];o.kiri=[-48,120,40];o.kanan=[48,120,40];k.lx=5;o.lx=-5;if(!b)k.ly=o.ly=-8}
  tx=teks(t,.35,3.6,['Lima kotak,','acak-acakan'])+teks(t,3.8,8.1,['Asal tumpuk…'],{f:146})+teks(t,8.95,10.95,['…bruk!'],{f:190})}
 else if(t<22){let P=PB,hop={},pr=null;if(t<14){k.ly=o.ly=t<12?-8:-4;o.mulut='buka';o.kiri=[-64,104+Math.sin(t*7)*7,50];k.lx=7;o.lx=-7;k.mulut='senyum';tx=teks(t,11.2,13.95,['Bandingkan','dua saja!'])}
  else{const n=cl(Math.floor((t-T0)/DL),0,4),v=t-T0-n*DL,[p,s]=LGK[n],A=baris(KEADAAN[n]),B=baris(KEADAAN[n+1]),u=s?seg(v,.6,1.2):0,i1=KEADAAN[n][p],i2=KEADAAN[n][p+1];P=A.map((x,i)=>lerp(x,B[i],u));if(s)hop[i1]=Math.sin(Math.PI*u)*(TGK[i2]+26);pr=[i1,i2];const x1=P[i1],x2=P[i2],mu=back(cl((v-.05)/.25))*cl((DL-.04-v)/.12);
   if(v<.62||!s)for(const i of pr)taruh(tunjuk(),P[i],TGK[i]+30+Math.abs(Math.sin(t*6))*10,Z+20,2.3*mu+.001);
   const mx=(A[i1]+A[i2])/2;if(!s&&v>.55)taruh(centang(),mx,34,Z+250,2.9*back(cl((v-.55)/.25))*cl((DL-.04-v)/.12)+.001);if(s&&v>.35){const w=2.1*back(cl((v-.35)/.25))*cl((DL-.04-v)/.12)+.001,q=panah(44);taruh(q,mx,66,Z+230,w*1.35);const r=panah(44,0x3d5ef0);r.rotation.z=Math.PI;taruh(r,mx,26,Z+230,w*1.35)}
   if(s)M.kilau(t,T0+n*DL+1.18,B[i2],TGK[i2],Z+40,1);k.lx=cl((mx+265)/45,-8,8);o.lx=cl((mx-265)/45,-8,8);k.mulut=s&&v>.6?'besar':'senyum';o.mulut=s&&v>.6?'buka':'biasa';if(s&&v>.55&&v<1.25){if(mx<60)k.kanan=raih(k,[P[i1],TGK[i1]+hop[i1]+6,Z-40]);else o.kiri=raih(o,[P[i1]+20,TGK[i1]+hop[i1]+6,Z-40])}
   for(let i=0;i<5;i++){const[q,z]=LGK[i],a=T0+i*DL;tx+=z?teks(t,a+.4,a+DL-.03,['Tukar!'],{f:176,c:M.KUNING}):teks(t,a+.4,a+DL-.03,['Sudah pas'],{f:150})}if(n===0&&v<.4)tx+=''}
  for(let i=0;i<5;i++)kt(i,P[i],TGK[i]/2+(hop[i]||0),0,pr&&pr.includes(i)&&(hop[i]||0)>5?'o':'senyum',Z+((hop[i]||0)>5?18:0))}
 else{const fin=t>26.5,gy=puncak(t,26.38,26.8)*.05;for(const i of URUT){const a0=22.45+i*.5,u=seg(t,a0,a0+.5);kt(i,lerp(PU[i],0,u),lerp(TGK[i]/2,TU[i],u)*(1-gy*.6)+Math.sin(Math.PI*u)*120,0,'senyum',Z);M.kilau(t,a0+.5,0,TU[i]+TGK[i]/2,Z+40,.8+LK[i]/260,6)}
  if(!fin){const n=cl(Math.floor((t-22.45)/.5),0,4),i=n,u=seg(t,22.45+n*.5,22.95+n*.5),x=lerp(PU[i],0,u),y=lerp(TGK[i]/2,TU[i],u)+Math.sin(Math.PI*u)*120;if(t<24.95){if(PU[i]<40)k.kanan=raih(k,[x-LK[i]*.3,y+20,Z-60]);else o.kiri=raih(o,[x+LK[i]*.3,y+20,Z-60])}k.lx=7;o.lx=-7;k.ly=o.ly=lerp(-8,6,n/4)}
  const top=386*(1-gy*.6);if(t>25.4){const u=cl((t-25.6)/.75),h={s:1.15,z:Z,warna:HJ,fase:1,x:lerp(-640,0,u),y:lerp(120,top-12,u)+Math.sin(Math.PI*u)*170,hadap:.3*(1-u),mulut:'besar',mata:t>27.6&&t<29.4?'tawa':'biasa',kiri:[-72,128+Math.sin(t*8)*8,20],kanan:[72,128-Math.sin(t*8)*8,20]};kubi(h,t);M.kilau(t,26.4,0,top+90,Z,2.6,12)}
  if(fin){const j=i=>Math.abs(Math.sin((t-26.5)*6.4+i))*10;Object.assign(k,{lompat:j(0),mulut:'besar',lx:7,ly:7,mata:t>27.6&&t<29.4?'tawa':'biasa',kiri:[-70,126,24],kanan:[70,126,24]});Object.assign(o,{naik:j(1),mulut:'buka',lx:-7,ly:7,mata:k.mata,kiri:[-62,130,24],kanan:[62,130,24]});M.kertas(t,26.55,0,560,24)}
  tx=teks(t,22.3,25.4,['Besar ke kecil…'],{f:136})+teks(t,26.6,30.5,['…sekarang','kokoh!'],{f:146,c:M.KUNING,y:330})}
 kubi(k,t);oyen(o,t);return{cam,tx}}};
