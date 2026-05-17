# 📚 Interactive Math Lab - Komposisi Fungsi

Website pembelajaran interaktif untuk materi **Komposisi Fungsi** dengan desain modern, clean, dan futuristik. Website ini menggunakan **multi-page architecture** untuk navigasi yang lebih terstruktur.

## 🎯 Fitur Utama

### 1. **Pembukaan (home.html)**
- Pengenalan topik Komposisi Fungsi
- Penjelasan pentingnya materi dalam matematika
- Desain hero section yang menarik dengan animasi typing

### 2. **Pengertian dan Syarat (pengertian.html)**
- Definisi lengkap komposisi fungsi
- Mekanisme kerja: (g ∘ f)(x) = g(f(x))
- Syarat komposisi: R_f ∩ D_g ≠ ∅
- Visualisasi alur fungsi dengan diagram interaktif

### 3. **Sifat-Sifat (sifat.html)**
- **Tidak Komutatif**: (f ∘ g) ≠ (g ∘ f)
- **Asosiatif**: ((f ∘ g) ∘ h) = (f ∘ (g ∘ h))
- **Elemen Identitas**: (f ∘ I) = f
- Ilustrasi dan contoh untuk setiap sifat

### 4. **Metode Perhitungan (metode.html)**
- **Metode 1**: Menentukan Rumus Komposisi
- **Metode 2**: Menentukan Nilai Komposisi
- Langkah-langkah sistematis dan jelas

### 5. **Contoh Soal (contoh.html)**
Tiga contoh soal lengkap dengan pembahasan detail:
- **Contoh 1**: Menentukan rumus komposisi (g ∘ f)(x)
- **Contoh 2**: Menentukan nilai komposisi (f ∘ g)(-1)
- **Contoh 3**: Menentukan fungsi pembentuk g(x)

### 6. **Simulator (simulator.html)**
- Input fungsi f(x) dan g(x)
- Hitung komposisi secara otomatis
- Tampilkan langkah-langkah perhitungan
- Visualisasi proses

### 7. **Penutup (penutup.html)**
- Ringkasan poin penting
- Motivasi belajar matematika
- Ajakan untuk berlatih

## 🎨 Desain

### Warna
- **Background**: Dark navy dengan gradasi biru-ungu
- **Primary**: Biru neon (#667eea)
- **Accent**: Ungu (#764ba2)
- **Text**: Putih
- **Card**: Glassmorphism (transparan blur)

### Font
- **Poppins** - Font utama untuk seluruh website

### Animasi
- Fade in saat scroll (AOS)
- Hover glow effect
- Button scale animation
- Typing effect pada hero
- Smooth scrolling

## 🛠️ Teknologi

| Komponen | Teknologi |
|----------|-----------|
| Struktur | HTML5 (Multi-page) |
| Styling | Tailwind CSS + Custom CSS |
| Interaktivitas | Vanilla JavaScript |
| Animasi | AOS (Animate On Scroll) |
| Font | Google Fonts (Poppins) |

## 📁 Struktur File

```
mat-web/
├── home.html           # Halaman pembukaan
├── pengertian.html     # Halaman pengertian dan syarat
├── sifat.html          # Halaman sifat-sifat komposisi
├── metode.html         # Halaman metode perhitungan
├── contoh.html         # Halaman contoh soal
├── simulator.html      # Halaman simulator interaktif
├── penutup.html        # Halaman penutup
├── styles.css          # Custom CSS styling
├── common.js           # JavaScript umum (theme, navigation)
├── simulator.js        # JavaScript khusus simulator
├── index.html          # File lama (single page - opsional)
├── script.js           # File lama (opsional)
└── README.md           # Dokumentasi
```

## 🚀 Cara Menggunakan

1. **Buka Website**
   - Double-click file `home.html` untuk memulai
   - Atau buka dengan browser favorit Anda

2. **Navigasi Antar Halaman**
   - Gunakan menu navigasi di bagian atas
   - Klik tombol "Lanjut" atau "Kembali" di bagian bawah setiap halaman
   - Navigasi terstruktur: Pembukaan → Pengertian → Sifat → Metode → Contoh → Simulator → Penutup

3. **Simulator (simulator.html)**
   - Masukkan fungsi f(x) dan g(x)
   - Contoh format: `2*x+1`, `x^2`, `x-3`
   - Operator yang didukung: `+`, `-`, `*`, `/`, `^`
   - Masukkan nilai x
   - Klik "Hitung" untuk melihat hasil
   - Tekan Enter untuk menghitung cepat

4. **Contoh Soal (contoh.html)**
   - Baca soal dengan teliti
   - Pelajari pembahasan langkah demi langkah
   - Pahami setiap langkah perhitungan

## 🔄 Perbedaan dengan Versi Single Page

### Multi-Page (Baru)
✅ Setiap materi di halaman terpisah
✅ Loading lebih cepat per halaman
✅ Lebih mudah di-maintain
✅ URL spesifik untuk setiap topik
✅ Navigasi lebih terstruktur

### Single-Page (Lama - index.html)
- Semua konten dalam satu file
- Scroll panjang
- Cocok untuk presentasi linear

## 🎓 Materi Pembelajaran

### Rumus Utama
```
(g ∘ f)(x) = g(f(x))
```

### Langkah Mengerjakan
1. Fungsi f dikerjakan terlebih dahulu
2. Hasilnya dimasukkan ke fungsi g
3. Hasil akhir adalah komposisi

### Syarat
```
R_f ∩ D_g ≠ ∅
```
Artinya: Hasil dari fungsi pertama harus bisa menjadi input yang valid untuk fungsi kedua.

## 💡 Tips Belajar

1. **Pahami Konsep Dasar**
   - Jangan hanya menghafal rumus
   - Pahami mengapa urutan fungsi penting

2. **Latihan Rutin**
   - Gunakan simulator untuk berlatih
   - Coba berbagai variasi fungsi

3. **Teliti dalam Perhitungan**
   - Perhatikan tanda kurung
   - Kerjakan langkah demi langkah

4. **Verifikasi Jawaban**
   - Cek kembali hasil perhitungan
   - Substitusi untuk memastikan

## 🌟 Fitur Bonus

- **Dark/Light Mode Toggle** 🌙☀️
- **Smooth Scrolling Navigation**
- **Responsive Design** (Mobile-friendly)
- **Glassmorphism UI**
- **Interactive Animations**

## 📱 Kompatibilitas

Website ini kompatibel dengan:
- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari
- ✅ Mobile Browsers

## 🎯 Tujuan Project

Website ini dibuat untuk:
1. Membantu siswa memahami konsep komposisi fungsi
2. Menyediakan visualisasi interaktif
3. Membuat pembelajaran matematika lebih menyenangkan
4. Memberikan latihan soal dengan pembahasan lengkap

## 📞 Support

Jika ada pertanyaan atau saran, silakan hubungi pembuat website.

## 📄 Lisensi

Project ini dibuat untuk tujuan edukasi.

---

**Made with love for better learning**

*"Matematika adalah bahasa yang digunakan Tuhan untuk menulis alam semesta." - Galileo Galilei*
