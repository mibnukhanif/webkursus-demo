# Panduan Mengubah Halaman Website Pintar Komputer

Panduan ini menjelaskan cara mengubah teks, nomor WhatsApp, alamat, daftar program kursus, harga, testimoni, foto, warna, serta cara deploy ulang website **Pintar Komputer** ke Vercel.

---

## 1. Struktur File Penting

Sebagian besar data website sudah dipusatkan di satu file agar mudah diubah tanpa perlu mengedit banyak kode tampilan:

| File | Fungsi |
| :--- | :--- |
| `src/data/courseData.ts` | **Pusat data utama**: kontak WhatsApp, email, alamat, jam buka, daftar program kursus, harga, kurikulum, fasilitas, testimoni, jadwal, dan path gambar. |
| `src/components/HeroSection.tsx` | Judul besar bagian atas (*Hero*), subjudul, badge kuning, dan tulisan sudut kanan atas. |
| `src/components/Header.tsx` | Menu navigasi atas & pesan otomatis tombol **Chat WhatsApp** di header. |
| `src/components/ProgramsSection.tsx` | Tampilan bagian **Pilihan Program Kursus**. |
| `src/components/FacilitiesSection.tsx` | Tampilan bagian **Fasilitas Lengkap** & teks di foto lab komputer. |
| `src/components/TestimonialsSection.tsx` | Tampilan bagian **Testimoni Lulusan**. |
| `src/components/LocationAndCtaSection.tsx` | Kartu **Lokasi Kursus**, peta mini, dan banner **Daftar Sekarang!**. |
| `src/components/Modals.tsx` | **Semua Popup (Modal)**: Popup Detail Program & Popup Formulir Pendaftaran Kelas. |
| `src/utils/courseLogic.ts` | Aturan validasi formulir pendaftaran, format kode booking (`PK-...`), dan pembuat link WhatsApp. |
| `src/components/Footer.tsx` | Footer bawah, tautan media sosial, slogan, dan teks hak cipta (*copyright*). |
| `src/assets/images/` | Folder tempat menyimpan seluruh foto website. |
| `index.html` | Judul tab browser (`<title>`), deskripsi SEO, dan pilihan font Google Fonts. |
| `vercel.json` | Konfigurasi agar deploy ke Vercel berjalan lancar tanpa error 404. |

---

## 2. Mengubah Nomor WhatsApp, Email, Alamat & Jam Operasional

Buka file **`src/data/courseData.ts`**, lalu cari bagian `CONTACT_INFO`:

```ts
export const CONTACT_INFO = {
  brandName: 'Pintar Komputer',
  phoneDisplay: '0812-3456-7890',        // Nomor yang ditampilkan di footer
  whatsappNumber: '6281234567890',       // Nomor WA tujuan (format 62 tanpa +, spasi, atau tanda hubung)
  email: 'info@pintarkomputer.id',       // Alamat email di footer
  addressLine1: 'Jl. Pendidikan No. 123,',
  addressLine2: 'Kec. Sukamaju, Kota Bandung',
  fullAddress: 'Jl. Pendidikan No. 123, Kec. Sukamaju, Kota Bandung',
  hoursLine1: 'Senin – Sabtu',
  hoursLine2: '(08.00 – 17.00 WIB)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Pendidikan+No.+123+Sukamaju+Bandung',
} as const;
```

> **Catatan:** Untuk `whatsappNumber`, selalu awali dengan kode negara **`62`** (contoh: `081234567890` ditulis `6281234567890`).

---

## 3. Mengubah Program Kursus, Harga, & Kurikulum

Buka file **`src/data/courseData.ts`**, lalu edit array `COURSE_PROGRAMS`.

Setiap program memiliki properti berikut:
- `title`: Nama program (contoh: `Microsoft Office`)
- `shortDescription`: Deskripsi singkat yang muncul di kartu halaman utama
- `duration`: Lama belajar (muncul di pop-up *Pelajari Selengkapnya*)
- `sessions`: Frekuensi pertemuan
- `level`: Tingkatan kelas
- `priceLabel`: Biaya kursus (contoh: `Rp 750.000`)
- `highlights`: Daftar poin keunggulan kelas
- `curriculum`: Daftar materi yang dipelajari

Untuk mengubah pilihan jadwal di formulir pendaftaran, edit bagian `SCHEDULE_OPTIONS` di bagian bawah file yang sama:

```ts
export const SCHEDULE_OPTIONS = [
  'Kelas Pagi (08.30 – 10.30 WIB)',
  'Kelas Siang (13.00 – 15.00 WIB)',
  'Kelas Sore (15.30 – 17.00 WIB)',
  'Kelas Akhir Pekan (Sabtu)',
] as const;
```

---

## 4. Mengubah Daftar Keunggulan Hero & Fasilitas Lab

Masih di file **`src/data/courseData.ts`**:

1. **4 Poin Ceklis di Hero** — edit `HERO_BENEFITS`:
   ```ts
   export const HERO_BENEFITS = [
     'Instruktur Berpengalaman',
     'Materi Lengkap & Terstruktur',
     'Praktik Langsung di Lab Modern',
     'Cocok untuk Pemula',
   ] as const;
   ```
