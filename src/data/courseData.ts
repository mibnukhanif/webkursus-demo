export type ProgramId = 'microsoft-office' | 'desain-grafis' | 'dasar-internet';

export interface CourseProgram {
  id: ProgramId;
  title: string;
  shortDescription: string;
  cardTheme: 'blue' | 'amber' | 'mint';
  duration: string;
  sessions: string;
  level: string;
  priceLabel: string;
  scheduleSummary: string;
  highlights: string[];
  curriculum: string[];
}

export interface FacilityItem {
  id: string;
  label: string;
  iconKey: 'monitor' | 'wifi' | 'printer' | 'ac';
  detail: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarUrl?: string;
  initials: string;
  avatarBg: string;
}

export const COURSE_IMAGES = {
  heroClassroom: '/src/assets/images/hero_computer_class_1796183201513.jpg',
  computerLab: '/src/assets/images/modern_computer_lab_1796183203976.jpg',
  graduateAndi: '/src/assets/images/graduate_andi_1796183224598.jpg',
  graduateSiti: '/src/assets/images/graduate_siti_1796183223600.jpg',
  graduateBudi: '/src/assets/images/graduate_budi_1796183225638.jpg',
  ctaWoman: '/src/assets/images/cta_woman_yellow_1796183227859.jpg',
} as const;

export const CONTACT_INFO = {
  brandName: 'Pintar Komputer',
  phoneDisplay: '0812-3456-7890',
  whatsappNumber: '6281234567890',
  email: 'info@pintarkomputer.id',
  addressLine1: 'Jl. Pendidikan No. 123,',
  addressLine2: 'Kec. Sukamaju, Kota Bandung',
  fullAddress: 'Jl. Pendidikan No. 123, Kec. Sukamaju, Kota Bandung',
  hoursLine1: 'Senin – Sabtu',
  hoursLine2: '(08.00 – 17.00 WIB)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Pendidikan+No.+123+Sukamaju+Bandung',
} as const;

export const HERO_BENEFITS = [
  'Instruktur Berpengalaman',
  'Materi Lengkap & Terstruktur',
  'Praktik Langsung di Lab Modern',
  'Cocok untuk Pemula',
] as const;

export const COURSE_PROGRAMS: CourseProgram[] = [
  {
    id: 'microsoft-office',
    title: 'Microsoft Office',
    shortDescription: 'Word, Excel, PowerPoint dari dasar hingga mahir.',
    cardTheme: 'blue',
    duration: '1 Bulan (12 Pertemuan)',
    sessions: '3x seminggu · 90 menit/sesi',
    level: 'Pemula hingga Siap Kerja',
    priceLabel: 'Rp 750.000',
    scheduleSummary: 'Pagi / Siang / Sore / Akhir Pekan',
    highlights: [
      '1 Peserta 1 Komputer — praktik penuh setiap sesi',
      'Modul cetak & file latihan administrasi perkantoran',
      'Sertifikat resmi kelulusan Pintar Komputer',
    ],
    curriculum: [
      'Microsoft Word: Surat resmi, laporan, mail merge, daftar isi otomatis',
      'Microsoft Excel: Rumus dasar & lanjutan (SUM, IF, VLOOKUP, PivotTable)',
      'Microsoft PowerPoint: Desain slide presentasi rapi & infografis bisnis',
      'Studi Kasus Akhir: Simulasi administrasi & laporan bulanan kantor',
    ],
  },
  {
    id: 'desain-grafis',
    title: 'Desain Grafis',
    shortDescription: 'Photoshop, Illustrator, CorelDRAW dan lainnya.',
    cardTheme: 'amber',
    duration: '6 Minggu (16 Pertemuan)',
    sessions: '3x seminggu · 120 menit/sesi',
    level: 'Pemula hingga Portofolio',
    priceLabel: 'Rp 1.150.000',
    scheduleSummary: 'Pagi / Siang / Sore / Akhir Pekan',
    highlights: [
      'Bimbingan langsung dari praktisi desain kreatif',
      'Belajar membuat logo, poster, feed sosial media & kemasan',
      'Sertifikat & review portofolio karya pribadi',
    ],
    curriculum: [
      'Dasar Desain: Tipografi, komposisi warna, dan layout visual',
      'Adobe Photoshop: Retouching foto, manipulasi gambar, banner promosi',
      'Adobe Illustrator & CorelDRAW: Ilustrasi vektor, logo brand, brosur siap cetak',
      'Proyek Portofolio: Paket branding UMKM lengkap siap pakai',
    ],
  },
  {
    id: 'dasar-internet',
    title: 'Dasar Internet',
    shortDescription: 'Browsing, Email, YouTube, dan keamanan online.',
    cardTheme: 'mint',
    duration: '3 Minggu (8 Pertemuan)',
    sessions: '2–3x seminggu · 90 menit/sesi',
    level: 'Khusus Pemula Total',
    priceLabel: 'Rp 450.000',
    scheduleSummary: 'Pagi / Siang / Sore / Akhir Pekan',
    highlights: [
      'Materi ramah pemula dari nol — sabar & tidak terburu-buru',
      'Praktik kelola Gmail, Google Drive, dan dokumen cloud',
      'Edukasi aman bertransaksi & menghindari penipuan online',
    ],
    curriculum: [
      'Pengenalan Komputer & Browsing Efektif di Chrome/Edge',
      'Email Profesional (Gmail): Kirim lampiran, atur folder, kontak',
      'Google Workspace & YouTube: Penyimpanan cloud, Google Docs & rapat online',
      'Keamanan Digital: Sandi kuat, verifikasi 2 langkah, mengenali link phishing',
    ],
  },
];

