import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {gambar,rnd,cl,seg,back} from './pose.js';
const W=810,H=1440,NV=0x14295f,KN=0xf4b01c,OR=0xf4602a,OR2=0xff8a45,KL=0xb9784c,BG=0x62acd6;
let ren,scene,cam,rt,acc,quad,qs,qc,keys,dome,env;const seedU={value:0},mats=new Map();
const GL=`uniform float uS;varying vec3 vOb;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float clayH(vec3 p){float a=ns(p*.045+uS*.13),b=ns(p*.13+7.+uS*.37);float ph=p.x*.55+p.y*.8+p.z*.4+a*26.;return a*5.+b*1.7+sin(ph*1.55)*.055*smoothstep(.45,.75,b)+ns(p*.9)*.22;}
float clayS(vec3 p){vec3 q=p+uS*2.3;return ns(q*.07+3.)*1.25+ns(q*.16+9.)*.62+ns(q*.34)*.2;}`;
function clay(c,o={}){const id=c+JSON.stringify(o);if(mats.has(id))return mats.get(id);const m=new T.MeshStandardMaterial({color:c,roughness:o.r??.6,envMapIntensity:(o.e??.35)*.55,side:o.dua?T.DoubleSide:T.FrontSide,vertexColors:!!o.vc});
 m.onBeforeCompile=s=>{s.uniforms.uS=seedU;s.uniforms.uB={value:o.b??1};s.uniforms.uH={value:new T.Vector4(...(o.lub||[0,0,0,0]))};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOb;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOb=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uB;uniform vec4 uH;'+GL).replace('#include <clipping_planes_fragment>','if(uH.w>0.&&distance(vOb,uH.xyz)<uH.w)discard;').replace('#include <normal_fragment_maps>',`{float h=HF(vOb)*uB*KS;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(dt)*normal-g);}`.replace('KS',(o.k??.02).toFixed(4)).replace('HF',o.h?'clayS':'clayH'))};
 m.customProgramCacheKey=()=>'clay'+(o.k??.02)+!!o.h+!!o.vc+!!o.dua;mats.set(id,m);return m}
const nz=(x,y,z)=>Math.sin(x*.061+1.3)*Math.cos(y*.053+.4)+Math.sin(y*.047+z*.071+2.1)*.8+Math.sin(z*.083+x*.037)*.6;
function benjol(g,a){const p=g.attributes.position;if(!g.attributes.normal)g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<p.count;i++){const d=nz(p.getX(i),p.getY(i),p.getZ(i))*a;p.setXYZ(i,p.getX(i)+n.getX(i)*d,p.getY(i)+n.getY(i)*d,p.getZ(i)+n.getZ(i)*d)}g.computeVertexNormals();return g}
const mesh=(g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q};
const bola=(rx,ry,rz,m,x,y,z,a=0)=>{const g=new T.SphereGeometry(1,40,28);g.scale(rx,ry,rz);if(a)benjol(g,a);return mesh(g,m,x,y,z)};
const V=(x,y,z=0)=>new T.Vector3(x,y,z);
const tabung=(pts,r,m,n=20)=>{const c=pts.length===3?new T.QuadraticBezierCurve3(...pts):new T.CatmullRomCurve3(pts);const G=new T.Group();G.add(mesh(new T.TubeGeometry(c,n,r,12),m));for(const e of[pts[0],pts[pts.length-1]]){const b=bola(r,r,r,m,e.x,e.y,e.z);G.add(b)}return G};
const bentuk=(f,d,m,bv=2.5)=>{const s=new T.Shape();f(s);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:bv,bevelSize:bv*.8,bevelSegments:4,curveSegments:24});return mesh(g,m)};
const buang=g=>g.traverse(o=>o.geometry&&!o.geometry.userData.tetap&&o.geometry.dispose());
const simpan={};const tetap=(k,f)=>{if(!simpan[k]){simpan[k]=f();simpan[k].traverse(o=>{if(o.geometry)o.geometry.userData.tetap=1})}return simpan[k].clone()};
const NAV=()=>clay(NV,{r:.5}),HIT=()=>clay(0x17161c,{r:.5});
const bintang=()=>tetap('bintang',()=>{const m=bentuk(s=>{for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=i%2?14:27;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath()},5,clay(0xffd02e,{r:.5}),4);const g=new T.Group();g.add(m);return g});
const tetesG=()=>tetap('tetes',()=>{const p=[];for(let i=0;i<=18;i++){const u=i/18,a=u*Math.PI;p.push(new T.Vector2(9*Math.sin(a)*Math.pow(Math.sin(a/2),1.1)+.01,15-24*(1-Math.cos(a))/2))}const g=new T.LatheGeometry(p.reverse(),18);const G=new T.Group();G.add(mesh(g,clay(0x9fd8ff,{r:.18,e:.9,b:.3})));return G});
const LUB=[-62,50,139];
function payungG(tambal){return tetap('payung'+!!tambal,()=>{const G=new T.Group(),R=165,HT=132,nu=34,nt=192,P=[],C=[],I=[],a=new T.Color(OR),b=new T.Color(OR2);
 for(let j=0;j<=nt;j++)for(let i=0;i<=nu;i++){const th=j/nt*Math.PI*2+Math.PI/10,u=i/nu,q=(j/nt*10)%1,pf=Math.sin(q*Math.PI),r=R*Math.pow(Math.sin(u*Math.PI/2),.92)*(1-.035*pf*u+0),y=HT*Math.cos(u*Math.PI/2)+Math.pow(u,5)*17*pf-pf*u*2;P.push(r*Math.sin(th),y,r*Math.cos(th));const c=Math.floor(j/nt*10-1e-6)%2?a:b;C.push(c.r,c.g,c.b)}
 for(let j=0;j<nt;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;I.push(k,k+1,k+nu+1,k+1,k+nu+2,k+nu+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 G.add(mesh(g,clay(0xffffff,{vc:1,dua:1,r:.55,lub:tambal?null:[...LUB,14]})));
 for(let k=0;k<10;k++){const th=k/10*Math.PI*2+Math.PI/10;G.add(bola(4.5,4.5,4.5,clay(0xf2e6cf),165*Math.sin(th),-1,165*Math.cos(th)))}
 const kayu=clay(0x7a4527,{r:.6});G.add(tabung([V(0,128),V(0,140),V(0,150)],5,kayu,6));G.add(tabung([V(0,110),V(0,-60),V(0,-178),V(-7,-194),V(-22,-194),V(-29,-180)],4.8,kayu,60));
 if(!tambal){const t=mesh(new T.TorusGeometry(15,2.6,10,36),clay(0xb43c0c),...LUB);t.lookAt(LUB[0]*2.2,LUB[1]*2.6,LUB[2]*2.2);G.add(t)}return G})}
// Bentuk Kubi sama dengan mesin_tambah.js
const NK=0x162150,KB=0xf0b41e,ZB=53; // ZB: bidang muka
const badanKubi=()=>{const H=[61,62.5,33],R=[24,24,15],q=new T.BoxGeometry(2*H[0],2*H[1],2*H[2],44,44,22),p=q.attributes.position;for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],c=v.map((a,k)=>cl(a,R[k]-H[k],H[k]-R[k])),d=v.map((a,k)=>(a-c[k])/R[k]),n=Math.hypot(...d)||1;const w=c.map((a,k)=>n<1e-6?v[k]:a+d[k]/n*R[k]);p.setXYZ(i,...w)}q.deleteAttribute('uv');q.deleteAttribute('normal');const g=mergeVertices(q,.02);g.computeVertexNormals();
 const P=g.attributes.position,N=g.attributes.normal;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),tepi=cl((Math.max(Math.abs(x)/61,Math.abs(y)/62.5)-.55)/.45),d=nz(x*1.15,y*1.15,z*.8)*(.12+.75*tepi);P.setXYZ(i,x+N.getX(i)*d+y*.012,y+N.getY(i)*d+x*.018,z+N.getZ(i)*d)}g.computeVertexNormals();return g};
