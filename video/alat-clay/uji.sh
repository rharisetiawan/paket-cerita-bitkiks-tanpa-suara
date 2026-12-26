# uji.sh KODE detik,detik,... : bangun ulang lalu render contoh jadi satu lembar
A=$(cd "$(dirname "$0")" && pwd); K=${KERJA:-$A/kerja}; mkdir -p "$K"; cd "$A"
KERJA=$K KODE=$1 timeout ${W:-110} node render2.js $2 3 2>&1 | head -5; cd $K/uji2; montage $(ls $1-*.jpg | head -$(echo $2 | tr ',' '\n' | wc -l)) -tile ${3:-6}x -geometry 330x+3+3 ../l-$1.jpg
