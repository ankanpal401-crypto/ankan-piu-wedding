// Central wedding configuration — customize dates, venues, Google Maps links, and audio here.
export const WEDDING_CONFIG = {
  couple: {
    groomEn: 'Ankan Pal',
    brideEn: 'Piu Manna',
    groomBn: 'অঙ্কন পাল',
    brideBn: 'পিউ মান্না',
    monogramEn: 'A ♥ P',
    monogramBn: 'অ ♥ পি',
    groomFatherEn: 'Sanat Pal',
    groomMotherEn: 'Jharna Pal',
    groomSisterEn: 'Barsha Pal',
    groomAddressEn: 'Shyampur, Parshyampur, Hooghly',
    groomFatherBn: 'সনৎ পাল',
    groomMotherBn: 'ঝর্ণা পাল',
    groomSisterBn: 'বর্ষা পাল',
    groomAddressBn: 'শ্যামপুর, পারশ্যামপুর, হুগলি',
    brideFatherEn: 'Rabin Manna',
    brideMotherEn: 'Mousumi Manna',
    brideAddressEn: 'Boroldangi, Parshyampur, Hooghly',
    brideFatherBn: 'রবীন মান্না',
    brideMotherBn: 'মৌসুমী মান্না',
    brideAddressBn: 'বড়লডাঙ্গি, পারশ্যামপুর, হুগলি',
  },
  // Upcoming auspicious Shubho Bibaho target date/time (ISO string with +05:30 IST offset)
  weddingDateISO: '2027-02-14T19:30:00+05:30',
  audio: {
    youtubeId: 'GfEnBA2dPPA',
    youtubeUrl: 'https://www.youtube.com/shorts/GfEnBA2dPPA',
    trackTitleEn: 'Shehnai & Sitar Wedding Melody',
    trackTitleBn: 'সানাই ও সেতার — শুভ বিবাহের সুর',
  },
  heroPortrait: '/assets/photos/2026/2.jpg',
  firstPromiseImage: '/assets/images/first-promise.jpg',
  firstOutingImage: '/assets/images/first-outing.jpg',
  firstHomeVisitImage: '/assets/images/first-home-visit.jpg',
  eternalGlanceImage: '/assets/images/eternal-glance.jpg',
};

export const CEREMONIES = [
  {
    id: 'gayeHolud',
    icon: 'sun',
    accent: 'from-amber-500/20 to-yellow-500/10 border-amber-400/40',
    mapUrl: 'https://maps.google.com/?q=Bhawanipur,+Kolkata,+West+Bengal',
  },
  {
    id: 'biye',
    icon: 'flame',
    accent: 'from-rose-900/15 to-amber-500/10 border-[#D4AF37]/50',
    mapUrl: 'https://maps.google.com/?q=Kolkata,+West+Bengal',
  },
  {
    id: 'bouBhat',
    icon: 'sparkles',
    accent: 'from-amber-600/15 to-rose-800/10 border-[#D4AF37]/40',
    mapUrl: 'https://maps.google.com/?q=Howrah,+West+Bengal',
  },
];

// Default fallback gallery manifest (merged with /api/gallery when Express backend is active)
export const DEFAULT_JOURNEY_YEARS = [
  {
    year: '2023',
    dateLabelEn: 'October 18, 2023 • Bhawanipur, West Bengal',
    dateLabelBn: '১৮ই অক্টোবর, ২০২৩ • ভবানীপুর, পশ্চিমবঙ্গ',
    photos: [
      {
        id: '2023-1',
        year: '2023',
        src: '/assets/photos/2023/1.jpg',
      },
    ],
  },
  {
    year: '2024',
    dateLabelEn: 'February 14, 2024 • Saraswati Puja & Valentine’s Day',
    dateLabelBn: '১৪ই ফেব্রুয়ারি, ২০২৪ • সরস্বতী পুজো ও ভালোবাসা দিবস',
    photos: [
      {
        id: '2024-1',
        year: '2024',
        src: '/assets/photos/2024/1.jpg',
      },
    ],
  },
  {
    year: '2025',
    dateLabelEn: 'February 3, 2025 • Spring Blooms',
    dateLabelBn: '৩রা ফেব্রুয়ারি, ২০২৫ • বসন্তের সাজে',
    photos: [
      {
        id: '2025-1',
        year: '2025',
        src: '/assets/photos/2025/1.jpg',
      },
    ],
  },
  {
    year: '2026',
    dateLabelEn: 'January 23, 2026 • Stepping Into Forever',
    dateLabelBn: '২৩শে জানুয়ারি, ২০২৬ • চিরদিনের পথে একসাথে',
    photos: [
      {
        id: '2026-1',
        year: '2026',
        src: '/assets/photos/2026/1.jpg',
      },
      {
        id: '2026-2',
        year: '2026',
        src: '/assets/photos/2026/2.jpg',
      },
      {
        id: '2026-3',
        year: '2026',
        src: '/assets/photos/2026/3.jpg',
      },
    ],
  },
];