function kubi(k,t){const G=new T.Group(),s=k.s/100,{rot=0,sq=0,lompat=0,jalan=0,lx=0,ly=0,mulut='senyum',kiri=[18,146,20,126],angkat=0,tambal=0,cangkir=null,basah=0}=k;let mata=k.mata||'biasa';if(mata==='biasa'&&(t+1.3)%3.1>2.9)mata='tutup';
 const X=x=>x-100,Y=y=>206-y,fa=Math.sin(t*11)*jalan,b=Math.abs(Math.sin(t*11))*7*jalan+lompat,ux=72,H1={r:.62,h:1,e:.3},nv=clay(NK,{...H1,b:.45}),or=clay(0xef5a26,{...H1,b:.5});
 for(const[sx,f]of[[-25,fa],[25,-fa]]){const up=Math.max(0,f)*9+lompat;G.add(tabung([V(sx,46+b,18),V(sx,26+b*.6+up*.4,18+f*7),V(sx,10+up,18+f*15)],5.6,nv,10));const sp=tetap('spt',()=>{const g=new T.Group();g.add(bola(16.2,10,19,or,0,0,0));return g});sp.position.set(sx*1.04,10+up,24+f*15);sp.rotation.x=-cl(lompat/22)*.8;G.add(sp)}
 const at=new T.Group();at.position.y=b;G.add(at);const naik=cl((110-kiri[1])/90),hz=20+naik*58;
 {const e=V(X(kiri[0])*(kiri[1]>120?1.14:1.04),Y(kiri[1])-(kiri[1]>120?8:0),hz),p=V(-52,Math.min(92,88+(e.y-46)*.03),18),up=e.y>105,jauh=Math.abs(e.x)>78,m=V((p.x+e.x)/2-(up?jauh?9:20:jauh?0:14),(p.y+e.y)/2-(up?9:-1),(p.z+e.z)/2+(e.z>50?18:2));at.add(tabung([p,m,e],5.7,nv));at.add(bola(11.6,11.6,11.6,nv,e.x,e.y,e.z))}
 at.add(tabung([V(52,88,18),V(82,Y(146),-30),V(ux,Y(128+angkat),-90)],5.7,nv));at.add(bola(11.6,11.6,11.6,nv,ux,Y(128+angkat),-88));
 const py=payungG(tambal);py.position.set(ux,Y(-35+angkat),-95);at.add(py);if(tambal){const q=bintang();q.position.set(ux+LUB[0]*1.02,Y(-35+angkat)+LUB[1]*1.02,-95+LUB[2]*1.02);q.lookAt(0,0,0);q.rotation.set(-.32,-.42,.17);q.scale.setScalar(1.12*Math.max(.01,back(tambal)));at.add(q)}
 const piv=new T.Group();piv.position.set(0,Y(174),0);piv.rotation.z=-rot*Math.PI/180;piv.rotation.y=-.13+lx*.012;piv.rotation.x=ly*.012;piv.scale.set(1+sq,1-sq,1+sq);at.add(piv);const B=new T.Group();B.position.y=-Y(174);piv.add(B);
 B.add(tetap('badan',()=>{const g=new T.Group();g.add(mesh(badanKubi(),clay(KB,H1),0,96,ZB-33));g.add(tabung([V(-51,124,ZB-1.8),V(-49.5,134,ZB-1.6),V(-43,142.5,ZB-1.6),V(-29,146,ZB-1.6)],4.4,clay(0xeadfae,{...H1,b:.2}),14));for(const x of[-42.5,42.5])g.add(bola(10.8,8.2,3.2,clay(0xef5f2b,{...H1,b:.3}),x,84,ZB+.3));return g}));
 for(const cx of[-23.5,23.5]){const x=cx+lx*.8,yy=107-ly*.8;if(mata==='biasa'){const e=tetap('mata',()=>{const g=new T.Group();g.add(mesh(new RoundedBoxGeometry(17.5,26.5,8,5,3.6),nv),mesh(new RoundedBoxGeometry(6.4,7.8,3,5,1.4),clay(0xffffff,{...H1,b:.1}),-3.6,6.6,4));return g});e.position.set(x,yy,ZB+.6);B.add(e)}
  else if(mata==='rapat'){const d=cx<0?1:-1;B.add(tabung([V(cx-9*d,115,ZB+1),V(cx,110.5,ZB+1),V(cx+8*d,106,ZB+1)],2.8,nv,8));B.add(tabung([V(cx+8*d,106,ZB+1),V(cx,101.5,ZB+1),V(cx-9*d,97,ZB+1)],2.8,nv,8))}
  else B.add(tabung(mata==='tawa'?[V(cx-11.5,102,ZB+1),V(cx-6,113,ZB+1.6),V(cx,116,ZB+1.8),V(cx+6,113,ZB+1.6),V(cx+11.5,102,ZB+1)]:[V(cx-11,107,ZB+1),V(cx,98,ZB+1.6),V(cx+11,107,ZB+1)],2.7,nv,18));}
 const garis=p=>B.add(tabung(p.map(([a,c])=>V(a-100,Y(c),ZB+.6)),2.6,nv,12));
 if(mulut==='senyum'||mulut==='besar'){const w=mulut==='besar'?16.5:15,h=mulut==='besar'?23:19.5,m=bentuk(q=>{q.moveTo(-w,0);q.quadraticCurveTo(0,-2.2,w,0);q.bezierCurveTo(w*.95,-h*1.32,-w*.95,-h*1.32,-w,0)},1.5,nv,1.4);m.position.set(0,83.5,ZB-.6);B.add(m);B.add(bola(w*.44,h*.19,1.8,clay(0xf0622c,{...H1,b:.2}),0,83.5-h*.64,ZB+2.2))}
 else if(mulut==='o')B.add(bola(6.4,8.6,3.2,nv,0,78,ZB));else if(mulut==='datar')garis([[88,128],[100,128.5],[112,128]]);else if(mulut==='cemberut')garis([[88,133],[100,120],[112,133]]);else garis([[88,130],[98,124],[113,125]]);
 if(basah>.05)[[56,70,.75,0],[143,78,.65,.4],[70,150,.7,.7],[132,152,.8,.2],[100,62,.6,.55]].forEach(([a,c,r,f])=>{const g=(t*.55+f)%1,d=tetesG();d.position.set(X(a),Y(c+g*20),53);d.scale.set(r*basah*(1-g*.5),r*basah*(1-g*.5),r*.5*basah);B.add(d)});
 if(cangkir!==null){const h=cl(cangkir),c=tetap('cangkir',()=>{const g=new T.Group(),hi=clay(0x1fae74,{r:.45,dua:1}),q=new T.LatheGeometry([[0,0],[18,0],[21,3],[28,42],[25,43],[18,5],[0,4]].map(a=>new T.Vector2(...a)),48);g.add(mesh(q,hi));const e=mesh(new T.TorusGeometry(11,3.6,12,30,Math.PI*1.15),hi,27,23,0);e.rotation.z=-Math.PI*.6;g.add(e);return g});c.position.set(2,Y(47),20);B.add(c);const w=mesh(new T.CylinderGeometry(18.5+h*7,18.5+h*6,2,36),clay(0x7ccbff,{r:.12,e:1,b:.4}),2,Y(47)+6+h*33,20);B.add(w);
  const sp=t-13.72;if(sp>0&&sp<1.35){const tm=cl(sp/.35),bi=clay(0x7ccbff,{r:.15,e:.9,b:.5});[[-23,-46,88,7.5],[-12,-24,128,7.5],[0,-1,60,8.5],[13,23,134,7.5],[24,46,84,7.5]].forEach(([x0,x1,hh,r],i)=>{const e=cl(tm*1.15-i%2*.12),q=sp>.5?cl((sp-.5)/.8):0;if(e<.05||q>.97)return;const y0=Y(5),yb=Y(8+hh*e),ya=Math.max(yb+1,y0+10-(q*(y0+10-yb)));const pts=q<.06?[V(x0,y0-3,26),V((x0+x1)/2,y0+8,44),V(x1,Math.max(yb,y0-22),59),V(x1,yb,60)]:[V(x1,ya,60),V(x1+.5,(ya+yb)/2,61),V(x1,yb,60)];B.add(tabung(pts,r*(1-q*.35),bi,24))})}}
 G.scale.setScalar(s);return G}
