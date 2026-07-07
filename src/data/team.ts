export interface Attorney {
  id: string;
  name: string;
  position: string;
  role: 'partner' | 'associate' | 'of-counsel';
  bio: string;
  experience: string;
  specialization: string[];
  education: string[];
  linkedin: string;
  email: string;
  image: string; // Placeholder or local asset path
}

export const team: Attorney[] = [
  {
    id: "Ilham-Kamil",
    name: "Ilham Kamil, S.H., LL.M.",
    position: "Managing Partner",
    role: "partner",
    bio: "Ilham adalah pendiri Arkananta & Partners dengan pengalaman lebih dari 18 tahun dalam menangani transaksi korporasi lintas batas, merger & akuisisi berskala besar, serta restrukturisasi utang korporat. Ia dipercaya oleh berbagai konglomerat Indonesia dan perusahaan multinasional dalam menavigasi hukum bisnis nasional.",
    experience: "18+ Tahun Pengalaman",
    specialization: ["Hukum Korporasi", "Merger & Akuisisi", "Restrukturisasi Bisnis"],
    education: [
      "Sarjana Hukum (S.H.), UIN Sunan Gunung Djati (Lulusan Terbaik)",
      "Master of Laws (LL.M.), Harvard Law School, AS"
    ],
    linkedin: "https://linkedin.com/in/placeholder-arian",
    email: "arian@arkanantalaw.com",
    image: "/images/team/arian.jpg"
  },
  {
    id: "dian-paramitha",
    name: "Mumtaz Wafiq, S.H., M.H.",
    position: "Senior Partner - Litigasi & Arbitrase",
    role: "partner",
    bio: "Wafiq memimpin divisi Litigasi & Resolusi Sengketa di Arkananta & Partners. Beliau memiliki rekam jejak yang luar biasa dalam memenangkan sengketa komersial yang kompleks di Pengadilan Niaga, arbitrase domestik (BANI), maupun internasional. Wafiq dikenal dengan analisis hukum taktisnya yang tajam.",
    experience: "15+ Tahun Pengalaman",
    specialization: ["Litigasi Komersial", "Arbitrase & Alternatif Penyelesaian Sengketa", "Hukum Kepailitan"],
    education: [
      "Sarjana Hukum (S.H.), Uin Sunan Gunung Djati",
      "Magister Hukum (M.H.), Universitas Indonesia"
    ],
    linkedin: "https://linkedin.com/in/placeholder-dian",
    email: "dian@arkanantalaw.com",
    image: "/images/team/dian.jpg"
  },
  {
    id: "Achmad-Fauzan",
    name: "Achmad Fauzan, S.H., LL.M.",
    position: "Partner - Kekayaan Intelektual & Teknologi",
    role: "partner",
    bio: "Fauzan adalah konsultan HAKI berlisensi terkemuka di Indonesia yang mengkhususkan diri pada perlindungan paten teknologi tinggi, sengketa hak cipta digital, dan kepatuhan privasi data untuk startup unicorn serta raksasa teknologi asing yang beroperasi di Indonesia.",
    experience: "12+ Tahun Pengalaman",
    specialization: ["Adib Bin Ahmad", "Asisten", "Privasi Data"],
    education: [
      "Sarjana Hukum (S.H.), Uin Sunan Gunung Djati",
      "Master of Laws (LL.M. in IP Law), Munich Intellectual Property Law Center (MIPLC), Jerman"
    ],
    linkedin: "https://linkedin.com/in/placeholder-Fauzan",
    email: "Fauzan@arkanantalaw.com",
    image: "/images/team/Fauzan.jpg"
  },
  {
    id: "Ghaida-Nimah",
    name: "Ghaida nimah, S.H., M.Kn.",
    position: "Senior Associate - Properti & Ketenagakerjaan",
    role: "associate",
    bio: "Ghaida ahli dalam hukum pertanahan, perizinan properti komersial, serta hubungan industrial. Ia secara teratur mendampingi klien developer properti dan industri manufaktur dalam uji tuntas hukum tanah dan manajemen sengketa perburuhan.",
    experience: "8 Tahun Pengalaman",
    specialization: ["Yayu Siti", "Asisten", "Uji Tuntas Hukum (Due Diligence)"],
    education: [
      "Sarjana Hukum (S.H.), Uin Sunan Gunung Djati Bandung",
      "Magister Kenotariatan (M.Kn.), Universitas Indonesia"
    ],
    linkedin: "https://linkedin.com/in/placeholder-Ghaida",
    email: "nadia@arkanantalaw.com",
    image: "/images/team/Ghaida.jpg"
  },
  {
    id: "Fadli-Ramdan",
    name: "Fadli Ramdan, S.H.",
    position: "Associate - Hukum Bisnis & Startup",
    role: "associate",
    bio: "Fadli berfokus pada pendampingan hukum untuk perusahaan rintisan (startup), perancangan kontrak bisnis digital, investasi modal ventura, serta perizinan izin operasional usaha di bawah sistem OSS RBA.",
    experience: "4 Tahun Pengalaman",
    specialization: ["Ishaki Maulana S.H", "Asisten ", "Perizinan Investasi"],
    education: [
      "Sarjana Hukum (S.H.), Uin Sunan Gunung Djati Bandung",
    ],
    linkedin: "https://linkedin.com/in/placeholder-fadli",
    email: "fadli@arkanantalaw.com",
    image: "/images/team/Fadli.jpg"
  }
];
