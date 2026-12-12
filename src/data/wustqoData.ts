export type ParticleMode = 'mixed' | 'leaves' | 'embers' | 'geo' | 'constellation';

export interface PillarItem {
  id: string;
  number: string;
  subtitle: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  theme: 'brown' | 'maroon' | 'cream';
}

export interface DealerCardItem {
  id: string;
  code: string;
  category: string;
  title: string;
  image: string;
  side: 'left' | 'right';
  restAngle: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  meaning: string;
  isLight?: boolean;
}

export interface QuranVerse {
  surah: string;
  arabic: string;
  translation: string;
}

export const QURAN_VERSES: QuranVerse[] = [
  {
    surah: 'QS. Al-Baqarah [2]: 256',
    arabic: 'فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ لَا انفِصَامَ لَهَا',
    translation:
      '“Sungguh, dia telah berpegang teguh pada tali yang sangat kuat yang tidak akan putus.”',
  },
  {
    surah: 'QS. Luqman [31]: 22',
    arabic:
      'وَمَن يُسْلِمْ وَجْهَهُ إِلَى اللَّهِ وَهُوَ مُحْسِنٌ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ',
    translation:
      '“Dan barang siapa berserah diri kepada Allah, sedang dia orang yang berbuat kebaikan, maka sesungguhnya dia telah berpegang kepada buhul (tali) yang kokoh.”',
  },
];

export const PILLARS: PillarItem[] = [
  {
    id: 'faith',
    number: '01',
    subtitle: 'PILAR PERTAMA • FONDASI SPIRITUAL',
    title: 'FAITH',
    description:
      'Faith melambangkan keimanan kepada Allah SWT yang menjadi dasar bagi setiap langkah generasi WUSTQO. Iman bukan sekadar keyakinan yang diucapkan, melainkan prinsip yang membimbing pemikiran, perilaku, dan keputusan.',
    highlights: ['Tauhid & Keyakinan', 'Prinsip Hidup', 'Integritas Moral'],
    image: '/images/pilar-1-faith.jpg',
    theme: 'brown',
  },
  {
    id: 'strength',
    number: '02',
    subtitle: 'PILAR KEDUA • KETANGGUHAN KARAKTER',
    title: 'STRENGTH',
    description:
      'Strength melambangkan keteguhan hati, keberanian, kedisiplinan, dan kemampuan bertahan dalam menghadapi berbagai ujian. Kekuatan yang dimaksud bukan hanya kekuatan fisik atau kekuasaan, melainkan kekuatan iman, keluasan ilmu, kematangan berpikir, dan keteguhan dalam mempertahankan prinsip kebenaran.',
    highlights: ['Keteguhan Hati', 'Kedisiplinan Tinggi', 'Kematangan Berpikir'],
    image: '/images/pilar-2-strength.jpg',
    theme: 'maroon',
  },
  {
    id: 'worth',
    number: '03',
    subtitle: 'PILAR KETIGA • KEBERMANFAATAN & AKHLAK',
    title: 'WORTH',
    description:
      'Worth menggambarkan nilai dan martabat yang dimiliki seseorang. Dalam filosofi WUSTQO, nilai tersebut tidak diukur berdasarkan popularitas, penampilan, kekuasaan, atau kebanggaan terhadap nama angkatan, tetapi berdasarkan kualitas iman, kedalaman ilmu, keluhuran akhlak, dan manfaat yang diberikan kepada sesama.',
    highlights: ['Keluhuran Akhlak', 'Kedalaman Ilmu', 'Manfaat Bagi Sesama'],
    image: '/images/pilar-3-worth.jpg',
    theme: 'cream',
  },
];

export const DEALER_CARDS: DealerCardItem[] = [
  {
    id: 'card-logo',
    code: '01',
    category: 'KALIGRAFI UTAMA',
    title: 'Logo WUSTQO OSPEK 27',
    image: '/images/logo-wustqo.jpg',
    side: 'left',
    restAngle: -6,
  },
  {
    id: 'card-cover',
    code: '02',
    category: 'SAMPUL RESMI',
    title: 'OSPEK UNIDA 2027',
    image: '/images/hero-ospek-2027.jpg',
    side: 'right',
    restAngle: 5,
  },
  {
    id: 'card-filosofi',
    code: '03',
    category: 'LANDASAN QUR’ANI',
    title: 'Filosofi Nama WUSTQO',
    image: '/images/filosofi-nama.jpg',
    side: 'left',
    restAngle: -4,
  },
  {
    id: 'card-pilar',
    code: '04',
    category: 'TRILOGI ANGKATAN',
    title: 'Faith • Strength • Worth',
    image: '/images/banner-pilar.jpg',
    side: 'right',
    restAngle: 6,
  },
  {
    id: 'card-warna',
    code: '05',
    category: 'SISTEM WARNA',
    title: 'Palet Warna WUSTQO',
    image: '/images/palet-warna.jpg',
    side: 'left',
    restAngle: -3,
  },
  {
    id: 'card-font',
    code: '06',
    category: 'TIPOGRAFI RESMI',
    title: 'LT Museum Bold & TT Prosto Sans',
    image: '/images/tipografi-font.jpg',
    side: 'right',
    restAngle: 2,
  },
];

export const COLOR_PALETTE: ColorSwatch[] = [
  {
    name: 'Dark Brown',
    hex: '#482A15',
    role: 'Warna Primer & Teks Utama',
    meaning: 'Melambangkan keteguhan bumi, kedalaman ilmu, dan kearifan tradisi pesantren.',
  },
  {
    name: 'Dark Maroon',
    hex: '#6D1412',
    role: 'Aksen Kekuatan & Ornamen',
    meaning: 'Simbol keberanian jiwa, semangat juang, dan ketegasan prinsip kebenaran.',
  },
  {
    name: 'Gold',
    hex: '#C49A52',
    role: 'Aksen Kemuliaan & Bingkai',
    meaning: 'Kemuliaan akhlak, keluhuran martabat (Worth), dan cahaya ilmu yang membimbing.',
  },
  {
    name: 'Cream',
    hex: '#F5F1E3',
    role: 'Latar Utama & Ruang Napas',
    meaning: 'Kesucian niat, ketenangan hati, dan lembaran awal perjalanan menuntut ilmu.',
    isLight: true,
  },
];
