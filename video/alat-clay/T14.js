import * as M from './mesin.js';const{kubi,oyen,taruh,raih,meja,teks,seg,lerp,cl,puncak,gelasJus,jusAlir,HJ}=M;
const S=1.6,MJ=110,ZG=95,RP=40,HP=72,RT=21,HT=150,L=34,LT=123; // 34*40^2 = 123*21^2 : isinya benar-benar sama
const pendek=(x,isi)=>taruh(gelasJus(RP,HP,isi),x,MJ,ZG,S),tinggi=(x,isi)=>taruh(gelasJus(RT,HT,isi),x,MJ,ZG,S);
const alas=(lip,th,r,h)=>{const sx=th>=0?-r:r;return[lip[0]-(sx*Math.cos(th)-h*Math.sin(th))*S,lip[1]-(sx*Math.sin(th)+h*Math.cos(th))*S]};
const miring=(p,th,r,h,isi,alir)=>{const g=M.G(gelasJus(r,h,isi,alir?(th>=0?-1:1):0));g.rotation.z=th;taruh(g,p[0],p[1],ZG,S)};
const garis=(t,a,b,x0,x1)=>{if(t<a||t>b)return;const k=cl((t-a)/.3)*cl((b-t)/.2),y=MJ+(L+3)*S,m=M.clay(0xe0394f,{r:.5}),c=(x0+x1)/2,w=(x1-x0)/2*k;if(w>4)for(let i=0;i<9;i++){const x=c-w+2*w*(i+.5)/9;taruh(M.tabung([M.V(-w/14,0,0),M.V(0,0,0),M.V(w/14,0,0)],5.5,m,4),x,y,ZG+80,1)}};
export default{kode:'T14',judul:'Dua Gelas',dur:30,latar:{dinding:0x8cc3dc,karpet:0xf0a45a,tinggi:5.75},
bunyi:[['pop',.35,.16],['tap',1.1,.3],['tap',1.6,.3],['ting',2.6,.3,1318],['pop',3.6,.16],['lonceng',4.4,.22,1046],['lonceng',4.55,.22,1318],['pop',7.35,.16],['wus',7.5,.14],['tuang',8.5,.6,2.1],['tap',11.35,.4],['pop',11.4,.2],['seru',11.7,.25],['pop',14.3,.16],['wus',14.7,.14],['tuang',16,.6,2.4],['tap',18.95,.35],['pop',19.2,.16],['ting',19.6,.32,1318],['seru',20.1,.22],['pop',22.3,.16],['ting',23.55,.45,1760],['ting',23.6,.3,2217],['pop',25.6,.18],['lonceng',25.7,.26,1318],['lonceng',25.85,.26,1568],['ting',27.2,.4,1760],['hop',27.3,.2],['meong',27.9,.13]],
adegan(t){let tx='';const cam=M.sudut(17,2830-10*(t%7),345);taruh(meja(560,MJ,300,0xf0c24b),0,0,60);
 const li=Math.sin(t*2.2),hj={x:-330,s:2.05,z:-60,hadap:.42,warna:HJ,lx:7,ly:-5,mulut:'senyum',fase:1},k={x:330,s:2.05,z:-60,hadap:-.42,lx:-7,ly:-5,mulut:'senyum'};
 if(t<7){pendek(-120,L);pendek(120,L);garis(t,2.5,6.7,-205,205);const ng=t>4.3&&t<6?Math.abs(Math.sin((t-4.3)*5))*7:0;hj.lx=li>0?8:3;k.lx=li>0?-3:-8;hj.lompat=k.lompat=ng;if(t>4.2)hj.mata=k.mata=t<6?'tawa':'biasa';
  hj.kanan=raih(hj,[-195,190,ZG]);k.kiri=raih(k,[195,190,ZG]);tx=teks(t,.35,3.4,['Dua gelas pendek…'])+teks(t,3.6,6.85,['…jusnya','sama banyak!'])}
 else if(t<14){const a=seg(t,7.5,8.3),b=seg(t,10.6,11.35),p=cl((t-8.6)/1.9),th=lerp(0,1.35,a)*(1-b)+.55*p*(1-b),lp=[22,MJ+HT*S+42],B=alas(lp,th,RP,HP),q=t<10?[lerp(120,B[0],a),lerp(MJ,B[1],a)]:[lerp(B[0],125,b),lerp(B[1],MJ,b)];
  pendek(-120,L);tinggi(15,LT*p);const al=t>8.6&&t<10.5;miring(q,t>=8.3||a>0?th:0,RP,HP,L*(1-p),al);if(al)jusAlir([lp[0]-3,lp[1]+2],[15,MJ+(LT*p+3)*S],ZG,9);
  k.kiri=t<11.6?raih(k,[q[0]+Math.cos(th)*RP*S*.9-Math.sin(th)*HP*S*.5+14,q[1]+Math.sin(th)*RP*S*.9+Math.cos(th)*HP*S*.5,ZG]):[-76,62,16];k.ly=t<10.6?4:-2;k.mulut=t>11.4?'besar':'datar';
  hj.ly=t<9?2:lerp(-4,3,p);hj.mulut=t>11.6?'cemberut':t>9.6?'o':'senyum';if(t>11.6){hj.alis='cemas';hj.lx=Math.sin(t*3)>0?8:4;hj.ly=Math.sin(t*3)>0?3:-8;if(t<13.9){const s=M.seru();s.scale.setScalar(M.back(cl((t-11.65)/.25))+.001);taruh(s,-330,370,-60)}}if(t>11.5)k.lompat=Math.abs(Math.sin((t-11.5)*6))*8;
  tx=teks(t,7.35,11.2,['Dituang ke','gelas tinggi…'])+teks(t,11.4,13.95,['Wah, jadi','lebih banyak?'])}
 else if(t<22){const a=seg(t,14.4,15.7),b=seg(t,18.4,19),p=cl((t-16.1)/2.2),th=-(lerp(0,1.3,a)+.5*p)*(1-b),lp=[108,MJ+HP*S+44],B=alas(lp,th===0?-.0001:th,RT,HT),q=t<17?[lerp(-20,B[0],a),lerp(MJ+60*seg(t,14,14.3),B[1],a)]:[lerp(B[0],0,b),lerp(B[1],MJ,b)];
  const o={x:-10,y:92,z:-205,s:1.95,hadap:.1,lx:t<19?5:0,ly:-8,mulut:t>19.2?'buka':'biasa'};taruh(M.G(M.mesh(new M.T.BoxGeometry(75,46,45),M.clay(0x3d5ef0),0,23,0)),-10,0,-205);
  pendek(-120,L);const al=t>16.1&&t<18.35;pendek(125,L*p);miring(q,th,RT,HT,LT*(1-p),al);if(al)jusAlir([lp[0]+3,lp[1]+2],[125,MJ+(L*p+3)*S],ZG,9);
  if(t<19){const u=f=>[q[0]-Math.sin(th)*HT*S*f,q[1]+Math.cos(th)*HT*S*f-6,ZG+8];o.kiri=raih(o,[u(.12)[0]-20,u(.12)[1],ZG]);o.kanan=raih(o,[u(.62)[0],u(.62)[1]-22,ZG])}else if(t>20){o.kiri=[-60,122,30];o.kanan=[60,122,30]}oyen(o,t);
  garis(t,19.5,21.95,-205,205);const kg=t>19.8;k.mulut=hj.mulut=kg?'o':'datar';k.ly=-5;if(kg){hj.lompat=k.lompat=puncak(t,19.8,20.2)*18}tx=teks(t,14.3,18.9,['Coba dituang','kembali…'])+teks(t,19.2,21.95,['Tingginya…','sama lagi!'])}
 else{const u=seg(t,22.5,23.3),tk=[23.55,27.2].reduce((a,j)=>a+puncak(t,j-.45,j)+puncak(t,j,j+.35)*.5,0),w=t>25.5,j=w?Math.abs(Math.sin((t-25.5)*6))*9:0,x=lerp(120,72+tk*42,u),y=lerp(MJ,MJ+150+Math.sin(t*3)*4,u);
  const o={x:0,y:92,z:-205,s:1.95,lx:0,ly:-3,mulut:'buka',mata:w&&t<28.8?'tawa':'biasa',naik:j*.8,kiri:[-60,122+j*2,30],kanan:[60,122+j*2,30]};taruh(M.G(M.mesh(new M.T.BoxGeometry(75,46,45),M.clay(0x3d5ef0),0,23,0)),0,0,-205);oyen(o,t);
  tinggi(0,0);for(const s of[-1,1]){const g=M.G(gelasJus(RP,HP,L));g.rotation.z=-s*tk*.1;taruh(g,s*x,y,ZG+45,S)}M.kilau(t,23.55,0,y+110,ZG+100,.8);M.kilau(t,27.2,0,y+110,ZG+100,.9);
  Object.assign(hj,{mulut:'besar',mata:w?'tawa':'biasa',ly:2});Object.assign(k,{mulut:'besar',mata:w?'tawa':'biasa',ly:2});hj.kanan=raih(hj,[-x-72,y+45,ZG+45]);k.kiri=raih(k,[x+72,y+45,ZG+45]);
  tx=teks(t,22.3,25.4,['Ternyata sama…'],{f:138})+teks(t,25.6,30.5,['…cuma beda','wadahnya!'],{c:M.KUNING})}
 kubi(hj,t);kubi(k,t);return{cam,tx}}};
