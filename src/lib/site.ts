/**
 * Seluruh teks situs ada di berkas ini dan di `products.ts`.
 *
 * Untuk mengubah isi website, sunting kedua berkas itu saja — komponen
 * tampilan hanya membacanya. Bagian bertanda TODO masih menunggu data asli.
 */

export const company = {
  name: "Athera Digital Solution",
  shortName: "ATHERA",
  domain: "athera-digital.com",
  tagline: "Sistem bisnis yang benar-benar dipakai tim Anda",
  email: "info@athera-digital.com",
  legalName: "PT Athera Digital Solution",
  instagram: { handle: "@atheradigital.solution", url: "https://www.instagram.com/atheradigital.solution/" },
  // TODO: ganti dengan nomor dan alamat asli, atau hapus barisnya kalau belum mau ditampilkan.
  phone: null as string | null,
  address: null as string | null,
};

export const hero = {
  eyebrow: "ERP · Analitik · Otomasi",
  title: "Satu platform, tiga produk,",
  titleAccent: "di atas data Anda sendiri",
  description:
    "Kami membangun dan merawat tulang punggung operasional perusahaan: ERP yang mencerminkan proses Anda, dasbor yang angkanya bisa dipertanggungjawabkan, dan asisten yang menjawab dari data Anda — tanpa memindahkannya ke tempat lain.",
  primaryCta: { label: "Lihat produk", href: "/produk" },
  secondaryCta: { label: "Diskusikan kebutuhan", href: "/kontak" },
  /** Ditampilkan sebagai baris status kecil di bawah tombol. */
  status: "Berjalan di produksi sejak 2026 · dipantau 24/7 · backup harian teruji pulih",
};

export const nav = [
  { label: "Produk", href: "/produk" },
  { label: "Kepatuhan", href: "/kepatuhan" },
  { label: "Layanan", href: "/layanan" },
  { label: "Tentang", href: "/tentang" },
  { label: "Kontak", href: "/kontak" },
];

/**
 * Angka pembuka. Semuanya terukur pada stack referensi kami — bukan target,
 * bukan rata-rata industri. Catatan itu ditampilkan di situs, bukan hanya di
 * komentar ini.
 */
export const proof = {
  note: "Diukur pada stack referensi ATHERA, bukan estimasi.",
  items: [
    { value: 0.16, suffix: " dtk", decimals: 2, label: "ERP → gudang data" },
    { value: 698, suffix: "", decimals: 0, label: "Kolom terklasifikasi" },
    { value: 292, suffix: "", decimals: 0, label: "Uji data hijau" },
    { value: 0, suffix: "", decimals: 0, label: "Kebocoran antar klien" },
  ],
};

export const stack = [
  "Odoo 20",
  "PostgreSQL 17",
  "Logical replication",
  "dbt",
  "Next.js",
  "TypeScript",
  "Docker",
  "Caddy",
  "Prometheus",
  "Grafana",
  "Loki",
  "Alertmanager",
];

