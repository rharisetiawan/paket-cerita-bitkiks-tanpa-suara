import * as M from './mesin.js';const{kubi,oyen,taruh,raih,tangan,teks,seg,lerp,cl,puncak,balok,atap,lilin,campur,KN}=M;
const XM=20,BH=84,Y=i=>42+i*BH,TB=2.35;
const warna=g=>campur(KN,0xe23a3a,Math.round(cl(g)*8)/8);
const JX=[[-120,-1.2],[95,1.4],[-40,2.2],[190,-2],[60,3.1],[-190,1.9]];
const menara=(t,mode,n=5)=>{for(let i=0;i<=5;i++){const q=i<5?balok(i):atap();let x=XM+(i%2?5:-4),y=Y(i),z=0,r=(i%2?.03:-.03);
  if(mode==='jatuh'){const u=t-TB-(5-i)*.05;if(u>0){const[dx,rr]=JX[i],yy=Y(i)+60*u-1500*u*u,f=yy<42?1:0,g=(60+Math.sqrt(3600+6000*(Y(i)-42)))/3000,k=Math.min(1,u/g);x+=dx*k;y=f?42+Math.abs(Math.sin((u-g)*9))*26*Math.exp(-(u-g)*4):yy;z=k*(60+i*24);r+=k*Math.round(rr/1.5708)*1.5708*(1)+(f?0:Math.sin(u*9)*.2);if(i===5)r+=k*1.95-0*k}}
  if(mode==='diam'){const[dx,rr]=JX[i];x+=dx;y=42;z=60+i*24;r+=Math.round(rr/1.5708)*1.5708+(i===5?1.95:0)}
  if(mode==='bangun'){const[dx,rr]=JX[i],a=22.7+i*.48,u=seg(t,a,a+.42),r0=Math.round(rr/1.5708)*1.5708+(i===5?1.95:0);x=lerp(x+dx,x,u);y=lerp(42,Y(i),u)+Math.sin(Math.PI*u)*70;z=lerp(60+i*24,0,u);r+=r0*(1-u);M.kilau(t,a+.42,XM,Y(i),50,.9)}
  if(i===5&&mode==='satu')continue;const p=taruh(q,x,y,z,2);p.rotation.z=r}};