2. **4 Kartu Fasilitas Lab** — edit `LAB_FACILITIES` (`label` untuk judul kartu, `detail` untuk keterangan saat kartu diklik).

---

## 5. Mengubah atau Menambah Testimoni Lulusan

Di file **`src/data/courseData.ts`**, cari `GRADUATE_TESTIMONIALS`:

```ts
{
  id: 'andi',
  name: 'Andi Saputra',
  role: 'Lulusan Office',
  quote: 'Materinya mudah dipahami dan praktiknya langsung...',
  rating: 5,
  avatarUrl: COURSE_IMAGES.graduateAndi, // Opsional; jika dihapus otomatis memakai inisial
  initials: 'AS',
  avatarBg: '#DBEAFE',
}
```

- Anda bisa mengedit teks testimoni yang sudah ada atau menambah objek baru di dalam array tersebut.
- Carousel pada desktop maupun mobile akan otomatis menyesuaikan jumlah testimoni.

---

## 6. Mengganti Foto / Gambar Website

1. Siapkan gambar baru Anda (format `.jpg`, `.png`, atau `.webp`).
2. Simpan file gambar ke dalam folder **`src/assets/images/`**.
3. Buka **`src/data/courseData.ts`** lalu perbarui nama filenya pada objek `COURSE_IMAGES`:
   ```ts
   export const COURSE_IMAGES = {
     heroClassroom: '/src/assets/images/nama-foto-hero-baru.jpg',
     computerLab: '/src/assets/images/nama-foto-lab-baru.jpg',
     graduateAndi: '/src/assets/images/foto-andi.jpg',
     graduateSiti: '/src/assets/images/foto-siti.jpg',
     graduateBudi: '/src/assets/images/foto-budi.jpg',
     ctaWoman: '/src/assets/images/foto-cta.jpg',
   } as const;
   ```
4. Pastikan ukuran gambar tidak terlalu besar (disarankan di bawah 500 KB per gambar) agar halaman tetap cepat saat dibuka di HP.

---

## 7. Mengubah Teks Judul, Slogan, & Link Media Sosial

- **Judul Tab Browser & Deskripsi Google (SEO):** Edit `<title>` dan `<meta name="description">` di file **`index.html`**.
- **Judul & Subjudul Hero (`Pintar Komputer`, `Belajar Komputer Jadi Mudah...`, `Upgrade Skill...`):** Edit di **`src/components/HeroSection.tsx`**.
- **Teks di Atas Foto Lab (`Lab Komputer Modern & Nyaman`):** Edit di **`src/components/FacilitiesSection.tsx`**.
- **Link YouTube, Facebook, Instagram, TikTok, Slogan & Copyright (`© 2026 Pintar Komputer`):** Edit `socialLinks` dan teks footer di **`src/components/Footer.tsx`**.

---

## 8. Mengubah Warna Utama Website

Website ini menggunakan **Tailwind CSS**. Warna-warna utama yang dipakai di komponen antara lain:
- **Biru Navy Teks Utama:** `#14194A`
- **Ungu / Indigo Aksen Utama:** `#3A24B8` / `#3824B5`
- **Kuning Emas Tombol & Badge:** `#FAD338` – `#F4BA17`
- **Hijau Tombol WhatsApp:** `#24B84A`
- **Navy Gelap Footer:** `#131645`

Untuk mengganti warna, cukup cari kode warna hex tersebut di folder `src/components/` dan ganti dengan kode warna brand Anda.

---

## 9. Pengaturan Semua Popup & Panel Interaktif

Website ini memiliki **2 popup utama (modal)** serta beberapa panel/notifikasi interaktif. Berikut cara mengatur masing-masing:

### A. Popup Detail Program (`ProgramDetailModal`)
- **Kapan muncul:** Saat pengguna menekan tombol **Pelajari Selengkapnya >** pada kartu program atau memilih item dari dropdown **Program** di navigasi atas.
- **Mengubah isi konten (durasi, jadwal, biaya, kurikulum, keunggulan):**
  Buka **`src/data/courseData.ts`** lalu edit objek pada array `COURSE_PROGRAMS` (`duration`, `sessions`, `level`, `priceLabel`, `curriculum`, `highlights`).
- **Mengubah teks judul/label & tombol popup:**
  Buka **`src/components/Modals.tsx`** di dalam komponen `ProgramDetailModal`:
  - Subjudul header atas: `Kurikulum Kursus Offline · {program.level}`
  - Label 3 kotak ringkasan: `Durasi`, `Jadwal`, `Biaya Kursus`
  - Judul daftar: `Materi yang Dipelajari` dan `Keunggulan Kelas`
  - Teks tombol bawah: `Tutup` dan `Daftar Program Ini`
  - Warna header popup: ubah kelas gradien `from-[#24197D] via-[#3725B0] to-[#4733C8]`.

