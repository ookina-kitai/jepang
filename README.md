# Kotoba Sprint (versi website)

Aplikasi hafalan kosakata Jepang: kartu berulang (spaced repetition), perubahan kata, partikel, kanji, susun kalimat, dan simulasi JFT. Tidak butuh server atau database: hanya file statis (HTML, CSS, JavaScript).

## Isi folder
- `index.html`: halaman utama
- `style.css`: tampilan (mode terang dan gelap otomatis)
- `app.js`: seluruh logika, kosakata, dan bank soal
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`: agar bisa dipasang di layar utama ponsel dan dipakai offline

## Menjalankan di komputer
Buka `index.html` di browser. Untuk mencoba mode offline dan pemasangan, jalankan server lokal di folder ini:

    python3 -m http.server 8000

lalu buka http://localhost:8000

## Memasang di internet (gratis)
Fitur pasang dan offline butuh HTTPS; ketiga layanan ini sudah menyediakannya.

1. **Netlify (paling mudah):** buka app.netlify.com/drop, lalu seret folder ini ke halaman itu.
2. **GitHub Pages:** unggah isi folder ke repositori baru, lalu Settings, Pages, pilih branch `main` dan folder `/ (root)`.
3. **Cloudflare Pages atau Vercel:** hubungkan repositori yang sama, tanpa perintah build, folder output `/`.

## Mengubah materi (semua di `app.js`)
- **Kosakata**, objek `raw`: satu baris per kata, format `tulisan|bacaan|arti|grup`. Grup (1, 2, atau 3) hanya untuk kata kerja. Bacaan boleh dikosongkan kalau sama dengan tulisan. Tambahkan kata baru di akhir daftar tiap kategori supaya progres lama tidak bergeser.
- **Arti kanji**, string `KJ`: format `漢:arti;`. Beri arti untuk setiap kanji yang muncul di kosakata.
- **Bank soal** (satu baris per soal):
  - `PT` (partikel) dan `CL` (isi kalimat): `kalimat dengan ＿|jawaban|pengecoh1,pengecoh2,pengecoh3|penjelasan`
  - `SB` (susun kalimat): `potongan1/potongan2/potongan3|terjemahan`
  - `AC` (anak kalimat): `kalimat1|kalimat2|gabungan benar|salah1,salah2,salah3|penjelasan`
  - `EX` (ungkapan): `situasi|ucapan benar|pengecoh1,pengecoh2,pengecoh3|penjelasan`
  - `LN` (menyimak) dan `RD` (membaca): `teks|pertanyaan|jawaban|pengecoh1,pengecoh2,pengecoh3|terjemahan`

## Catatan
- Progres tersimpan di `localStorage` browser (kunci `kotoba6`), jadi terpisah per perangkat dan per alamat situs. Tombol "Reset progres" di aplikasi menghapusnya.
- Service worker memperbarui file di latar belakang; versi baru terlihat saat situs dibuka lagi. Ganti `kotoba-v1` di `sw.js` (misalnya `kotoba-v2`) kalau ingin memaksa cache lama dibersihkan.
- Suara latihan menyimak memakai suara Jepang bawaan perangkat; tidak semua perangkat memilikinya.
- Kosakata dan pola kalimat dipilih dari materi Irodori (c) The Japan Foundation. Untuk belajar pribadi tidak masalah; kalau situs dibuka untuk umum, periksa dulu ketentuan penggunaannya atau ganti isinya dengan materi buatan sendiri.
