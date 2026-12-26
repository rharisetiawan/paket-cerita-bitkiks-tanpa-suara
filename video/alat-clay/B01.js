import * as M from './mesin.js';const{kubi,oyen,taruh,raih,teks,seg,lerp,cl,back,domino,loncengMeja}=M;
const W=[0xe0394f,0xffc83d,0x35b877,0x3d5ef0,0xf4602a],N=9,D=64,X0=-330,Z=190,H=104,TB=16,HL=5,DT=.17,XL=X0+N*D+8; // HL: domino yang hilang
const xi=i=>X0+i*D;
// sudut jatuh: tiap domino berhenti di punggung tetangganya
const dalam=(a,j,b)=>{const px=xi(j)+TB/2-(xi(j-1)+TB/2);for(let r=H*.15;r<=H;r+=3){const x=Math.sin(a)*r-px,y=Math.cos(a)*r,u=x*Math.cos(b)-y*Math.sin(b),v=x*Math.sin(b)+y*Math.cos(b);if(u>-TB&&u<0&&v>0&&v<H)return true}return false};
function sudut(f,ada){const S=Array(N).fill(0);let hid=true,mulai=[];for(let i=0;i<N;i++){hid=hid&&ada[i];mulai[i]=hid?i*DT:1e9}
 for(let i=N-1;i>=0;i--){const u=cl((f-mulai[i])/.42);let a=u*u*Math.PI/2;if(i===N-1)a=Math.min(a,.42);else if(ada[i+1]){let c=0;while(c<a&&!dalam(c+.015,i+1,S[i+1]))c+=.015;a=Math.min(a,c)}S[i]=Math.max(0,a)}return S}
