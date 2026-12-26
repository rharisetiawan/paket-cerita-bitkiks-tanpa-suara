# lima.sh LOG KODE... : render penuh tiap cerita, periksa gambar rusak, ulangi yang rusak
A=$(cd "$(dirname "$0")" && pwd); K=${KERJA:-$A/kerja}; mkdir -p "$K"; L=$K/$1; shift; cd "$A"; rm -f $L; export KERJA=$K
for c in "$@"; do export KODE=$c; D=$K/$c; R="render2.js"; [ $c = T03 ] && { D=$K/kubi-oyen; R="render.js"; }; for i in 0 1 2 3; do BAGIAN=$i/4 node $R semua 8 2>&1 | grep -iE "err" & done; wait
 for n in 1 2 3; do r=$(python3 cek_gambar.py --daftar $D); [ -z "$r" ] && break; echo "$c putaran $n, gambar rusak: $r"; for f in $r; do rm -f $D/f$(printf %04d $f).jpg; done; node $R semua 8 2>&1 | grep -iE "err"; done
 python3 cek_gambar.py $D; echo "$c selesai $(ls $D | grep -c 'jpg$') $(date +%T)" | tee -a $L; done
