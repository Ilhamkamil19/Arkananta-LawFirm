export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQItem[] = [
  {
    category: "Layanan Umum",
    question: "Bagaimana cara melakukan konsultasi awal dengan Arkananta & Partners?",
    answer: "Anda dapat menjadwalkan konsultasi awal dengan mengisi formulir di halaman Kontak kami, mengirim email ke info@arkanantalaw.com, atau menghubungi kami langsung melalui tombol WhatsApp Business yang tersedia di situs ini. Tim kami akan merespons dalam waktu kurang dari 24 jam untuk menjadwalkan waktu pertemuan."
  },
  {
    category: "Layanan Umum",
    question: "Di mana lokasi kantor fisik Arkananta & Partners?",
    answer: "Kantor pusat kami terletak di Menara Arkananta Lantai 24, Jl. Jend. Sudirman Kav. 21, Jakarta Selatan. Kami juga dapat mengadakan pertemuan secara daring (via Zoom atau Microsoft Teams) untuk memudahkan klien di luar wilayah Jakarta atau luar negeri."
  },
  {
    category: "Biaya & Transparansi",
    question: "Bagaimana struktur biaya jasa hukum yang diterapkan?",
    answer: "Kami menawarkan struktur biaya yang fleksibel dan transparan sesuai dengan kompleksitas perkara. Metode pengenaan biaya kami meliputi Retainer Fee (biaya bulanan untuk bantuan hukum berkelanjutan), Hourly Rate (tarif per jam), atau Fixed Fee/Lump Sum (biaya tetap per proyek hukum). Seluruh rincian akan dituangkan secara jelas dalam Surat Penawaran Jasa Hukum (Engagement Letter) sebelum pengerjaan dimulai."
  },
  {
    category: "Kerahasiaan",
    question: "Apakah informasi yang saya sampaikan dijamin kerahasiaannya?",
    answer: "Tentu saja. Sesuai dengan Kode Etik Advokat Indonesia dan konsep hukum Attorney-Client Privilege, segala informasi, dokumen, dan rahasia yang Anda sampaikan kepada kami dilindungi secara hukum dan tidak akan diungkapkan kepada pihak ketiga mana pun tanpa persetujuan tertulis dari Anda."
  },
  {
    category: "Layanan Spesifik",
    question: "Apakah firma hukum ini hanya melayani perusahaan besar saja?",
    answer: "Tidak. Meskipun kami sering mendampingi perusahaan multinasional dan korporasi skala besar, Arkananta & Partners juga berkomitmen membantu usaha mikro, kecil, dan menengah (UMKM), perusahaan startup, serta klien perorangan yang membutuhkan pendampingan hukum berkualitas tinggi dengan pendekatan terukur."
  },
  {
    category: "Layanan Spesifik",
    question: "Apakah Arkananta & Partners menangani kasus di luar wilayah Jakarta?",
    answer: "Ya. Jaringan advokat kami memiliki lisensi untuk beracara di seluruh wilayah hukum Republik Indonesia. Kami secara berkala menangani perkara litigasi maupun non-litigasi di berbagai kota besar di Pulau Jawa, Sumatra, Kalimantan, Sulawesi, hingga Bali."
  }
];
