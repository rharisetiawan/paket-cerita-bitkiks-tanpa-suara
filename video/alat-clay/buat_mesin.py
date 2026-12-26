# Menyusun mesin.js (pustaka clay untuk semua cerita) dari clay.js
s=open('clay.js').read()
def pot(a,b): i=s.index(a); return s[i:s.index(b,i)]
kepala=pot("const GL=`","const LUB=[")
oyen=pot("function oyen(","const px=(x,y")
def g(t,a,b):
    assert a in t,a
    return t.replace(a,b)
oyen=g(oyen,"function oyen(o,t){","function oyen_(o,t){")
oyen=g(oyen,"const K=new T.Group();K.position.set(0,146,4);","const K=new T.Group();K.position.set(0,146,4);if(o.topi){const p=panci();p.position.set(0,40,0);p.rotation.z=.08;p.scale.setScalar(.98);K.add(p)}if(o.pakai)K.add(o.pakai);K.rotation.y=(o.toleh||0);")
oyen=g(oyen,"K.rotation.z=mata==='tawa'?Math.sin(t*7)*.05:0;","K.rotation.z=(o.miring||0)+(mata==='tawa'?Math.sin(t*7)*.05:0);")
oyen=g(oyen,"K.add(tabung(tg?[","K.add(tabung(o.alis==='marah'?[V(x*37,35,36),V(x*24,33,42),V(x*10,25,47)]:tg?[")
oyen=g(oyen,"else for(const x of[-1,1])K.add(tabung([V(0,-31,56)","else if(o.mulut==='cemberut')K.add(tabung([V(-12,-41,50),V(0,-33,54),V(12,-41,50)],1.8,nv,14));else if(o.mulut==='o')K.add(bola(6.5,8,4,clay(0x8e1f2c),0,-37,49));else for(const x of[-1,1])K.add(tabung([V(0,-31,56)")
mulai=pot("export function mulai(){"," dekor=new T.Group()")
mulai=g(mulai,"export function mulai(){","function siapkan(){")
awal="""import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=k=>{k=cl(k);return k*k*(3-2*k)},seg=(t,a,b)=>ss((t-a)/(b-a)),back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)},rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},puncak=(t,a,b)=>t>a&&t<b?Math.sin((t-a)/(b-a)*Math.PI):0;
const W=810,H=1440;export const NV=0x14295f,KN=0xf4b01c,OR=0xf4602a,OR2=0xff8a45,HJ=0x35b877,MR=0xe0394f;let BG=0x62acd6;
let ren,scene,cam,rt,acc,quad,qs,qc,keys,dome,env,dekor,dunia;const seedU={value:0},mats=new Map();
"""
open('mesin.js','w').write(awal+kepala+oyen+mulai+" dekor=new T.Group();scene.add(dekor);dunia=new T.Group();scene.add(dunia)}\n"+open('mesin_tambah.js').read())