export default{kode:'T61',judul:'Balon di Perut',dur:30,latar:{dinding:0x7ec8c0,karpet:0xecbb47,tinggi:5.75},
bunyi:[['pop',.35,.16],['tap',1.1,.35],['ting',1.2,.24,1760],['hop',1.7,.18],['tap',2.3,.35],['tap',2.75,.5],['tap',2.86,.45],['tap',2.97,.5],['tap',3.1,.4],['tap',3.3,.4],['pop',2.7,.16],['balon',4.2,.35,1.7],['pop',4.4,.18],['uap',5.6,.25],['uap',6.3,.25],['pop',7.35,.16],['getar',7.4,1.8,.1],['uap',8.2,.2],['pop',9.6,.16],['napas',9.9,.4,1.6],['napas',12.1,.4,1.6],['pop',14.3,.16],['tiup',14.7,.45,1.4],['kempis',14.8,.2,1.3],['tiup',16.8,.45,1.4],['kempis',16.9,.2,1.3],['pop',17.9,.16],['tiup',18.9,.45,1.4],['kempis',19,.2,1.3],['pluk',20.1,.25],['lonceng',20.4,.24,1318],['lonceng',20.55,.24,1568],['pop',22.3,.16],['tap',23.12,.35],['tap',23.6,.35],['tap',24.08,.35],['tap',24.56,.35],['tap',25.04,.35],['tap',25.52,.35],['pop',25.7,.2],['lonceng',25.75,.28,1318],['lonceng',25.9,.28,1568],['lonceng',26.05,.28,2093],['meong',27.4,.13],['hop',28.2,.15]],
adegan(t){let tx='',cam=M.sudut(9,2880-9*(t%7),350);
 if(t<7){const g=seg(t,4.2,6),kena=t>TB,k={x:-285+g*22,s:2.05+g*.28,z:0,hadap:.36,lx:7,ly:t<1.3?8:3,mulut:'senyum',warna:warna(g),gembung:g};
  if(t<1.4){const u=seg(t,.2,1.05);k.kanan=raih(k,[XM-40,lerp(500,565,1-Math.abs(u-.5)),30]);const a=taruh(atap(),XM-4+0,lerp(620,Y(5),u),0,2)}else if(!kena)k.kanan=[66,120,40];
  if(kena&&g<=0){k.mulut='o';k.ly=-2;k.lx=5;k.kiri=[-68,122,30];k.kanan=[68,122,30]}if(g>0){k.mulut='cemberut';k.alis='marah';k.ly=t<5?-3:0;k.lx=t<5?5:2;k.hadap=lerp(.36,.16,g);k.kiri=[-98,70+Math.sin(t*30)*3*g,24];k.kanan=[98,70-Math.sin(t*30)*3*g,24];k.rot=Math.sin(t*34)*1.6*g}
  if(t<1.05){for(let i=0;i<5;i++)taruh(balok(i),XM+(i%2?5:-4),Y(i),0,2)}else menara(t,kena?'jatuh':'tegak');
  const j=t>1.6&&t<TB?Math.sin((t-1.6)*8)*18:0,b=puncak(t,2.05,2.6),o={x:300+j-b*105,s:2.1,z:10,hadap:-.2-b*.3,rot:-b*13,jalan:t>1.6&&t<2.4?.8:0,lx:t<1.6?-8:kena?-8:4,ly:kena?-3:2,mulut:kena?'o':'buka',mata:t>1.7&&t<2.2?'tawa':'biasa'};if(kena){o.kiri=[-44,112,40];o.kanan=[44,112,40]}else if(t>1.6){o.kiri=[-66,130,20];o.kanan=[66,130,20]}
  oyen(o,t);kubi(k,t);M.uap(t,5.4,7,k.x,470,20);M.kilau(t,1.1,XM,Y(5)+30,40,1.2);
  tx=teks(t,.35,2.3,['Satu lagi…'],{f:150})+teks(t,2.7,4.2,['Yah… roboh!'],{f:150})+teks(t,4.4,6.9,['Kubi marah!'],{f:156})}
 else if(t<22){const bl=[[14.7,16.1],[16.8,18.2],[18.9,20.3]],ex=t>=14,g=ex?1-bl.reduce((a,[p,q])=>a+seg(t,p,q),0)/3:1,hb=!ex&&t>9.8?(p=>p<1.7?seg(p,0,1.6):1-seg(p,1.7,2.15))((t-9.9)%2.2):0,ti=ex&&bl.some(([p,q])=>t>p&&t<q),sela=ex&&!ti&&t<18.9&&t>14.3;
  const k={x:-262+g*6,s:2.05+g*.28,z:0,hadap:.3,lx:6,ly:2,warna:warna(g),gembung:g+(sela?.12*Math.sin(t*4):0),kiri:[-70-g*28,70,24],kanan:[70+g*28,70,24]};
  if(!ex){const r=t<9.6?1:.35;k.alis='marah';k.mulut=t>10.2?'datar':'cemberut';k.rot=Math.sin(t*36)*1.7*r;k.gembung=1+.05*Math.sin(t*20)*r}else{k.alis=g>.5?'marah':undefined;k.mulut=ti?'o':g<.05?'senyum':'datar';k.mata=ti?'tutup':'biasa';if(g<.05){k.kiri=[-30,72,60];k.kanan=[30,72,60]}}
  const o={x:265,s:2.1,z:10,hadap:-.3,lx:-7,ly:3,mulut:'biasa'};menara(t,'diam');
  if(!ex){if(t>9.5){o.kiri=[-22,66,52];o.kanan=[22,66,52];o.sq=-.07*hb;o.mata=hb>.25?'tutup':'biasa';for(let i=0;i<8;i++){const f=(t*1.1+i/8)%1,rising=((t-9.9)%2.2)<1.6&&t>9.9;if(rising)taruh(M.bola(7*(1-f)+3,7*(1-f)+3,7*(1-f)+3,M.clay(0xdff4ff,{r:.4}),0,0,0),lerp(60,215,f),lerp(560+Math.sin(i*2)*70,285,f),lerp(180,130,f),1)}if(t>9.9)k.lx=8}else{o.mulut='o';o.kiri=[-46,110,42];o.kanan=[46,110,42]}M.uap(t,7,9.4,k.x,480,20)}
  else{const ap=t<20?1:1-seg(t,20,20.25);o.kiri=raih(o,[92,186,110]);const L=taruh(lilin(t,ap,ti?-.75-Math.sin(t*16)*.12:0),80,196,112,2);if(t>20.1)for(let i=0;i<4;i++){const f=(t-20.1)/1.5-i*.12;if(f>0&&f<1)taruh(M.bola(8+16*f,8+14*f,8,M.clay(0xffffff,{r:.9}),0,0,0),84+Math.sin(f*6+i)*14,325+f*150,110,1)}for(const[p,q]of bl)M.angin(t,p,q-.25,[-150,262,130],[70,320,130],46,9);if(g<.05){o.mulut='buka';o.mata=t>20.6&&t<21.7?'tawa':'biasa';M.kilau(t,20.4,k.x,300,120,2)}}
  kubi(k,t);oyen(o,t);
  tx=teks(t,7.35,9.4,['Mau meledak?'],{f:142})+teks(t,9.6,13.95,['Tarik napas','dulu…'])+teks(t,14.3,17.7,['Tiup pelan…'],{f:150})+teks(t,17.9,21.95,['…seperti','meniup lilin'])}
 else{const fin=t>25.6,j=i=>fin?Math.abs(Math.sin((t-25.6)*6.5+i))*11:0,ge=[0,1,2,3,4,5].map(i=>puncak(t,22.6+i*.48,23.2+i*.48)),k={x:-300,s:2.05,z:0,hadap:.36,lx:7,ly:fin?3:2,mulut:fin?'besar':'senyum',mata:fin&&t>26.6&&t<28.8?'tawa':'biasa',lompat:j(0)},o={x:320,s:2.1,z:10,hadap:-.36,lx:-7,ly:2,mulut:fin?'buka':'biasa',mata:k.mata,naik:j(1)};
  const a=ge[0]+ge[2]+ge[4],b=ge[1]+ge[3]+ge[5];if(!fin){k.kanan=[lerp(70,82,a),lerp(66,128,a),40];o.kiri=[-lerp(54,74,b),lerp(60,132,b),40];k.ly=o.ly=lerp(-3,8,seg(t,22.6,25.4))}else{k.kiri=[-70,126+Math.sin(t*8)*8,24];k.kanan=[70,126-Math.sin(t*8)*8,24];o.kiri=[-62,132,24];o.kanan=[62,132,24]}
  menara(t,'bangun');kubi(k,t);oyen(o,t);if(fin)M.kertas(t,25.65,XM,520,24);
  tx=teks(t,22.3,25.4,['Marah boleh…'],{f:146})+teks(t,25.7,30.5,['…merusak','jangan!'],{f:146,c:M.KUNING})}
 return{cam,tx}}};
