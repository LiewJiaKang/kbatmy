export const SUBJECT_GROUPS = [
  {
    label: 'Teras',
    items: [
      'Bahasa Melayu',
      'Bahasa Inggeris',
      'Matematik',
      'Sejarah',
      'Sains',
      'Pendidikan Islam',
      'Pendidikan Moral',
    ],
  },
  {
    label: 'Sains tulen & Matematik Tambahan',
    items: ['Matematik Tambahan', 'Fizik', 'Kimia', 'Biologi'],
  },
  {
    label: 'Sains gunaan & teknologi',
    items: [
      'Sains Tambahan',
      'Sains Komputer',
      'Sains Sukan',
      'Sains Rumah Tangga',
      'Pertanian',
      'Asas Kelestarian',
      'Reka Cipta',
      'Grafik Komunikasi Teknikal',
      'Lukisan Kejuruteraan',
      'Pengajian Kejuruteraan Awam',
      'Pengajian Kejuruteraan Elektrik dan Elektronik',
      'Pengajian Kejuruteraan Mekanikal',
    ],
  },
  {
    label: 'Kemanusiaan & sastera',
    items: [
      'Ekonomi',
      'Perniagaan',
      'Prinsip Perakaunan',
      'Pengajian Keusahawanan',
      'Geografi',
      'Pendidikan Seni Visual',
      'Pendidikan Muzik',
      'Kesusasteraan Melayu Komunikatif',
      'Kesusasteraan Inggeris',
      'Kesusasteraan Cina',
      'Kesusasteraan Tamil',
      'Bible Knowledge',
    ],
  },
  {
    label: 'Bahasa',
    items: [
      'Bahasa Arab',
      'Bahasa Cina',
      'Bahasa Tamil',
      'Bahasa Iban',
      'Bahasa Kadazandusun',
      'Bahasa Semai',
      'Bahasa Punjabi',
    ],
  },
  {
    label: 'Pengajian Islam',
    items: [
      'Tasawwur Islam',
      'Pendidikan Al-Quran dan Al-Sunnah',
      "Pendidikan Syari'ah Islamiah",
      'Al-Syariah',
      'Usul al-Din',
      "Manahij al-'Ulum al-Islamiah",
      "Al-Lughah al-Arabiah al-Mu'asirah",
      'Al-Adab wa al-Balaghah',
      'Maharat Al-Quran',
      'Turath Al-Quran dan Al-Sunnah',
      'Turath Bahasa Arab',
      'Turath Dirasat Islamiah',
    ],
  },
  {
    label: 'Vokasional (MPV)',
    items: [
      'Pembinaan Domestik',
      'Kerja Paip Domestik',
      'Pendawaian Domestik',
      'Kimpalan Arka dan Gas',
      'Menservis Automobil',
      'Menservis Motosikal',
      'Menservis Peralatan Penyejukan dan Penyamanan Udara',
      'Menservis Peralatan Elektrik Domestik',
      'Pembuatan Perabot',
      'Rekaan dan Jahitan Pakaian',
      'Katering dan Penyajian',
      'Pemprosesan Makanan',
      'Asuhan dan Pendidikan Awal Kanak-Kanak',
      'Penjagaan Muka dan Penggayaan Rambut',
      'Gerontologi Asas dan Geriatrik',
      'Landskap dan Nurseri',
      'Akuakultur dan Haiwan Rekreasi',
      'Tanaman Makanan',
      'Produksi Multimedia',
      'Produksi Reka Tanda',
      'Hiasan Dalaman',
      'Reka Bentuk Grafik Digital',
    ],
  },
]

export const ALL_SUBJECTS = SUBJECT_GROUPS.flatMap((group) => group.items)

export function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
}

export function findSubject(slug: string | undefined) {
  return ALL_SUBJECTS.find((name) => toSlug(name) === slug)
}