const T1=4.6,T2=23.2,kena=T2+(N-1)*DT+.3;
export default{kode:'B01',judul:'Domino Berbaris',dur:30,latar:{dinding:0x8fc7ea,karpet:0xf6d98a,tinggi:5.7},
bunyi:[['pop',.35,.16],['tap',.9,.3,1.2],['tap',1.3,.3,1.3],['tap',1.7,.3,1.4],['ting',2.3,.16,1568],['pop',3.7,.16],['wus',4.45,.16],...[0,1,2,3,4].map(i=>['tap',T1+i*DT+.2,.5,1+i*.08]),['seru',7.5,.2],['pop',7.4,.16],['meong',8.6,.13],['pop',10.8,.16],['ting',11.5,.13,880],['ting',12.1,.13,988],['ting',12.7,.13,1046],['pop',14.3,.18],['lonceng',14.4,.2,1568],['tap',16.6,.5,1.4],['pop',18.4,.16],...[0,1,2,3,4].map(i=>['pluk',18.8+i*.3,.18]),['pop',22.3,.16],['wus',23.05,.16],...[...Array(N)].map((_,i)=>['tap',T2+i*DT+.2,.5,1+i*.08]),['lonceng',kena,.5,1318],['lonceng',kena+.35,.35,1318],['lonceng',kena+.7,.25,1318],['pop',25.4,.2],['lonceng',25.5,.24,1760],['meong',27.6,.13]],
adegan(t){let tx='';const cam=M.sudut(9,2620-9*(t%7),365),k={x:-215,s:2.15,z:-60,hadap:.1,lx:6,ly:-7,mulut:'senyum',kiri:[-84,52,24]},o={x:205,s:2.05,z:-60,hadap:-.15,lx:-5,ly:-7,mulut:'biasa'};
 const ada=Array(N).fill(true);let S=Array(N).fill(0),ay=0,naik=0;
 if(t<18.6)ada[HL]=t>=16.6;
 if(t<14){S=sudut(t-T1,ada.map((a,i)=>a&&i!==HL));}
 else if(t<22)S=sudut(99,ada.map((_,i)=>i<HL)).map((a,i)=>a*(1-seg(t,18.75+(HL-1-i)*.3,19.1+(HL-1-i)*.3)));
 else{S=sudut(t-T2,ada);if(t>kena)ay=.55*Math.sin((t-kena)*11)*Math.exp(-(t-kena)*.9)}
 for(let i=0;i<N;i++){if(!ada[i]&&!(t>14.9&&i===HL))continue;let y=0,x=xi(i),z=Z;if(i===HL&&t<16.6){const u=seg(t,15.6,16.6);x=lerp(xi(i)-60,xi(i),u);y=lerp(250,0,u*u);z=lerp(110,Z,u);if(t<15.6)y=250}
  const q=domino(W[i%5]),g=M.G(q);q.position.x=-TB/2;g.rotation.z=-S[i];const w=taruh(g,x+TB/2,y,z,1)}
 taruh(loncengMeja(ay),XL+30,0,Z-6,1.1);
 if(t<7){if(t<3.6){k.lx=Math.sin(t*2)*7;o.lx=-k.lx;o.mulut=t>1.5?'buka':'biasa';tx=teks(t,.35,3.5,['Domino, bunyikan','loncengnya!'],{f:116})}
  else{const u=seg(t,3.9,4.4),d=seg(t,4.4,4.65);k.kiri=raih(k,[lerp(-440,xi(0)-26+d*30,u),lerp(150,104,u),lerp(40,Z,u)]);k.lx=lerp(-7,7,seg(t,4.6,5.6));o.lx=-7;k.mulut=t>5.6?'o':'besar';o.mulut=t>5.6?'o':'biasa';tx=teks(t,3.7,6.95,['Dorong satu…'],{f:150})}}
 else if(t<14){k.mulut=t<10.7?'o':'miring';o.mulut=t<10.7?'o':'biasa';k.lx=3;o.lx=-3;if(t>7.4&&t<10.7){k.alis='cemas';o.alis='cemas'}else{k.lx=lerp(-8,7,seg(t,11.2,13.2));o.lx=k.lx-3;k.kanan=[30,88,64]}
  tx=teks(t,7.4,10.6,['Lho… berhenti?'],{f:140})+teks(t,10.8,13.95,['Cari yang','terlewat'],{f:134,y:365})}
 else if(t<22){const p=15.6;if(t<14.95){o.kiri=raih(o,[xi(HL)+20,150,Z-10]);o.mulut='buka';k.mulut='o'}else if(t<16.75){const u=seg(t,15.6,16.6);k.kanan=raih(k,[lerp(xi(HL)-60,xi(HL),u)-14,lerp(250,0,u*u)+100,lerp(110,Z,u)-26]);k.mulut='senyum';k.ly=lerp(6,-7,u)}else{k.mulut='besar'}
  if(t<15.6)M.kilau(t,14.35,xi(HL),60,Z,1.6,10);M.kilau(t,16.6,xi(HL),100,Z,1.3,8);
  if(t>18.6&&t<20.6){const j=HL-1-cl(Math.floor((t-18.7)/.3),0,4);k.kiri=raih(k,[xi(j)-24,120,Z-20]);k.lx=-4}
  tx=teks(t,14.3,18.2,['Di sini','kurang satu!'],{f:134,y:365,c:M.KUNING})+teks(t,18.4,21.95,['Berdiri lagi,','semuanya!'],{f:132,y:365})}
 else{const u=seg(t,22.5,22.95),d=seg(t,22.95,23.25);if(t<24.3){k.kiri=raih(k,[lerp(-440,xi(0)-26+d*30,u),lerp(150,104,u),lerp(40,Z,u)]);k.lx=lerp(-7,8,seg(t,23.2,24.6));o.lx=lerp(-8,5,seg(t,23.2,24.6));tx=teks(t,22.3,25.2,['Coba lagi…'],{f:160})}
  if(t>=24.3){k.lx=8;o.lx=5;k.mulut='o';tx=teks(t,22.3,25.2,['Coba lagi…'],{f:160})}
  if(t>kena){const j=i=>Math.abs(Math.sin((t-kena)*6.2+i))*13;Object.assign(k,{mulut:'besar',mata:t>26.2&&t<28.6?'tawa':'biasa',ly:0,lompat:j(0),kiri:[-86,150,18],kanan:[86,148,18]});Object.assign(o,{mulut:'buka',mata:k.mata,ly:0,naik:j(1),kiri:[-60,130,24],kanan:[60,130,24]});M.kertas(t,kena+.1,120,520,26);M.kilau(t,kena,XL+50,130,Z,2.2,12)}
  tx+=teks(t,25.4,30.5,['Urutannya lengkap,','TING!'],{f:128,c:M.KUNING})}
 kubi(k,t);oyen(o,t);return{cam,tx}}};
