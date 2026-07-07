export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  ctaText: string;
  link: string;
}

export const practices: PracticeArea[] = [
  {
    id: "corporate",
    title: "Hukum Korporasi & Komersial",
    description: "Pendampingan hukum strategis untuk pendirian perusahaan, investasi asing (PMA), akuisisi, merger, restrukturisasi korporat, serta kepatuhan regulasi bisnis.",
    icon: "briefcase",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#corporate"
  },
  {
    id: "civil",
    title: "Hukum Perdata & Perjanjian",
    description: "Penyusunan, peninjauan, dan negosiasi berbagai jenis kontrak komersial, serta penanganan sengketa wanprestasi dan perbuatan melawan hukum (PMH).",
    icon: "file-text",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#civil"
  },
  {
    id: "criminal",
    title: "Hukum Pidana & Kepatuhan",
    description: "Pendampingan hukum dalam kasus pidana kerah putih (white-collar crime), sengketa korporasi, kepatuhan anti-korupsi, serta pembelaan di sidang pengadilan.",
    icon: "shield",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#criminal"
  },
  {
    id: "family",
    title: "Hukum Keluarga & Waris",
    description: "Perencanaan waris keluarga, hibah, pembagian harta bersama, pembuatan perjanjian pranikah/pascanikah, serta pendampingan hukum kekeluargaan lainnya.",
    icon: "users",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#family"
  },
  {
    id: "employment",
    title: "Hukum Ketenagakerjaan",
    description: "Penyusunan Peraturan Perusahaan (PP), penyelesaian Perselisihan Hubungan Industrial (PHI), perjanjian kerja, serta manajemen risiko ketenagakerjaan.",
    icon: "award",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#employment"
  },
  {
    id: "property",
    title: "Hukum Properti & Agraria",
    description: "Uji tuntas (due diligence) pertanahan, transaksi jual beli real estat komersial, sengketa pertanahan, serta perizinan pemanfaatan ruang dan tata kota.",
    icon: "home",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#property"
  },
  {
    id: "litigation",
    title: "Litigasi & Resolusi Sengketa",
    description: "Representasi hukum di semua tingkatan pengadilan (Negeri, Tinggi, Mahkamah Agung) serta arbitrase (BANI) dan alternatif penyelesaian sengketa diluar pengadilan.",
    icon: "gavel",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#litigation"
  },
  {
    id: "ip",
    title: "Kekayaan Intelektual (HAKI)",
    description: "Pendaftaran dan perlindungan merek dagang, paten, hak cipta, desain industri, rahasia dagang, serta penegakan hukum terhadap pelanggaran HAKI.",
    icon: "copyright",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#ip"
  },
  {
    id: "tax",
    title: "Hukum Perpajakan",
    description: "Perencanaan pajak korporasi, audit perpajakan, keberatan pajak, serta pendampingan hukum dalam perkara banding perpajakan di Pengadilan Pajak.",
    icon: "trending-up",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#tax"
  },
  {
    id: "business",
    title: "Hukum Bisnis & Startup",
    description: "Strukturisasi pendanaan awal (venture capital), kepatuhan privasi data & regulasi siber, transaksi komersial digital, dan hukum fintech.",
    icon: "activity",
    ctaText: "Pelajari Selengkapnya",
    link: "/practice-areas#business"
  }
];