function oyen(o,t){const G=new T.Group(),{naik=0,sq=0,jalan=0,rot=0,kanan,kiri}=o;let mata=o.mata;if(mata==='biasa'&&(t+.7)%3.3>3.12)mata='tutup';
 const OY=clay(0xea8322,{r:.62,h:1,e:.15}),OT=clay(0xc95a14,{r:.62,h:1,e:.15}),KR=clay(0xf6ead0,{r:.62,h:1,e:.15}),PK=clay(0xf093a0),nv=NAV(),f=Math.sin(t*12)*jalan,b=Math.abs(Math.sin(t*12))*7*jalan;
 G.position.y=naik*o.s/100;const R=new T.Group();R.rotation.y=o.hadap;R.rotation.z=-rot*Math.PI/180;R.scale.set(1+sq*.7,1-sq,1+sq*.7);G.add(R);
 for(const[sx,q]of[[-23,f],[23,-f]]){const up=Math.max(0,q)*10,lp=naik>30?-6:0;R.add(tabung([V(sx,50+b),V(sx,34+b*.6),V(sx,20+up+lp,q*12)],16,OY,8));R.add(bola(20,11,27,KR,sx,11+up+lp,8+q*14,.4))}
 const A=new T.Group();A.position.y=b;R.add(A);
 A.add(tetap('oybadan',()=>{const g=new T.Group();g.add(bola(47,51,38,OY,0,69,0,1.2));g.add(bola(30,36,14,KR,0,66,28,.6));for(const x of[-1,1])for(const y of[62,80])g.add(bola(7,2.6,4,OT,x*44,y,8));return g}));
 const w=Math.sin(t*4)*9;A.add(tabung([V(16,36,-30),V(52,44,-44),V(68,92,-46),V(66+w*.6,140,-44),V(60+w,178,-42)],10,OY,40));A.add(bola(13.5,14.5,13.5,KR,60+w,184,-42,.4));
 for(const[sx,h]of[[-1,kiri],[1,kanan]]){const p=V(sx*36,96,6),e=V(...h),m=V((p.x+e.x)/2+sx*(h[1]>120?12:9),(p.y+e.y)/2-(h[1]>120?6:0),(p.z+e.z)/2+4);A.add(tabung([p,m,e],11.5,OY));A.add(bola(15,15,14,KR,e.x,e.y,e.z,.5));if(sx>0&&o.pegang){const q=bintang();q.position.set(e.x+2,e.y+22,e.z+4);q.rotation.set(-.1,-o.hadap,.17);q.scale.setScalar(1.12);A.add(q)}}
 const K=new T.Group();K.position.set(0,146,4);K.rotation.x=-(o.ly||0)*.022;K.rotation.z=mata==='tawa'?Math.sin(t*7)*.05:0;A.add(K);
 K.add(tetap('oykepala',()=>{const g=new T.Group();g.add(bola(63,52,50,OY,0,0,0,1.1));
  for(const x of[-1,1]){const mk=(rr,h,m,z)=>{const pr=[];for(let i=0;i<=16;i++){const u=i/16;pr.push(new T.Vector2(Math.max(.01,rr*(1-Math.pow(u,1.25))*(1-.06*Math.sin(u*9))),-h/2+h*u))}const q=benjol(new T.LatheGeometry(pr,32),.35);const e=mesh(q,m,x*40,55,z);e.rotation.z=-x*.26;e.scale.z=.5;return e};g.add(mk(27,50,OY,-3));{const e=mk(17,33,PK,9.5);e.position.y=52;e.position.x=x*38.5;e.scale.z=.35;g.add(e)}g.add(bola(4,4,4,OY,x*46.5,79,-2));
   g.add(bola(7,4.6,2.5,PK,x*45,-20,33));for(const y of[-14,-26])g.add(bola(7,2.6,3,OT,x*55,y,20))}
  for(const[x,z]of[[-13,.22],[0,0],[13,-.22]]){const q=bola(3.6,10,4,OT,x,41,32);q.rotation.set(-.75,0,z);g.add(q)}
  for(const x of[-1,1])g.add(bola(16,11.5,12,KR,x*11.5,-22,47,.4));g.add(bola(8.5,5.8,5.5,PK,0,-13,58));
  for(const x of[-1,1])for(const[y,d]of[[-14,7],[-20,0],[-26,-8]])g.add(tabung([V(x*20,y,54),V(x*50,y+d*.6,54),V(x*84,y+d*1.3,46)],1.35,nv,12));return g}));
 for(const x of[-1,1]){const tg=o.mulut==='gemetar'||mata==='biasa'&&o.mulut==='biasa';K.add(tabung(tg?[V(x*36,27,38),V(x*24,34,41),V(x*12,33,44)]:[V(x*37,30,37),V(x*25,37,39),V(x*12,31,44)],3.5,OT,10));
  if(mata==='biasa'){K.add(bola(17.5,21.5,11,clay(0xffffff,{r:.35,b:.25}),x*21,8,40));const px=x*21+(o.lx||0)*.75-x*2,py=6+(o.ly||0)*.8;K.add(bola(9.5,13,4.5,nv,px,py,48.6));K.add(bola(3.6,4.2,2,clay(0xffffff,{b:.1}),px-3,py+5.5,52.4));K.add(bola(1.9,2.1,1.4,clay(0xffffff,{b:.1}),px+3.2,py-5.5,52.4))}
  else if(mata==='rapat'){K.add(tabung([V(x*33,17,44),V(x*15,8,50)],3,nv,6));K.add(tabung([V(x*15,8,50),V(x*33,-1,46)],3,nv,6))}
  else K.add(tabung(mata==='tawa'?[V(x*34,2,44),V(x*22,24,49),V(x*10,2,51)]:[V(x*33,8,45),V(x*22,1,50),V(x*11,8,51)],3,nv,12))}
 if(o.mulut==='buka'){K.add(bola(12.5,12,7,clay(0x8e1f2c),0,-36,45));K.add(bola(8,6,5,PK,0,-41,49))}else if(o.mulut==='gemetar')K.add(tabung([V(-13,-37,50),V(-6,-33,52),V(0,-37,53),V(6,-33,52),V(13,-37,50)],1.7,nv,20));else for(const x of[-1,1])K.add(tabung([V(0,-31,56),V(x*6,-38,54.5),V(x*13,-33,52)],1.6,nv,10));
 if(o.basah)[[-42,24,38,0],[47,12,36,.4],[-8,50,28,.7],[-22,-66,36,.2],[24,-80,36,.55]].forEach(([x,y,z,q],i)=>{const d=tetesG(),g=(t*.8+q)%1;d.position.set(x,y-g*16,z);d.scale.setScalar(.62*o.basah);K.add(d)});
 G.scale.setScalar(o.s/100);return G}
