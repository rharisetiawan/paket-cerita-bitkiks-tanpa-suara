# tunggu.sh KODE "Judul" : tunggu gambar lengkap, lalu gabung
A=$(cd "$(dirname "$0")" && pwd); K=${KERJA:-$A/kerja}; mkdir -p "$K"; L=$K/${LOG:-lima.log}; sleep 5
until grep -q "^$1 selesai 360" $L 2>/dev/null; do grep -q "^$1 selesai" $L 2>/dev/null && { echo "$1 KURANG"; exit 1; }; sleep 4; done
bash "$A/gabung.sh" $1 "$2"