export const LAB_FACILITIES: FacilityItem[] = [
  {
    id: 'komputer',
    label: 'Komputer Modern',
    iconKey: 'monitor',
    detail: 'PC layar lebar 24 inci spesifikasi terbaru — 1 peserta 1 unit komputer.',
  },
  {
    id: 'internet',
    label: 'Akses Internet Cepat',
    iconKey: 'wifi',
    detail: 'Koneksi fiber optik stabil untuk praktik browsing, cloud, dan riset desain.',
  },
  {
    id: 'printer',
    label: 'Printer & Scanner',
    iconKey: 'printer',
    detail: 'Fasilitas cetak tugas, latihan surat menyurat, dan pemindaian dokumen langsung.',
  },
  {
    id: 'ac',
    label: 'Ruang Ber-AC',
    iconKey: 'ac',
    detail: 'Ruang kelas sejuk, bersih, pencahayaan nyaman, dan kursi ergonomis.',
  },
];

export const GRADUATE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'andi',
    name: 'Andi Saputra',
    role: 'Lulusan Office',
    quote:
      'Materinya mudah dipahami dan praktiknya langsung. Sekarang saya lebih percaya diri menggunakan komputer.',
    rating: 5,
    avatarUrl: COURSE_IMAGES.graduateAndi,
    initials: 'AS',
    avatarBg: '#DBEAFE',
  },
  {
    id: 'siti',
    name: 'Siti Nurhaliza',
    role: 'Lulusan Desain Grafis',
    quote: 'Pengajarnya ramah dan sabar. Sangat cocok untuk pemula seperti saya.',
    rating: 5,
    avatarUrl: COURSE_IMAGES.graduateSiti,
    initials: 'SN',
    avatarBg: '#EDE9FE',
  },
  {
    id: 'budi',
    name: 'Budi Santoso',
    role: 'Lulusan Internet',
    quote: 'Tempatnya nyaman, fasilitasnya lengkap. Rekomended banget!',
    rating: 5,
    avatarUrl: COURSE_IMAGES.graduateBudi,
    initials: 'BS',
    avatarBg: '#DCFCE7',
  },
  {
    id: 'rina',
    name: 'Rina Kusuma',
    role: 'Lulusan Office',
    quote:
      'Dari yang belum pernah pakai Excel sama sekali, sekarang sudah lancar menyusun laporan kerja kantor sendiri.',
    rating: 5,
    initials: 'RK',
    avatarBg: '#E0E7FF',
  },
  {
    id: 'fajar',
    name: 'Fajar Pratama',
    role: 'Lulusan Desain Grafis',
    quote:
      'Instruktur membimbing langkah demi langkah sampai bisa bikin logo dan poster promosi usaha keluarga.',
    rating: 5,
    initials: 'FP',
    avatarBg: '#FEF3C7',
  },
  {
    id: 'dewi',
    name: 'Dewi Anggraini',
    role: 'Lulusan Internet',
    quote:
      'Belajarnya santai dan jelas. Sekarang sudah mahir kirim email, simpan file di Drive, dan aman di internet.',
    rating: 5,
    initials: 'DA',
    avatarBg: '#D1FAE5',
  },
];

export const SCHEDULE_OPTIONS = [
  'Kelas Pagi (08.30 – 10.30 WIB)',
  'Kelas Siang (13.00 – 15.00 WIB)',
  'Kelas Sore (15.30 – 17.00 WIB)',
  'Kelas Akhir Pekan (Sabtu)',
] as const;
