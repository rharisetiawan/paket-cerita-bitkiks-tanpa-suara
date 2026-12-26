import * as M from './mesin.js';const{T,V,kubi,oyen,taruh,raih,tangan,teks,seg,lerp,cl,boneka,parasut,kain,panah,mesh,clay}=M;
const PZ=110,B=(x,y,o={})=>{const g=M.G(boneka(o.mk||'biasa'));if(o.p)g.add(parasut(o.p,o.t));if(o.r){g.rotation.z=o.r}taruh(g,x,y,o.z??PZ,o.s||1.5)};
// lempar polos: naik cepat lalu jatuh cepat
const G0=2300,polos=(f,y0,yp)=>{const v=Math.sqrt(2*G0*(yp-y0)),y=y0+v*f-G0*f*f/2;return y};
const jatuhPolos=(f,y0,yp)=>{const v=Math.sqrt(2*G0*(yp-y0));return(v+Math.sqrt(v*v+2*G0*y0))/G0};
const YT=230,YP=680,YQ=512,YR=555,DP=jatuhPolos(0,YT,YP);
const melayang=(f,y0,yp,la)=>{const v=Math.sqrt(2*G0*(yp-y0)),n=v/G0;return f<n?y0+v*f-G0*f*f/2:Math.max(0,yp-(f-n)*la*(1-Math.exp(-(f-n)*4)))};const puncakT=Math.sqrt(2*(YP-YT)/G0);
export default{kode:'B04',judul:'Boneka Berparasut',dur:30,latar:{jenis:'taman'},
bunyi:[['burung',.2,.11],['pop',.35,.16],['wus',2,.25],['tap',2+DP,.8,.7],['seru',2+DP+.1,.14],['pop',3.8,.16],['wus',4.6,.25],['tap',4.6+DP,.8,.7],['meong',5.8,.12],['pop',7.35,.16],['ting',7.8,.2,1568],['kepak',9.2,.12],['pluk',10.4,.22],['pluk',10.8,.22],['pop',11,.18],['wus',14.9,.25],['kepak',15.6,.18],['pop',15.5,.16],['angin',0,0]].filter(e=>e[0]!=='angin').concat([['pop',18.4,.16],['tiup',16.2,.12,2],['pluk',20.75,.2],['pop',22.3,.16],['wus',23.6,.28],['tap',23.6+jatuhPolos(0,YT-40,YR),.8,.7],['kepak',24.3,.16],['pop',25.6,.18],['boing',27.7,.18],['lonceng',27.8,.22,1568],['lonceng',27.95,.22,2093],['meong',28.4,.14]]),
adegan(t){let tx='';const cam=M.sudut(5,2620-7*(t%7),400),k={x:-190,s:2.15,z:0,hadap:.12,lx:4,ly:0,mulut:'senyum',kiri:[-86,50,20]},o={x:245,s:2,z:-40,hadap:-.2,lx:-6,ly:0,mulut:'biasa'};
 const X=35,peg=()=>raih(k,[X-6,YT-16,PZ-20]),lihat=y=>{k.ly=cl((y-250)/40,-9,11);o.ly=cl((y-250)/40,-9,11)};
 if(t<7){const L=t<3.9?2:4.6,f=t-L,y=f<0?YT+lerp(0,-30,seg(t,L-.35,L-.05)):Math.max(0,polos(f,YT,YP)),da=f>DP;if(f<0||f<.1)k.kanan=f<0?raih(k,[X-6,y-16,PZ-20]):[70,150,40];else k.kanan=[84,130,30];if(t>3.6&&t<4.1){const u=seg(t,3.6,4.1);B(X,lerp(0,YT,u));k.kanan=raih(k,[X-6,lerp(20,YT-16,u),PZ-20]);k.ly=-4}else B(X,y,{mk:f>.25?'rapat':'biasa',r:da?0:f>0?Math.sin(f*7)*.25:0,s:1.5});
  if(t<=3.6||t>=4.1)lihat(y);if(da){k.mulut='o';o.mulut='o';for(let i=0;i<8;i++){const e=(f-DP)/.45;if(e<1){const a=i*.785;taruh(M.bola(9*(1-e)+.1,7*(1-e)+.1,8*(1-e)+.1,clay(0xf4ead6),0,0,0),X+Math.cos(a)*(30+80*e),12+18*e,PZ+Math.sin(a)*60*e,1.4)}}}else if(f>0){k.mulut='besar'}
  tx=teks(t,.35,3.6,['Lempar ke atas…'],{f:136})+teks(t,3.8,6.95,['Jatuhnya cepat!'],{f:138})}
 else if(t<14){const u=seg(t,8.6,9.6),p=seg(t,10.3,11);const y=YT-30;k.kanan=raih(k,[X-6,y-16,PZ-20]);k.ly=2;
  if(t<10.3){const q=kain();q.rotation.z=Math.sin(t*4)*.08;q.rotation.y=Math.sin(t*3)*.25;taruh(q,lerp(520,X+128,u),lerp(150,y-60,u),PZ+20,1.2);o.kiri=raih(o,[lerp(520,X+150,u),lerp(110,y-100,u),PZ]);B(X,y)}else{B(X,y,{p:lerp(.05,.55,M.back(p)),t});M.kilau(t,10.95,X,y+230,PZ+30,2,12);if(t>11){k.mulut='besar';o.mulut='buka'}}
  if(t<8.4){k.mulut='o';k.ly=6}tx=teks(t,7.35,10.7,['Kalau diberi','kain?'],{f:146,y:370})+teks(t,11,13.95,['Jadi parasut!'],{f:156,c:M.KUNING})}
 else if(t<22){const L=14.9,f=t-L,la=96,y=f<0?YT-30:melayang(f,YT-30,YQ,la),b=f<0?.35:lerp(.15,1,seg(f,.45,.95)),dar=y<=1,a=f<.6||dar?0:Math.sin((f-.6)*2.4);const x=X+(f>.6?Math.sin((Math.min(f,5.9)-.6)*2.4)*34:0);if(f<0)k.kanan=raih(k,[X-6,y-16,PZ-20]);else{k.kanan=f<.5?[84,140,30]:[90,70,20]}B(x,y,{p:b,r:-a*.13,t});lihat(y+80);if(f>.5){k.mulut='senyum';o.mulut='buka'}
  if(t>18.3&&t<21.3)for(let i=0;i<4;i++){const q=(t*.9+i/4)%1,g=panah(40,0xffffff);g.rotation.z=Math.PI/2;taruh(g,x+(i-1.5)*62,y+60+q*70,PZ-30,1.5*Math.sin(Math.PI*q)+.01)}
  tx=teks(t,14.2,15.35,['Hop!'],{f:200})+teks(t,15.5,18.2,['Pelan… pelan…'],{f:146})+teks(t,18.4,21.95,['Udara','menahan kainnya'],{f:128,c:M.KUNING})}
 else{const L=23.6,f=t-L,XA=-35,XB=120,yA=f<0?YT-40:Math.max(0,polos(f,YT-40,YR)),la=46;let yB=f<0?YT-40:melayang(f,YT-40,YR,la),xB=f<0?XB:lerp(XB,245,seg(f,1,4)),zB=lerp(PZ,-10,seg(f,1,4));const ky=2*204;const d=yB<=ky&&f>1;if(d){yB=ky;}
  if(f<0){k.kanan=raih(k,[XA+10,YT-56,PZ-20]);o.kiri=raih(o,[XB+20,YT-56,PZ-20])}else{k.kanan=f<.5?[80,140,30]:[86,64,20];o.kiri=f<.5?[-58,140,30]:[-54,58,32]}
  B(XA,yA,{mk:f>.25?'rapat':'biasa'});B(xB,yB,{p:f<0?.35:lerp(.15,1,seg(f,.45,.95))*(d?1-.45*seg(t,27.8,28.3):1),r:f<.6||d?0:-Math.sin((f-.6)*2.4)*.12,t,z:zB,s:1.2});lihat(t<25.6?yA+200:yB);k.lx=6;o.lx=t<25.6?-6:0;if(f>.4){k.mulut='besar';o.mulut=t<27.6?'o':'buka'}if(d){o.ly=11;o.lx=0;o.sq=.05*Math.exp(-(t-27.6)*5);k.mata=t>28.2&&t<29.6?'tawa':'biasa';k.lompat=Math.abs(Math.sin((t-27.6)*6.2))*11;k.kiri=[-88,146,18];k.kanan=[86,146,18];M.kilau(t,27.75,245,440,20,2,12)}
  tx=teks(t,22.3,25.4,['Siapa turun','duluan?'],{f:140,y:350})+teks(t,25.6,30.5,['Yang berparasut','lebih pelan!'],{f:124,c:M.KUNING})}
 kubi(k,t);oyen(o,t);return{cam,tx}}};
