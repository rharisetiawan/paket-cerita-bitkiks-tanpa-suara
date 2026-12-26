# Membuat pose.js dari koreografi versi 2D: fungsi gambar diganti pencatat pose
s=open('../alat/adegan.js').read()
for n,a in (('kubi','k'),('sasa','o'),('kucing','o')):
    x=f'function {n}({a}){{'; assert x in s; s=s.replace(x,f"function {n}({a}){{REK.push(['{n}',{{...{a}}}]);return''}}function {n}_({a}){{")
s=s.replace("const tetes=(x,y,r,o=1,c='#BFE6FF')=>","const tetes=(x,y,r,o=1)=>{REK.push(['tetes',{x,y,r,o}]);return''};const tetes_=(x,y,r,o=1,c='#BFE6FF')=>")
s=s.replace("const kecil=(","const kecil=(...a)=>{KEC+=kecil_(...a);return''};const kecil_=(")
i=s.index(" return`<svg xmlns"); j=s.index("</svg>`}",i)+8
s=s[:i]+" return{rek:REK,cam,tx,kec:KEC}}"+s[j:]
s=s.replace("function gambar(t){const L=latar(t);","function gambar(t){REK=[];KEC='';")
s="let REK=[],KEC='';\n"+s.replace("if(typeof module!=='undefined')module.exports={gambar};","export{gambar,rnd,cl,seg,back};")
open('pose.js','w').write(s)

# --- Pemeran sesuai acuan "01 Kardus.mp4": Kubi & Oyen. Adegan 21-34 detik ditulis ulang untuk Oyen.
s=open('pose.js').read()
a=s.index(" else if(t<27){"); b=s.index(" return{rek:REK")
baru=r""" else if(t<27){v(1.02,1.08,21,27,540,1220);const pl=23.3,ku={x:600,y:YK,s:2.15,t,angkat:26*seg(t,21.9,22.5)*(1-seg(t,24.7,25.2))},tm=t>pl?cl(.45+(t-pl)/.2):0;
  Object.assign(ku,{tambal:tm,rot:t<23.2?-3:2,ly:t<25.6?-9:0,lx:t<22.4?-8:t<25.6?0:-5,mata:t>25.7?'tawa':'biasa',mulut:t<23.3?'o':t<24?'datar':'besar',lompat:t>25.7?Math.abs(Math.sin((t-25.7)*7))*10:0,kiri:t>25.7?[4,78,8,112]:[18,146,20,126]});
  const j=t<22.95?0:t<23.3?Math.sin((t-22.95)/.35*Math.PI/2):t<23.5?1:t<23.85?1-Math.pow((t-23.5)/.35,2):0,jk=seg(t,22.6,22.9)*(1-seg(t,22.95,23.05))+(t>23.85?Math.max(0,1-(t-23.85)/.25):0),n=seg(t,22.7,23.15)*(1-seg(t,23.7,24.1)),gm=t>25.7;
  REK.push(['oyen',{x:lerp(-260,285,seg(t,21.1,22.35))+80*seg(t,22.92,23.25)*(1-seg(t,23.5,23.88)),s:2.15,t,hadap:lerp(.85,.35,seg(t,22.2,22.6))-(n*.1),jalan:t<22.3?1:0,naik:j*86+(gm?Math.abs(Math.sin((t-25.7)*7+.6))*16:0),sq:jk*.13-j*.04,kanan:gm?[70,150,20]:[lerp(56,88,n),lerp(62,166,n),lerp(34,40,n)],kiri:gm?[-72,150,20]:[lerp(-54,-60,n),lerp(52,70,n),24],pegang:t<pl,mata:gm?'tawa':'biasa',mulut:gm||(t>23&&t<24.4)?'buka':'biasa',lx:6,ly:n*7+2,basah:1}]);
  REK.push(['kubi',ku]);isi=jatuh(t,22,titik({...ku},HOLE[0],HOLE[1]+ku.angkat),titik(ku,...DAHI),2.15);
  tx=teks(t,23.35,26.95,['Ditambal!'],{f:150})}
 else{v(1,1.05,27,34.6,560,1230);const g0=30.2,g1=31.25,gy=t>g0&&t<g1,a=cl((t-g0)/.15)*cl((g1-t)/.15),kn=t>30.75,tw=t>32,kx=lerp(955,800,seg(t,28.2,29));
  const ku={x:385,y:YK,s:2.15,t,tambal:1,rot:kn&&!tw?-5:2,lx:t<30.6?9:tw?5:0,mata:kn&&t<31.7?'rapat':tw?'tawa':'biasa',mulut:kn&&t<31.7?'o':t>31.7&&t<32?'datar':t>28.6&&t<30.4||tw?'besar':'senyum',basah:cl((t-30.8)*4),lompat:tw?Math.abs(Math.sin((t-32)*7.5))*9*cl((34-t)*2):0,kiri:kn&&t<31.7?[34,70,0,96]:t<28.2?[14+Math.sin(t*9)*6,74+Math.sin(t*9)*8,4,104]:[18,146,20,126]};
  REK.push(['kubi',ku]);REK.push(['oyen',{x:kx,s:2.1,t,hadap:t<30?-.5:lerp(-.5,-.22,seg(t,30,30.2)),jalan:t>28.2&&t<29?1:0,naik:tw?Math.abs(Math.sin((t-32)*7.5+.7))*12*cl((34-t)*2):0,sq:0,rot:gy?Math.sin(t*46)*9*a:t<28.2?Math.sin(t*40)*1.3:0,kanan:tw?[66,120,30]:[50,58,34],kiri:tw?[-66,120,30]:t<28.2?[-30,62,48]:[-50,58,34],peluk:t<28.2,mata:gy?'rapat':tw||(t>29.2&&t<30)?'tawa':'biasa',mulut:tw||(t>29.2&&t<30)?'buka':t<28.2?'gemetar':'biasa',lx:-6,ly:0,basah:t<g1?1.4:0}]);
  if(t>g0&&t<g1+.45)[...Array(26)].map((_,i)=>{const t0=g0+i/26*(g1-g0),f=(t-t0)/.5;if(f<0||f>1)return;const an=-Math.PI*(.08+rnd(i+3)*.84),r=190+rnd(i)*210;tetes(kx+Math.cos(an)*r*f,YK-190+Math.sin(an)*r*f+190*f*f,1.9*(1-f*.4),1-f*.45)});
  tx=teks(t,27.3,30.6,['Cari dulu','sebabnya…'],{f:122})+teks(t,30.8,34.6,['…baru','diperbaiki!'],{f:128,c:KN})}
"""
s=s[:a]+baru+s[b:]
open('pose.js','w').write(s)