const px=(x,y,z=0)=>[(x-540)/100,(1600-y)/100,z];
let dunia,dekor,hujan=[];
export function mulai(){ren=new T.WebGLRenderer({canvas:document.getElementById('c'),preserveDrawingBuffer:true,antialias:false});ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.toneMapping=T.NoToneMapping;ren.outputColorSpace=T.LinearSRGBColorSpace;
 scene=new T.Scene();scene.background=new T.Color(BG);cam=new T.PerspectiveCamera(2*Math.atan(9.6/32)*180/Math.PI,W/H,5,80);const pm=new T.PMREMGenerator(ren);env=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environment=env;
 const li=(n)=>{const d=new T.DirectionalLight(0xffffff,1);d.castShadow=true;d.shadow.mapSize.set(n,n);Object.assign(d.shadow.camera,{left:-11,right:11,top:13,bottom:-9,near:1,far:70});d.shadow.bias=-.0006;d.shadow.normalBias=.03;d.shadow.radius=2.2;scene.add(d,d.target);d.target.position.set(0,5,0);return d};keys=li(1536);dome=li(1024);
 const O={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};rt=new T.WebGLRenderTarget(W,H,O);acc=new T.WebGLRenderTarget(W,H,{...O,type:T.FloatType,depthBuffer:false});qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
 qs={add:new T.ShaderMaterial({uniforms:{m:{value:rt.texture},w:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D m;uniform float w;varying vec2 v;void main(){gl_FragColor=vec4(min(texture2D(m,v).rgb,vec3(4.))*w,1.);}',blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,depthTest:false,depthWrite:false,transparent:true}),
  out:new T.ShaderMaterial({uniforms:{m:{value:acc.texture}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D m;varying vec2 v;float g(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 c=texture2D(m,v).rgb;c*=.645;c=pow(c,vec3(1.12))*1.06;c=c/(1.+max(vec3(0.),c-.8)*.6);vec2 q=v-.5;c*=1.-dot(q,q)*.28;c=pow(max(c,0.),vec3(1./2.2));c+=(g(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(c,1.);}',depthTest:false})};
 quad=new T.Mesh(new T.PlaneGeometry(2,2),qs.add);quad.frustumCulled=false;
 dekor=new T.Group();scene.add(dekor);const wall=mesh(new T.PlaneGeometry(60,50),clay(BG,{r:.95,e:.1,b:.5,k:.06}),0,14,-6);wall.castShadow=false;const lt=mesh(new T.PlaneGeometry(60,40),clay(0x86c766,{r:.9,e:.1,b:.7,k:.06}),0,0,13.9);lt.rotation.x=-Math.PI/2;lt.castShadow=false;dekor.add(wall,lt);
 const hj=clay(0x4fae45,{r:.8,e:.15}),hj2=clay(0x63bb4c,{r:.8,e:.15}),ph=clay(0x2f9a56,{r:.8,e:.15});for(const[x,y,z,a,b,m]of[[-3.6,-.4,-4.2,4.6,3.3,hj],[3.9,-.5,-4,4.4,2.9,hj2],[.4,-.7,-4.6,3.8,2.5,hj],[-4.3,3.6,-5,1.75,1.9,ph],[4.75,3.7,-5,1.6,1.8,ph]]){const q=bola(a*50,b*50,55,m,x,y,z,2);q.scale.setScalar(.02);dekor.add(q)}
 const aw=clay(0xeaf1ff,{r:.75});for(const[x,y,s]of[[-3.6,14.6,1],[3.7,14.9,1.15],[.2,15.5,.95]]){const g=new T.Group();[[-1.5,0,.75],[-.7,.35,1.05],[.35,.3,1.15],[1.35,.05,.85],[0,-.25,.9]].forEach(([a,b,r])=>{const q=bola(r*50,r*42,r*36,aw,a*50,b*50,0,1.2);g.add(q)});g.scale.setScalar(.02*s*1.05);g.position.set(x,y,-3.4);g.userData.x=x;dekor.add(g);hujan.push(['aw',g])}
 const bi=clay(0x8fd0f2,{r:.12,e:1.1,b:.5});for(const[x,z,a,b]of[[3.1,3.9,1.9,.95],[-4.1,2.2,1.35,.62]])dekor.add((()=>{const m=bola(a*50,3,b*50,bi,x,.0,z,.8);m.scale.setScalar(.02);return m})());
 for(let i=0;i<34;i++){const d=tetesG();d.scale.set(.0105,.0165,.0105);dekor.add(d);hujan.push(['h',d,i])}
 dunia=new T.Group();scene.add(dunia)}
export function gambarkan(t,N){const f=Math.round(t*12);seedU.value=Math.floor(f/2)%4;const P=gambar(t);buang(dunia);dunia.clear();let kb=null;
 for(const[n,o]of P.rek){if(n==='tetes'){const d=tetesG(),[x,y]=px(o.x,o.y);const kc=t>30&&t<32;d.position.set(x,y,kc?1.1:1.05);const s=o.r/100*Math.max(.05,o.o)*1.05;d.scale.setScalar(s);dunia.add(d);continue}
  const g=n==='kubi'?kubi(o,t):oyen(o,t);const[x]=px(o.x,0);g.position.x=x;g.position.z=n==='oyen'?.7:0;dunia.add(g);if(n==='kubi')kb={g,o,x}}
 const s=kb.o.s/100,hl=[kb.x+(72+LUB[0])*s,(241-(kb.o.angkat||0)+LUB[1])*s,(-95+LUB[2])*s];
 if(t>=16&&t<21){const so=seg(t,17.5,18);if(so>.02){const r=mesh(new T.TorusGeometry(.56+.06*Math.sin(t*6),.06,12,48),clay(0xffd02e,{r:.4}),hl[0],hl[1]+.06,hl[2]+.62);r.scale.setScalar(Math.max(.01,back(so)));r.rotation.x=-.45;dunia.add(r);const g=new T.CylinderGeometry(.16,.85,1,32,1,true),c=mesh(g,new T.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.32*so,depthWrite:false,side:T.DoubleSide}));const top=hl[1]-.15,bt=160*s;c.scale.y=top-bt;c.position.set(hl[0]-.1,(top+bt)/2,hl[2]-.35);c.castShadow=c.receiveShadow=false;dunia.add(c)}}
 const ps=t-23.3;if(ps>0&&ps<.6)for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,g=ps/.6,r=.78+.6*g,q=tabung([V(0,-.13,0),V(0,0,0),V(0,.13,0)],.055*(1-g*.7),clay(0xffd02e),4);q.position.set(hl[0]+Math.cos(a)*r,hl[1]+Math.sin(a)*r,hl[2]+.45);q.rotation.z=a-Math.PI/2;dunia.add(q)}
 const wp=t>=14.4&&t<16?seg(t,14.5,15.2):0;if(wp>.03){const m=bola(105,3,62,clay(0x79bdf5,{r:.12,e:1.1,b:.5}),kb.x,0,.35);m.scale.setScalar(.02*wp);dunia.add(m)}
 const pc=[kb.x+72*s,-95*s],pr=168*s,py=(241-(kb.o.angkat||0))*s;for(const h of hujan)if(h[0]==='aw')h[1].position.x=h[1].userData.x+Math.sin(t*.35+h[1].userData.x)*.22;else{const i=h[2],v=8+rnd(i)*3,y=16-((rnd(i+40)*17+t*v)%17),x=(rnd(i+90+Math.floor((rnd(i+40)*17+t*v)/17)*13)-.5)*14,z=-4.6+rnd(i+7)*(i%4?3:7);h[1].position.set(x,y,z);const dl=Math.hypot(x-pc[0],z-pc[1])<pr&&y<py+1.1;const dp=z>.2&&Math.abs(x-kb.x)<4.2;h[1].visible=!dl&&!dp&&y>.1}
 const[zm,cx,cy]=P.cam,Z=cy>1000&&zm>1.1&&t>=16&&t<21?1:0,D=32/zm,ty=6.4+(Z?0:0),yy=(1600-(cy>1000?1100:960))/100,X0=(cx-540)/100;const lookY=6.4*(1/zm)+yy*(1-1/zm);cam.position.set(X0*(1-1/zm)+Math.sin(f*1.7)*.004,lookY+.5,D);
 cam.updateProjectionMatrix();cam.lookAt(cam.position.x,lookY,0);
 ren.setRenderTarget(acc);ren.setClearColor(0,1);ren.clear();const old=scene.background;
 for(let i=0;i<N;i++){const a=(i+.5)/N,b=(i*.61803+.13)%1,c=(i*.7548+.37)%1,d=(i*.5698+.71)%1;keys.position.set(-13+(b-.5)*7,19+(c-.5)*6,14+(a-.5)*5);keys.color.setRGB(1,.955,.88);keys.intensity=2.05;
  const th=2*Math.PI*d,r=Math.sqrt(a)*.97;dome.position.set(Math.cos(th)*r*30,5+Math.sqrt(1-r*r)*26+2,Math.sin(th)*r*15+17);dome.color.setRGB(.86,.93,1);dome.intensity=.7;
  cam.setViewOffset(W,H,b-.5,d-.5,W,H);ren.setRenderTarget(rt);ren.setClearColor(BG,1);ren.render(scene,cam);quad.material=qs.add;qs.add.uniforms.w.value=1/N;ren.autoClear=false;ren.setRenderTarget(acc);ren.render(quad,qc);ren.autoClear=true}
 quad.material=qs.out;ren.setRenderTarget(null);ren.render(quad,qc);
 document.getElementById('t').innerHTML=`<svg width="1080" height="1920" viewBox="0 0 1080 1920">${P.kec}${P.tx}</svg>`;ren.getContext().finish();return ren.info.render.triangles}
window.mulai=mulai;window.gambarkan=gambarkan;