export type Service = {
  id: string;
  name: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "implementasi",
    name: "Implementasi & migrasi",
    summary:
      "Memetakan proses yang sebenarnya berjalan, memindahkan data lama dengan angka pembanding, lalu merilis bertahap sampai dipakai sungguhan.",
    points: [
      "Pemetaan proses sebelum satu baris konfigurasi ditulis",
      "Migrasi data yang direkonsiliasi, bukan diperkirakan",
      "Rilis bertahap yang tiap tahapnya sudah bisa dipakai",
      "Pelatihan tim dan pendampingan setelah go-live",
    ],
  },
  {
    id: "aplikasi",
    name: "Aplikasi web custom",
    summary:
      "Untuk kebutuhan yang tidak muat di produk jadi: portal internal, sistem persetujuan, dan aplikasi lini bisnis yang terhubung ke sistem yang sudah ada.",
    points: [
      "Terintegrasi dengan ERP dan sistem yang sudah berjalan",
      "Dibangun dengan teknologi yang mudah dirawat jangka panjang",
      "Kode dan dokumentasi diserahkan kepada Anda",
      "Dirancang untuk dipakai di lapangan, termasuk di ponsel",
    ],
  },
  {
    id: "infrastruktur",
    name: "Infrastruktur & operasional",
    summary:
      "Server, deployment, pemantauan, backup, dan email domain. Bagian yang tidak terlihat pelanggan, tapi paling terasa saat bermasalah.",
    points: [
      "Penyiapan dan pengerasan server produksi",
      "Backup terjadwal beserta gladi pemulihannya",
      "Pemantauan dengan peringatan yang benar-benar berbunyi",
      "Mail server domain sendiri dengan SPF, DKIM, dan DMARC",
    ],
  },
  {
    id: "audit",
    name: "Audit & penyelamatan proyek",
    summary:
      "Untuk sistem yang sudah ada tetapi berhenti di tengah jalan, atau datanya sudah tidak dipercaya tim sendiri.",
    points: [
      "Menilai apa yang dipakai, apa yang dimatikan diam-diam",
      "Menemukan sumber angka yang saling bertentangan",
      "Rencana perbaikan berurutan beserta biayanya",
      "Bisa berhenti di rekomendasi — tidak wajib lanjut ke implementasi",
    ],
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Pemetaan",
    description:
      "Kami duduk bersama tim Anda untuk memahami proses yang sebenarnya berjalan — termasuk yang tidak tertulis di SOP mana pun.",
  },
  {
    number: "02",
    title: "Perancangan",
    description:
      "Menyusun rancangan sistem beserta prioritasnya. Anda tahu persis apa yang dibangun lebih dulu dan alasannya.",
  },
  {
    number: "03",
    title: "Implementasi bertahap",
    description:
      "Dirilis per bagian yang langsung bisa dipakai, bukan proyek besar yang baru terlihat hasilnya setelah berbulan-bulan.",
  },
  {
    number: "04",
    title: "Pendampingan",
    description:
      "Pelatihan, perawatan, dan penyesuaian setelah sistem berjalan. Sistem yang tidak dirawat akan ditinggalkan penggunanya.",
  },
];

export const about = {
  title: "Kami membangun untuk dipakai, bukan untuk dipresentasikan",
  paragraphs: [
    "Athera Digital Solution membantu perusahaan menengah membereskan tulang punggung operasionalnya: ERP yang benar-benar mencerminkan proses bisnis, dasbor yang datanya bisa dipertanggungjawabkan, dan otomatisasi yang tidak menambah pekerjaan baru.",
    "Kami mengerjakan keseluruhannya — dari pemetaan proses, pengembangan, sampai server dan email yang menopangnya. Sehingga tidak ada bagian yang saling menunggu, dan tidak ada yang menyalahkan pihak lain saat ada masalah.",
    "Cara kerja kami punya satu kebiasaan yang jarang: setiap klaim teknis di situs ini punya pengukuran atau berkas di belakangnya, dan hal yang belum terbukti kami tulis sebagai belum terbukti. Itu standar yang sama yang kami pakai saat melaporkan status proyek Anda.",
  ],
  highlights: [
    {
      title: "Satu pihak, satu tanggung jawab",
      description:
        "Aplikasi, data, dan infrastruktur ditangani tim yang sama, sehingga tidak ada celah antar vendor saat terjadi masalah.",
    },
    {
      title: "Bertahap dan terukur",
      description:
        "Setiap tahap menghasilkan sesuatu yang bisa dipakai, sehingga investasi Anda terlihat hasilnya sejak awal.",
    },
    {
      title: "Dirawat, bukan ditinggalkan",
      description:
        "Setelah go-live, sistem tetap dipantau, di-backup, dan disesuaikan mengikuti perubahan bisnis.",
    },
    {
      title: "Terbukti, bukan diklaim",
      description:
        "Backup yang belum pernah diuji pulih bukan backup, dan alarm yang belum pernah berbunyi bukan pemantauan. Keduanya kami uji sampai gagal dulu.",
    },
  ],
};

/**
 * Halaman kepatuhan. Bagian `gaps` disengaja: menyebut yang belum otomatis
 * lebih dulu adalah bagian dari posisi kepatuhan itu sendiri.
 */
