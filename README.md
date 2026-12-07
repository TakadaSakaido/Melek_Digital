# Melek Digital

Website edukasi statis yang dirancang untuk meningkatkan pemahaman masyarakat mengenai keamanan, etika, dan literasi dalam menggunakan teknologi digital. Materi disajikan secara ringkas, praktis, dan mudah dipahami oleh siapa saja.

Proyek ini dibuat untuk memenuhi tugas **UAS Pemrograman Web 1**.

---

## ✨ Fitur Utama

* **Simulasi SMS Phishing Interaktif (Home):** Pengunjung dapat menekan bagian-bagian mencurigakan pada contoh pesan penipuan untuk melihat penjelasan tanda bahayanya secara langsung.
* **5 Kategori Topik Utama:**
  * **Online Scams:** Mengenali phishing, penipuan online, dan situs palsu.
  * **Privacy & Security:** Pembuatan password kuat, 2FA, dan perlindungan data.
  * **Digital Literacy:** Cara mengenali berita palsu (hoaks) dan langkah cek fakta.
  * **Understanding Technology:** Cara kerja algoritma media sosial dan pelacakan cookies.
  * **Digital Ethics:** Pencegahan cyberbullying, hak cipta, dan kesadaran jejak digital.
* **Pencarian & Filter Artikel (Learn):** Fitur pencarian *real-time* berdasarkan kata kunci dan tombol filter kategori untuk memudahkan eksplorasi materi.
* **Form Pendapat & Masukan (About):** Pengunjung dapat mengirim pendapat, saran, atau kritik yang disimpan secara lokal di browser menggunakan `localStorage` (tanpa memerlukan backend/database) serta dilengkapi sanitasi input untuk mencegah XSS.
* **Desain Responsif & Tema Gelap:** Tampilan modern berbasis *dark mode* yang nyaman dibaca di berbagai ukuran layar (desktop maupun perangkat mobile) serta mendukung aksesibilitas (`prefers-reduced-motion`).

---

## 🛠️ Teknologi yang Digunakan

* **HTML5:** Struktur halaman semantik (`index.html`, `learn.html`, `about.html`).
* **CSS3:** Styling kustom dengan CSS Variables, CSS Grid, Flexbox, dan desain responsif (`style.css`).
* **Vanilla JavaScript (ES6+):** Manipulasi DOM dinamis, rendering komponen navbar/footer/kartu artikel, logika pencarian/filter, dan penyimpanan `localStorage` (`script.js`).
* **GitHub Pages:** Siap di-hosting secara statis tanpa konfigurasi server.

---

## 📂 Struktur Folder

```text
melek-digital/
├── index.html          # Halaman utama (Hero, simulasi SMS, kategori, artikel pilihan)
├── learn.html          # Halaman daftar materi lengkap dengan pencarian & filter
├── about.html          # Halaman informasi proyek & form masukan pengunjung
├── style.css           # File stylesheet utama (tema gelap & responsif)
├── script.js           # Data artikel & logika interaktif website
├── images/             # Folder aset gambar untuk kategori dan artikel
└── README.md           # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan Proyek

Karena website ini bersifat statis (tanpa backend), Anda dapat menjalankannya dengan sangat mudah:

1. **Clone atau unduh** repositori ini ke komputer Anda.
2. Buka folder proyek, lalu klik dua kali pada file **`index.html`** untuk membukanya langsung di browser pilihan Anda.
3. *(Opsional)* Jika menggunakan VS Code, Anda dapat menggunakan ekstensi **Live Server** untuk menjalankannya di server lokal.

---

## 📝 Cara Menambah atau Mengubah Artikel

Seluruh data kategori dan artikel tersimpan di dalam file `script.js` pada array `ARTICLES`. Untuk menambah artikel baru, cukup tambahkan objek baru dengan format berikut:

```javascript
{
  c: "scam", // Pilihan kategori: scam, privacy, literacy, tech, ethics
  img: "images/nama-gambar.jpg",
  t: "Judul Artikel",
  s: "Ringkasan singkat artikel.",
  b: "Isi lengkap artikel yang akan muncul saat pengunjung menekan 'Baca selengkapnya'."
}
```

---

## 👤 Pembuat

* **Nama:** Fauzan Alzuardi
* **NIM:** 241011401127
* **Mata Kuliah:** Pemrograman Web 1 (2026)
