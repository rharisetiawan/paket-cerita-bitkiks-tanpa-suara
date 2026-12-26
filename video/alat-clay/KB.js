// Lembar pose Kubi: detik ke-0..4 = lima pose acuan, detik ke-5 semua sekaligus
import * as M from './mesin.js';
const P=[{rot:-2,mulut:'senyum'},{rot:-3,mulut:'besar',mata:'tawa',lompat:14,kiri:[-98,150,14],kanan:[92,160,14]},{rot:3,hadap:.1,mulut:'o',kanan:[24,42,78]},{rot:2,mulut:'besar',mata:'tawa',kiri:[-99,150,14],kanan:[98,146,14]},{rot:3,mulut:'senyum',kanan:[94,132,14]}];
export default{kode:'KB',judul:'Lembar pose',dur:6,latar:{dinding:0x3f5a8e,karpet:0x3f5a8e,jendela:false,bingkai:false},bunyi:[],
adegan(t){const i=Math.floor(t);if(i<5)M.kubi({x:0,y:210,s:3.4,...P[i]},.2);else P.forEach((p,k)=>M.kubi({x:(k%2?210:-210)*(k===4?0:1),y:850-Math.floor(k/2)*400,s:1.55,...p},.2));return{cam:M.sudut(1.5,2900,i<5?520:560),tx:''}}};
