# lima.sh LOG KODE... : render penuh tiap cerita, periksa gambar rusak, ulangi yang rusak
A=$(cd "$(dirname "$0")" && pwd); K=${KERJA:-$A/kerja}; mkdir -p "$K"; L=$K/$1; shift; cd "$A"; rm -f $L; export KERJA=$K
for c in "$@"; do export KODE=$c; for i in 0 1 2 3; do BAGIAN=$i/4 node render2.js semua 8 & done; wait
 for n in 1 2 3; do r=$(python3 cek_gambar.py --daftar $K/$c); [ -z "$r" ] && break; echo "$c putaran $n, gambar rusak: $r"; for f in $r; do rm -f $K/$c/f$(printf %04d $f).jpg; done; node render2.js semua 8; done
 python3 cek_gambar.py $K/$c; echo "$c selesai $(ls $K/$c | grep -c 'jpg$') $(date +%T)" | tee -a $L; done
