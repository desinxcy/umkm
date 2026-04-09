# RuangUsaha 🏢

RuangUsaha adalah sebuah platform web *modern* berbasis direktori dan layanan agregator pemberdayaan Usaha Mikro, Kecil, dan Menengah (UMKM) mandiri kelas atas yang dirancang khusus untuk ekosistem tata negara dan penggerakan ekonomi di wilayah Bontang. 

Aplikasi ini memfasilitasi ruang promosi yang elegan, penjelajahan bisnis lokal (katalog terintegrasi) untuk pelanggan, dan juga wadah bagi para pemilik UMKM (*Business Owner*) maupun *Admin* pemerintah untuk menata etalase produk mereka dengan visual apik layaknya *Software as a Service* (SaaS).

## 🌟 Fitur Utama

- **Antarmuka Publik (*Public Portal*)**
  - **Beranda (Landing Page):** Desain menakjubkan dengan navigasi intuitif. Menampilkan ragam wirausaha andalan.
  - **Daftar UMKM & Kategori:** Pencarian pintar melalui filter berbasis grid memikat dan kartu informatif profil bisnis.
  - **Blog & Berita Terkini:** Tempat memantau wawasan, edukasi, liputan, dan berita termutakhir UMKM Bontang.

- **Autentikasi Aman & Adaptif**
  - **UI Registration Berantai:** Alur otentikasi spesifik bagi pemilik UMKM, termasuk informasi registrasi usaha, *state* validasi (*hourglass*), disajikan via *UI seamless*.
  - **Panel Login Multi-Role:** Masuk secara terpisah bagi *Admin* dan *User* dilengkapi fitur *Reset Password*.

- **Dasbor Pengguna UMKM (*Business Owner Suite*)**
  - **Manajemen Etalase:** Panel khusus *owner* untuk menavigasi, menambah (*Add*), mengganti, serta menyortir deretan menu produk dan mengunggah pameran gambar dari usaha mereka.
  
- **Dasbor Administrator Tatausaha**
  - **Dashboard Metrik:** Memvisualisasikan lalu-lintas metrik komprehensif, pendaftaran menunggu (*Pending*), dsb.
  - **Data Management:** Direktori tabel komprehensif peninjauan status (Badge) dan integrasi data para perintis UMKM.

---

## 🛠️ Tech Stack & Ekosistem Desain

- **Core & Kompilasi:** React 18 + Vite JS (Kinerja *Hot Module Replacement* tercepat).
- **Sistem Routing:** `react-router-dom` (Peralihan modul secara Single Page Application tanpa *loading screen*).
- **Pewarnaan & Desain:** Penataan *Vanilla CSS* Mutakhir dengan *Global Variables* (*design system token*) yang memastikan warna tetap sinergis, responsif serta adaptasi resolusi ke Layar Gawai (*Mobile-First Constraints*).
- **Ikonography:** Estetika vektor ikon modern menggunakan pustaka `lucide-react`.

---

## 🚀 Panduan Instalasi (Bagi Developer / Teman)

Gunakan instruksi ini untuk rekan, asisten, atau kolaborator Anda guna menyalakan proyek RuangUsaha di Desktop / Laptop mereka:

**Prasyarat**
Harap pastikan lingkungan mesin sudah terpasang Node.js generasi terbaru.

**Langkah 1: Membuka Folder**
Setelah mengunduh (Download ZIP) dan mengekstrak proyek ini, atau melakukan `git clone`. Tarik/Buka folder direktori proyek ke dalam Text Editor seperti **Visual Studio Code**.

**Langkah 2: Membuka Terminal Editor**
Buka panel terminal di VS Code (tekan `Ctrl + \`` atau `Terminal -> New Terminal`).

**Langkah 3: Menginstal Ekstensi Dependensi**
Unduh library penunjang `node_modules`-nya yang dimandatkan, jalankan sintaks:
```bash
npm install
```

**Langkah 4: Menyalakan Mesin Development**
Tembakkan situs web melalui server lokal *Vite*, jalankan sintaks:
```bash
npm run dev
```

**Langkah 5: Tinjau di Browser**
Di panel terminal Anda akan mendapati pesan sukses `➜ Local: http://localhost:5173/` dsb. Tahan tombol **CTRL** lalu klik pada *link Local*  tersebut untuk membuka *browser* Anda dan mengagumi mahakarya Anda.

---
© 2025 Hak Cipta - RuangUsaha Kelompok UI/UX / Front-End Dev.
