// Menggabungkan semua cerita menjadi 8 tema x 10 cerita, format seragam
const L=require('./cerita.js').cerita, B=[1,2,3,4].map(i=>require('./baru'+i+'.js'));
const ambil=k=>B.flatMap(m=>m[k]||[]);
const D4=["0–7","7–14","14–22","22–30"];
const pjg=L.map(s=>({judul:s.judul,belajar:s.pesan,latar:'',durasi:s.durasi,musik:s.musik,caption:s.caption+"\n"+s.tagar,wa:s.wa,
 tanya:{ "Jembatan Semut":"Selain stik es krim, jembatannya bisa dibuat dari apa?","Cermin Kubi":"Kalau urutannya putar, tepuk, lompat, gerakannya bagaimana? Coba peragakan.","Payung Bocor":"Sebelum menambal, bagaimana cara menemukan letak lubangnya?"}[s.judul],
 adegan:s.adegan.map(a=>({t:a.t,teks:a.teks,aksi:a.aksi,bunyi:a.bunyi,g:a.g,k:a.k}))}));
const pendek=a=>a.map(s=>({...s,durasi:"30 detik",caption:s.caption+"\n#BitKids #NgodingItuSeru #BelajarSambilBermain #AnakSD #ParentingIndonesia",
 adegan:s.adegan.map((x,i)=>({t:D4[i],teks:x[0],aksi:x[1],g:s.latar+" "+x[2],k:x[3]}))}));
const T=[["Berpikir ala Programmer","Urutan, pola, pengulangan, aturan, dan mencari kesalahan",[...pjg,...pendek(ambil('coding'))]],
["Angka dan Logika Hitung","Pecahan, ukuran, simetri, dan mengurutkan lewat benda sehari-hari",pendek(ambil('angka'))],
["Percobaan Sains","Percobaan rumahan yang bisa ditiru bersama Ayah Bunda",pendek(ambil('sains'))],
["Alam dan Lingkungan","Tanaman, hewan, air, tanah, dan sampah",pendek(ambil('alam'))],
["Tubuh Sehat dan Aman","Kebiasaan sehat beserta alasannya",pendek(ambil('tubuh'))],
["Cerdas Digital dan AI","Memakai gawai dan AI dengan aman dan kritis",pendek(ambil('digital'))],
["Cerdas Mengelola Perasaan","Emosi, kerja sama, dan kebiasaan baik",pendek(ambil('hati'))],
["Berpikir Kritis","Mencari bukti, menguji janji, dan bertanya dengan tepat",pendek(ambil('kritis'))]];
let n=0;
module.exports=T.map(([nama,ket,c],i)=>({no:i+1,nama,ket,cerita:c.map(s=>({...s,id:"T"+String(++n).padStart(2,'0')}))}));
