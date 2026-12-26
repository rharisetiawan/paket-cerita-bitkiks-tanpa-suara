// Penutup clay: logo, tagline, alamat web. Tanpa nomor telepon.
import * as M from './mesin.js';const{kubi,oyen,seg,lerp,cl,back,teks}=M;
export default{kode:'penutup',judul:'Penutup',dur:5,latar:{dinding:0xee5f27,karpet:0xf6ead0,jendela:false,bingkai:false},
bunyi:[['wus',.05,.2],['pop',.35,.3],['lonceng',.5,.26,1046],['lonceng',.65,.26,1318],['lonceng',.8,.3,1568],['pop',1.2,.22],['pop',1.75,.2],['hop',.9,.14],['lonceng',1.8,.16,2093],['langkah',1.3,3.9,7,.18,1.1,-.2,.2]],
adegan(t){const a=seg(t,0,.5),j=i=>Math.abs(Math.sin(t*7+i))*12*cl((4.1-t)/.6);const z=back(cl((t-.3)/.4)),w=back(cl((t-1.7)/.35));
 kubi({x:175,y:lerp(-420,0,back(a)),s:2.2,hadap:-.12,lx:-1,mulut:'besar',mata:t>2.4&&t<3.4?'tawa':'biasa',kanan:[84,150+Math.sin(t*8)*10,20],kiri:[-62,92,40],lompat:j(0)},t);
 oyen({x:-180,y:lerp(-420,0,back(a)),s:2.15,hadap:.14,lx:2,mulut:'buka',mata:t>1.2&&t<2.2?'tawa':'biasa',kiri:[-70,142+Math.sin(t*8+1)*10,22],kanan:[60,90,42],naik:j(1)},t);M.kertas(t,.45,0,420,40);
 return{cam:{zm:1.03,y:250},tx:`<g transform="translate(540 420) scale(${z})"><image href="${window.LOGO}" x="-400" y="${-400*window.LRASIO}" width="800" height="${800*window.LRASIO}"/></g>`+teks(t,1.2,9,['Ngoding itu seru!'],{f:112,y:690,c:M.KUNING})+(w>0&&t>1.7?`<g transform="translate(540 850) scale(${w})"><rect x="-225" y="-58" width="450" height="116" rx="58" fill="#FFF7EF"/><text x="0" y="23" text-anchor="middle" font-family="Lilita" font-size="68" fill="#0D2350">bitkids.id</text></g>`:'')}}};
