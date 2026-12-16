# Website Pendaftaran Anggota Organisasi (HMSI Unpam Serang)

Proyek Ujian Akhir Semester (UAS) Mata Kuliah **Pemrograman Web 1** — Program Studi Sistem Informasi S-1, Universitas Pamulang Kampus Serang.

## Identitas Mahasiswa
- Nama: Badrusalam Marhabandi
- NIM: 241091700208
- Nomor Absensi: 4
- Tema Proyek: Website Pendaftaran Anggota Organisasi

---

## Deskripsi & Tujuan Pengembangan
Website ini merupakan portal informasi dan pendaftaran calon anggota baru **HMSI (Himpunan Mahasiswa Sistem Informasi)** Universitas Pamulang Kampus Serang. Tujuan pengembangannya adalah menyediakan navigasi halaman yang terstruktur (Beranda, Tentang, Persyaratan, Divisi, Daftar, dan Daftar Anggota), informasi organisasi, daftar divisi dinamis, formulir pendaftaran tervalidasi, serta pengelolaan daftar calon anggota secara interaktif di sisi klien.

## Daftar Fitur Utama
1. **Navigasi Multi-Halaman (SPA Routing)**: Perpindahan halaman terpisah untuk **Beranda**, **Tentang**, **Persyaratan**, **Divisi**, **Daftar**, dan **Daftar Anggota** tanpa memuat ulang seluruh halaman, lengkap dengan indikator halaman aktif dan badge jumlah pendaftar.
2. **Persyaratan & FAQ Interaktif**: Menampilkan syarat calon anggota dan tanya jawab (FAQ) dengan efek animasi `.slideToggle()` dari jQuery.
3. **Halaman Divisi Dinamis (jQuery AJAX)**: Mengambil data dari file `data/divisi.json` menggunakan `$.ajax()` tanpa memuat ulang halaman, lengkap dengan tombol **Pilih Divisi** yang otomatis mengarahkan ke halaman **Daftar**.
4. **Halaman Daftar (Formulir Tervalidasi)**: Memeriksa kelengkapan kolom wajib (`*`), panjang nama, format & duplikasi NIM (`for` + `break`), format email, nomor telepon (`08`/`628`), jadwal wawancara, dan motivasi bergabung menggunakan `preventDefault()`.
5. **Halaman Daftar Anggota (Pengelolaan Data)**: Menyimpan data pendaftar ke dalam `Array` dan `localStorage`, dilengkapi pencarian real-time (`.keyup()`), filter divisi (`continue`), modal detail pendaftar (`.fadeIn()`), dan penghapusan data dinamis (`.on()` + `.remove()`).

## Teknologi yang Digunakan
- **HTML5**: Struktur dokumen semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) dan formulir aksesibel.
- **CSS3**: Sticky navbar, Flexbox & Grid responsif (desktop, tablet, smartphone).
- **JavaScript (ES6+)**: Variabel, tipe data, operator, percabangan, fungsi, array, perulangan (`for`, `break`, `continue`), manipulasi DOM, `addEventListener()`, `history.replaceState()`, dan `localStorage`.
- **jQuery (v3.7.1 CDN)**: Selector ID/class/tag, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.slideToggle()`, `.fadeIn()`, `.fadeOut()`, `.click()`, `.keyup()`, `.focus()`, `.blur()`, `.mouseenter()`, `.mouseleave()`, dan `.on()`.
- **AJAX & JSON**: Pengambilan data asinkron dari `data/divisi.json` menggunakan `$.ajax()`.

## Struktur Folder Proyek
```text
proyek-uas-web1-absen04/
├── index.html          # Halaman utama & wadah multi-halaman
├── css/
│   └── style.css       # Stylesheet tampilan & responsivitas
├── js/
│   └── app.js          # Logika navigasi halaman, DOM, jQuery, dan AJAX
├── data/
│   └── divisi.json     # Sumber data divisi organisasi untuk AJAX
└── README.md           # Dokumentasi proyek
```

## Petunjuk Menjalankan Website
Karena website ini menggunakan fitur **AJAX (`$.ajax()`)** untuk membaca file lokal `data/divisi.json`, jalankan melalui web server lokal agar tidak terblokir kebijakan CORS browser:
1. Buka folder proyek di **Visual Studio Code**.
2. Pasang ekstensi **Live Server**, lalu klik kanan pada `index.html` dan pilih **Open with Live Server**.
3. Alternatif melalui terminal Python:
   ```bash
   python3 -m http.server 8000
   ```
   Lalu buka `http://localhost:8000` di browser.

## Tautan Website (GitHub Pages)
- **Live Website**: [Tempelkan tautan GitHub Pages Anda di sini]

## Screenshot Tampilan Website
![Tampilan Beranda](data/Beranda.png)
![Tampilan Pendaftaran](data/Pendaftaran.png)
![Tampilan Persyaratan](data/Persyaratan.png)
![Tampilan Handphone](data/Tampilan Handphone.png)

## Tautan Video Tutorial
- **Video Tutorial & Demonstrasi**: [Tempelkan tautan Google Drive / YouTube Unlisted Anda di sini]