export const compliance = {
  eyebrow: "UU 27/2022",
  title: "Pelindungan data pribadi yang berlaku di lapisan data, bukan di halaman kebijakan",
  description:
    "Kewajiban pengendali data menurut UU Pelindungan Data Pribadi kami terjemahkan menjadi mekanisme yang tidak bisa lupa dijalankan: klasifikasi wajib, penyamaran saat pemuatan, dan hak akses yang ditegakkan mesin database.",
  classes: [
    { name: "Publik", meaning: "Sudah bersifat publik", action: "Disimpan apa adanya" },
    { name: "Internal", meaning: "Data bisnis, bukan tentang orang", action: "Disimpan apa adanya" },
    { name: "Pribadi", meaning: "Data pribadi umum yang mengidentifikasi orang", action: "Disamarkan satu arah" },
    { name: "Spesifik", meaning: "Kesehatan, biometrik, keuangan, keyakinan", action: "Disamarkan; teks bebas dikosongkan" },
    { name: "Rahasia", meaning: "Kredensial dan token", action: "Tidak pernah diambil sama sekali" },
  ],
  guarantees: [
    {
      title: "Kolom tanpa klasifikasi tidak bisa mendarat",
      body: "Daftar kolom yang direplikasi diturunkan dari registri klasifikasi, dan peran pemuat tidak punya hak membuat tabel baru. Kolom yang belum diklasifikasi tidak akan tersalin diam-diam tanpa penyamaran — ia tidak tersalin sama sekali, dan itu memicu pemeriksaan.",
    },
    {
      title: "Penyamaran terjadi saat memuat, bukan sesudahnya",
      body: "Nilai disamarkan sebelum perintah simpan dijalankan. Tidak ada jeda waktu ketika gudang memegang data pribadi dalam bentuk terbaca, dan tidak ada proses pembersihan yang bisa gagal berjalan.",
    },
    {
      title: "Kredensial tidak ikut tersalin",
      body: "Kolom berkelas rahasia tidak pernah masuk daftar yang diambil, sehingga tidak hadir sebagai kolom di gudang — bukan hadir dalam keadaan kosong.",
    },
    {
      title: "Akses tercatat",
      body: "Pembacaan data di gudang dicatat, dan pemisahan antar klien ditegakkan oleh mesin database dengan peran yang tidak berhak melewatinya.",
    },
  ],
  gaps: [
    {
      title: "Penghapusan atas permintaan subjek data belum otomatis",
      body: "Permintaan penghapusan diproses lewat prosedur tertulis yang dijalankan operator, termasuk perambatannya ke gudang data. Kami menyebutnya di sini karena kewajiban yang diselesaikan orang lewat prosedur bukan hal yang sama dengan kewajiban yang diselesaikan kode — dan pembeda antara keduanya baru terasa saat permintaannya datang.",
    },
  ],
  numbers: [
    { value: "698", label: "Kolom terdaftar klasifikasinya" },
    { value: "5", label: "Kelas data" },
    { value: "27", label: "Kolom data pribadi disamarkan" },
    { value: "5", label: "Kolom rahasia tidak diambil" },
  ],
};

export const contact = {
  title: "Mari bicara soal kebutuhan Anda",
  description:
    "Ceritakan kondisi sistem Anda sekarang dan apa yang paling menghambat. Kami akan menanggapi dengan gambaran pendekatan yang masuk akal — bukan langsung penawaran harga.",
  points: [
    "Balasan pertama berisi pertanyaan, bukan proposal 40 halaman.",
    "Kalau kebutuhan Anda lebih murah diselesaikan tanpa kami, kami akan mengatakannya.",
    "Audit bisa berhenti di rekomendasi tanpa kewajiban lanjut.",
  ],
};

/**
 * Formulir pendaftaran di halaman kontak.
 *
 * Kiriman mendarat di Athera ERP sebagai lead CRM (modul `athera_lead_intake`),
 * lalu ditindaklanjuti tim dari menu CRM.
 */
export const registration = {
  eyebrow: "Pendaftaran",
  title: "Daftarkan perusahaan Anda",
  description:
    "Isian ini masuk langsung ke antrean onboarding kami, bukan ke kotak masuk umum. Yang wajib hanya empat kolom pertama; sisanya membantu kami menyiapkan pembicaraan pertama yang lebih berguna.",
  verticals: [
    "Ritel / F&B",
    "Distribusi & grosir",
    "Manufaktur",
    "Jasa & profesional",
    "PPOB / keagenan",
    "Lainnya",
  ],
  interests: [
    "Belum tahu, butuh diskusi dulu",
    "ATHERA ERP (Odoo)",
    "ATHERA Insight (dasbor & analitik)",
    "ATHERA Agent (pratinjau terbatas)",
    "ATHERA Analytics (analitik audit, pratinjau terbatas)",
    "Audit sistem yang sudah ada",
  ],
  sizes: ["1-10 orang", "11-50 orang", "51-200 orang", "Lebih dari 200 orang"],
  consent:
    "Saya setuju data pada formulir ini diproses untuk menanggapi permintaan saya.",
  consentNote:
    "Kami memakainya hanya untuk menanggapi permintaan ini, tidak menjualnya, dan tidak membagikannya untuk kepentingan pihak lain. Permintaan penghapusan bisa dikirim kapan saja ke alamat email di bawah.",
  successTitle: "Terima kasih, pendaftaran Anda sudah masuk.",
  successBody:
    "Kami membacanya sendiri, bukan lewat autoresponder. Balasan pertama biasanya berisi pertanyaan agar kami tidak menawarkan sesuatu yang belum tentu Anda butuhkan.",
};

