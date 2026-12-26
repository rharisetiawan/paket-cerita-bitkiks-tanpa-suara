# Paket Cerita BitKids Tanpa Suara

80 cerita pendek untuk anak: tanpa dubbing, hanya teks di layar dan efek suara. Tokohnya Kubi dan Oyen.

## Isi

- `80 Cerita BitKids Tanpa Suara.docx`: semua cerita lengkap dengan sketsa.
- `Prompt 1` sampai `Prompt 8`: prompt gambar per kelompok cerita.
- `sketsa/`: sketsa empat adegan tiap cerita.
- `video/`: video clay yang sudah jadi, 20 dari 80 cerita (1080×1920).
- `video/B01` sampai `B05`: lima cerita baru di luar 80 cerita, dengan bentuk Kubi yang baru: Domino Berbaris, Bayangan Raksasa, Tiga Warna Ajaib, Boneka Berparasut, Sandi Rahasia.
- `alat/`: naskah semua cerita (`semua.js`) dan pembuat dokumen serta sketsa.
- `video/alat-clay/`: pembuat video clay. `video/alat/` adalah versi 2D awal.

## Membuat video

Perlu Node.js, Playwright dengan Chromium, Python 3 dengan numpy, ffmpeg, dan ImageMagick.

```bash
cd video/alat-clay
npm install
npm run bangun
KERJA=$PWD/kerja KODE=penutup node render2.js semua 8   # sekali saja
bash uji.sh T33 1.4,6,26 3                              # contoh beberapa detik
bash lima.sh lima.log T33                               # render penuh dan periksa
bash gabung.sh T33 "Ulat Mencari Kamar"                 # gabung jadi mp4
NAMA="clay Kubi baru" bash gabung.sh T33 "Ulat Mencari Kamar"   # sama, dengan akhiran nama lain
```

Hasil sementara masuk ke `video/alat-clay/kerja/`, yang tidak ikut disimpan di sini. Cerita baru: tambahkan `Txx.js`, daftarkan di `utama.js`, lalu jalankan `npm run bangun` lagi. Gambar T03 dibuat dari `clay.js` lewat `render.js` (dijalankan otomatis oleh `lima.sh`), dan suaranya dari `suara.py`.

Bentuk Kubi diatur oleh `kubi()` di `mesin_tambah.js`. Video `T..` dengan akhiran `clay Kubi baru` memakai bentuk baru; yang berakhiran `clay` saja adalah versi lama.

Nyalakan label AI saat mengunggah video.