### B. Popup Formulir Pendaftaran (`RegistrationModal`)
- **Kapan muncul:** Saat pengguna menekan tombol **Daftar Kelas Sekarang** di Hero, atau menekan tombol **Daftar Program Ini** dari dalam Popup Detail Program.
- **Mengubah teks header, label input, & placeholder:**
  Buka **`src/components/Modals.tsx`** di dalam komponen `RegistrationModal`:
  - Subjudul & judul header: `Kursus Komputer Offline · Kota Bandung`, `Daftar Kelas Sekarang`, dan `Pendaftaran Berhasil!`
  - Label & contoh input (`placeholder`): `Nama Lengkap`, `Nomor WhatsApp Aktif`, `Pilih Program Kursus`, `Jadwal Belajar`, dan `Catatan Tambahan (Opsional)`
  - Pilihan dropdown jadwal diambil otomatis dari `SCHEDULE_OPTIONS` di **`src/data/courseData.ts`**.
  - Program bawaan (*default*) saat dibuka dari tombol Hero adalah `'microsoft-office'` (bisa diganti pada baris `programId: initialProgramId || 'microsoft-office'`).
- **Mengubah aturan validasi & pesan error:**
  Buka **`src/utils/courseLogic.ts`** pada fungsi `validateRegistrationForm`:
  - Panjang minimal nama (default `3` karakter) & pesan errornya.
  - Format nomor WhatsApp (default diawali `08` atau `628`, panjang `10–15` digit) & pesan errornya.
- **Mengubah format kode pendaftaran (`PK-OFF-xxxx`):**
  Buka **`src/utils/courseLogic.ts`** pada fungsi `generateRegistrationCode` lalu ubah awalan `PK-` atau kode singkatan (`OFF`, `DSG`, `INT`).
- **Mengubah layar konfirmasi & pesan tombol WhatsApp setelah daftar:**
  Buka **`src/components/Modals.tsx`** pada bagian `submittedRecord ? (...)`:
  - Ubah teks kotak hijau `Data pendaftaran Anda telah tercatat` dan keterangannya.
  - Ubah isi pesan otomatis tombol **Konfirmasi via WhatsApp** di dalam `buildWhatsAppUrl(...)`:
    ```ts
    `Halo Pintar Komputer! Saya sudah mendaftar dengan kode ${submittedRecord.code}.\nNama: ${submittedRecord.fullName}\nProgram: ${submittedRecord.programTitle}\nJadwal: ${submittedRecord.schedule}`
    ```
- **Data pendaftaran tersimpan di browser (`localStorage`):**
  Pendaftaran disimpan dengan kunci `STORAGE_KEY = 'pintar_komputer_registrations_v1'` di **`src/App.tsx`**.

### C. Panel & Notifikasi Interaktif Lainnya
- **Dropdown Menu Program (Desktop):** Di **`src/components/Header.tsx`**, otomatis menampilkan daftar dari `COURSE_PROGRAMS` saat tombol **Program** diklik.
- **Drawer Menu Mobile:** Di **`src/components/Header.tsx`** bagian `mobileMenuOpen && (...)`, muncul saat ikon garis tiga diklik di layar HP.
- **Panel Detail Fasilitas:** Di **`src/components/FacilitiesSection.tsx`**, muncul di bawah 4 kartu fasilitas saat salah satu kartu diklik. Teks keterangannya diatur pada properti `detail` di `LAB_FACILITIES` (**`src/data/courseData.ts`**).
- **Status "Alamat berhasil disalin":** Di **`src/components/LocationAndCtaSection.tsx`**, muncul saat tombol **Salin Alamat** diklik (durasi tampil `2200` milidetik pada `window.setTimeout`).

### D. Menonaktifkan atau Mengarahkan Langsung ke WhatsApp (Opsional)
Jika suatu saat Anda ingin tombol **Daftar Kelas Sekarang** langsung membuka WhatsApp tanpa menampilkan popup formulir, buka **`src/components/HeroSection.tsx`** lalu ganti `<button onClick={onOpenRegistration}>` menjadi tautan `<a href={buildWhatsAppUrl(...)} target="_blank" rel="noopener noreferrer">`.

---

## 10. Menjalankan Secara Lokal & Mengecek Error Sebelum Upload

Jalankan perintah berikut di terminal dari folder root proyek:

```bash
# 1. Install dependensi (hanya perlu sekali di awal)
npm install

# 2. Jalankan mode preview pengembangan di http://localhost:3000
npm run dev

# 3. Cek apakah ada error TypeScript
npm run lint

# 4. Uji build produksi (sama seperti yang dijalankan Vercel)
npm run build
```

Jika `npm run lint` dan `npm run build` selesai tanpa pesan error, website siap di-deploy.

---

## 11. Cara Deploy ke Vercel

1. Upload (push) proyek ini ke repositori **GitHub / GitLab / Bitbucket** Anda.
2. Masuk ke [vercel.com](https://vercel.com), klik **Add New → Project**, lalu pilih repositori tersebut.
3. Konfigurasi build sudah otomatis terbaca dari file **`vercel.json`**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klik **Deploy** dan tunggu hingga proses selesai. Setiap kali Anda mengedit kode dan melakukan `git push`, Vercel akan memperbarui website secara otomatis.