export const appShortcuts = {
  eyebrow: "Buka aplikasi",
  title: "Sudah menjadi klien? Langsung buka produk Anda",
  items: [
    { label: "Buka Insight", href: "https://insight.athera-digital.com", note: "Dasbor & analitik" },
    { label: "Buka Analytics", href: "https://analytics.athera-digital.com", note: "Analitik audit" },
  ],
  // Every client has its own Odoo at <slug>.athera-digital.com; /buka-odoo redirects there.
  odoo: {
    label: "Buka Odoo",
    note: "ERP Anda",
    placeholder: "alamat-perusahaan",
    domain: ".athera-digital.com",
    submit: "Buka",
  },
};

export const finalCta = {
  title: "Sistem yang rapi dimulai dari satu percakapan",
  description:
    "Tidak perlu menyiapkan dokumen apa pun. Cukup ceritakan apa yang paling sering membuat tim Anda kembali ke spreadsheet.",
};

/**
 * Halaman hukum (/privasi dan /syarat). Bahasa sederhana, isi mengikuti
 * keadaan platform yang sebenarnya: kalau infrastruktur berubah (misalnya
 * backup off-site aktif), perbarui teks di sini dan tanggal `updated`.
 */
export type LegalSection = { title: string; paragraphs?: string[]; items?: string[]; note?: string };
export type LegalDoc = {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

export const privacy: LegalDoc = {
  eyebrow: "Kebijakan Privasi",
  title: "Data apa yang kami kumpulkan, untuk apa, dan hak Anda atasnya",
  description:
    "Kebijakan ini berlaku untuk website athera-digital.com dan komunikasi dengan calon klien. Data operasional klien di dalam produk kami diatur oleh perjanjian layanan masing-masing — lihat bagian 7.",
  updated: "26 Desember 2026",
  sections: [
    {
      title: "1. Siapa kami",
      paragraphs: [
        "PT Athera Digital Solution (\"Athera\", \"kami\") adalah pengendali data pribadi untuk data yang dikumpulkan lewat website ini, sebagaimana dimaksud Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP). Semua pertanyaan dan permintaan terkait data pribadi dapat dikirim ke info@athera-digital.com.",
      ],
    },
    {
      title: "2. Data yang kami kumpulkan",
      items: [
        "Isian formulir pendaftaran: nama perusahaan, nama Anda, email kerja, dan — bila Anda isi — nomor telepon, bidang usaha, jumlah pengguna, topik yang diminati, sistem yang dipakai sekarang, serta pesan Anda.",
        "Isi email yang Anda kirim kepada kami.",
        "Data teknis kunjungan: alamat IP dan jenis browser tercatat di log akses server, dipakai untuk keamanan (mendeteksi dan memblokir serangan). Untuk membatasi kiriman formulir, alamat IP hanya disimpan sebagai sidik acak di memori dan hilang saat layanan dimulai ulang.",
        "Statistik kunjungan agregat tanpa cookie (jumlah kunjungan, halaman, negara, jenis perangkat) dari Cloudflare Web Analytics. Statistik ini tidak mengidentifikasi Anda secara pribadi.",
      ],
      note: "Website ini tidak memasang cookie pelacak atau iklan, dan tidak memakai piksel media sosial.",
    },
    {
      title: "3. Untuk apa data dipakai",
      items: [
        "Menanggapi permintaan Anda, menyiapkan demo, dan menyusun penawaran — dasar pemrosesannya persetujuan yang Anda berikan lewat kotak centang di formulir.",
        "Menjaga keamanan website dan layanan kami — dasar pemrosesannya kepentingan yang sah.",
        "Memenuhi kewajiban hukum, misalnya pembukuan dan perpajakan bila Anda menjadi klien.",
      ],
      note: "Kami tidak menjual data pribadi, tidak memakainya untuk iklan, dan tidak memakainya untuk melatih model kecerdasan buatan.",
    },
    {
      title: "4. Di mana data disimpan dan siapa yang memprosesnya",
      paragraphs: [
        "Isian formulir masuk sebagai lead di sistem CRM internal kami (Athera ERP) yang berjalan di server yang kami kelola sendiri, dan hanya dapat dibuka oleh tim Athera yang berwenang. Server tersebut dicadangkan setiap malam; cadangan disimpan 7 hari harian dan 4 minggu mingguan, lalu terhapus otomatis.",
        "Kami memakai penyedia infrastruktur berikut sebagai pemroses, dan hanya sebatas fungsi teknisnya:",
      ],
      items: [
        "Penyedia server virtual (VPS) tempat seluruh layanan kami berjalan.",
        "Cloudflare, Inc. — DNS, perlindungan jaringan, dan statistik kunjungan tanpa cookie. Lalu lintas website melewati jaringan Cloudflare, yang dapat berada di luar Indonesia.",
      ],
    },
    {
      title: "5. Berapa lama data disimpan",
      items: [
        "Data calon klien: selama diperlukan untuk menindaklanjuti permintaan, paling lama 24 bulan sejak kontak terakhir, kecuali Anda meminta penghapusan lebih awal.",
        "Bila Anda menjadi klien: selama perjanjian berlaku dan sesudahnya selama diwajibkan peraturan (misalnya dokumen perpajakan).",
        "Log akses server: dirotasi dan dihapus secara berkala, hanya disimpan selama diperlukan untuk keamanan.",
      ],
    },
    {
      title: "6. Hak Anda",
      paragraphs: ["Sesuai UU PDP, Anda berhak untuk:"],
      items: [
        "Mendapatkan informasi tentang pemrosesan data Anda dan meminta salinannya.",
        "Memperbaiki data yang tidak akurat atau tidak lengkap.",
        "Meminta penghapusan data, dan menarik kembali persetujuan kapan saja.",
        "Mengajukan keberatan atas pemrosesan tertentu.",
      ],
    },
    {
      title: "7. Data klien di dalam produk Athera",
      paragraphs: [
        "Untuk data yang klien masukkan ke ATHERA ERP, Insight, Analytics, atau Agent, klien adalah pengendali data dan Athera bertindak sebagai pemroses atas nama klien. Kami memproses data tersebut hanya untuk menjalankan layanan, tidak membukanya ke klien lain, dan mengembalikan atau menghapusnya saat layanan berakhir sesuai Syarat Layanan. Mekanisme teknisnya kami jelaskan di halaman Kepatuhan.",
      ],
    },
    {
      title: "8. Keamanan dan insiden",
      paragraphs: [
        "Kami menerapkan enkripsi lalu lintas (HTTPS), pembatasan akses, pemantauan 24/7, dan pencadangan harian. Bila terjadi kegagalan pelindungan data pribadi, kami akan memberi tahu pihak yang terdampak dan otoritas terkait paling lambat 3 × 24 jam sebagaimana diatur Pasal 46 UU PDP.",
      ],
    },
    {
      title: "9. Cara mengajukan permintaan",
      paragraphs: [
        "Kirim email ke info@athera-digital.com dengan subjek \"Permintaan data pribadi\", sebutkan permintaan Anda dan email yang Anda pakai saat menghubungi kami. Kami akan memverifikasi identitas Anda lalu menanggapi dalam jangka waktu yang ditetapkan UU PDP.",
        "Kebijakan ini dapat diperbarui bila layanan atau peraturan berubah; tanggal pembaruan terakhir tercantum di atas.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  eyebrow: "Syarat Layanan",
  title: "Ketentuan umum layanan Athera",
  description:
    "Ketentuan ini berlaku untuk langganan produk dan layanan PT Athera Digital Solution. Bila Anda menandatangani penawaran atau perjanjian tertulis dengan kami, isi dokumen tersebut yang berlaku apabila berbeda dengan halaman ini.",
  updated: "26 Desember 2026",
  sections: [
    {
      title: "1. Layanan",
      paragraphs: [
        "Athera menyediakan ATHERA ERP (berbasis Odoo Community 20), ATHERA Insight, ATHERA Analytics, ATHERA Agent, beserta implementasi, hosting, pemeliharaan, dan dukungan. Ruang lingkup pasti untuk setiap klien — modul, jumlah pengguna, jenis hosting, dan modul khusus — tercantum di penawaran yang disetujui.",
        "Produk berstatus \"pratinjau terbatas\" (saat ini Analytics dan Agent) disediakan sebagaimana adanya untuk dicoba, dapat berubah, dan tidak termasuk dalam jaminan SLA kecuali disepakati tertulis.",
      ],
    },
    {
      title: "2. Biaya dan pembayaran",
      items: [
        "Langganan ditagih bulanan sesuai segmen dan penawaran, ditambah biaya infrastruktur.",
        "Modul khusus ditagih sebagai biaya pembangunan sekali bayar ditambah biaya pemeliharaan bulanan, sesuai ukuran pekerjaan yang disepakati.",
        "Migrasi saldo awal termasuk dalam implementasi; migrasi transaksi historis ditagih terpisah.",
        "Bila tagihan lewat jatuh tempo lebih dari 14 hari setelah pemberitahuan tertulis, layanan dapat ditangguhkan sementara. Data tidak dihapus selama penangguhan dan layanan dipulihkan setelah pembayaran diterima.",
      ],
    },
    {
      title: "3. Tingkat layanan (SLA)",
      items: [
        "UMKM: dukungan Senin–Jumat 09.00–17.00 WIB, respons pertama 4 jam kerja, perbaikan kritis 2 hari kerja.",
        "Menengah: dukungan Senin–Sabtu 08.00–18.00 WIB, respons pertama 2 jam kerja, perbaikan kritis 1 hari kerja.",
        "Korporat: dukungan 24 jam, respons pertama 30 menit, perbaikan kritis 4 jam.",
      ],
      note: "Pemeliharaan terjadwal diumumkan lebih dulu dan diusahakan di luar jam kerja.",
    },
    {
      title: "4. Data milik klien",
      items: [
        "Seluruh data yang klien masukkan tetap milik klien. Athera memprosesnya hanya untuk menjalankan layanan sebagaimana dijelaskan di Kebijakan Privasi.",
        "Saat layanan berakhir, klien dapat meminta ekspor data (cadangan database dan berkas) dalam 30 hari. Setelah itu data dihapus dari sistem aktif, dan salinan di cadangan ikut terhapus mengikuti rotasi cadangan.",
      ],
    },
    {
      title: "5. Kode dan lisensi",
      items: [
        "Modul khusus yang dibangun untuk klien diserahkan beserta repositori dan dokumentasinya setelah pembayaran pembangunannya lunas, sehingga klien tidak terkunci pada Athera.",
        "Odoo Community dan modul sumber terbuka lain tetap tunduk pada lisensi aslinya (antara lain LGPL-3.0).",
        "Modul produk Athera yang dipakai bersama banyak klien tetap milik Athera dan dilisensikan kepada klien selama berlangganan.",
      ],
    },
    {
      title: "6. Kewajiban klien",
      items: [
        "Menjaga kerahasiaan akun dan kata sandi pengguna, serta memberi tahu kami bila ada dugaan penyalahgunaan.",
        "Menggunakan layanan secara sah dan tidak mengganggu sistem atau klien lain.",
        "Memastikan kebenaran data yang dimasukkan. Fitur perpajakan membantu perhitungan dan pelaporan; tanggung jawab atas pelaporan pajak tetap pada wajib pajak.",
      ],
    },
    {
      title: "7. Batas tanggung jawab",
      paragraphs: [
        "Athera bertanggung jawab atas kerugian langsung yang disebabkan kelalaian kami, dengan batas total sebesar biaya yang dibayarkan klien untuk layanan terkait dalam 3 bulan terakhir. Athera tidak bertanggung jawab atas kerugian tidak langsung seperti kehilangan keuntungan, maupun atas gangguan akibat keadaan kahar (bencana alam, gangguan jaringan nasional, kebijakan pemerintah, dan sejenisnya).",
      ],
    },
    {
      title: "8. Perubahan dan pengakhiran",
      items: [
        "Langganan dapat diakhiri oleh salah satu pihak dengan pemberitahuan tertulis 30 hari sebelumnya, kecuali perjanjian menetapkan masa kontrak tertentu.",
        "Perubahan atas ketentuan ini diumumkan di halaman ini; untuk klien aktif, perubahan yang merugikan diberitahukan lebih dulu lewat email.",
      ],
    },
    {
      title: "9. Hukum yang berlaku",
      paragraphs: [
        "Ketentuan ini tunduk pada hukum Republik Indonesia. Perselisihan diselesaikan lebih dulu secara musyawarah; bila tidak tercapai, melalui pengadilan negeri di domisili PT Athera Digital Solution.",
        "Pertanyaan tentang ketentuan ini dapat dikirim ke info@athera-digital.com.",
      ],
    },
  ],
};
