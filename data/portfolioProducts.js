// ===== PRODUK LAMA =====
import abonAyam from '@/assets/images/products/soji-abon-ayam.jpeg'
import abonSapi from '@/assets/images/products/soji-abon-sapi.jpeg'
import cintaBarista from '@/assets/images/products/cinta-barista-palm-sugar.jpeg'
import okUk from '@/assets/images/products/ok-uk-palm-sugar.jpeg'

// ===== PRODUK BARU: KAIMONO (ABON) =====
import kaimonoAbonIkanTunaFlat from '@/assets/images/products/kaimono-abon-ikan-tuna-flat.jpeg'
import kaimonoAbonIkanTuna from '@/assets/images/products/kaimono-abon-ikan-tuna.jpeg'
import kaimonoAbonSapiFlat from '@/assets/images/products/kaimono-abon-sapi-flat.jpeg'
import kaimonoAbonSapi from '@/assets/images/products/kaimono-abon-sapi.jpeg'
import kaimonoAbonSapi100g from '@/assets/images/products/kaimono-abon-sapi_i.jpeg'
import kaimonoAbonAyamFlat from '@/assets/images/products/kaimono-abon-ayam-flat.jpeg'
import kaimonoAbonAyam from '@/assets/images/products/kaimono-abon-ayam.jpeg'
import kaimonoChickenFloss150g from '@/assets/images/products/kaimono-chicken-floss-150g.jpeg'

// ===== PRODUK BARU: ABON ANAK =====
import laveeAbonAyam from '@/assets/images/products/lavee-abon-ayam.jpeg'
import milieMealAbon from '@/assets/images/products/milie-meal-abon.jpeg'

// ===== PRODUK BARU: GULA AREN =====
import kaimonoPalmSugar from '@/assets/images/products/kaimono-palm-sugar-flat.jpeg'
import doretoPalmSugarFlat from '@/assets/images/products/doreto-palm-sugar-flat.jpeg'
import doretoPalmSugar from '@/assets/images/products/doreto-palm-sugar.jpeg'
import takamiPalmSugar from '@/assets/images/products/takami-palm-sugar.jpeg'
import dinePalmSugar from '@/assets/images/products/dine-palm-siugar.jpeg'

// ===== PRODUK BARU: SELAI / FRUIT MASH =====
import produkGabungan from '@/assets/images/products/produk-gabungan.jpeg'
import produkGabungan29 from '@/assets/images/products/29.jpeg'

// ===== PRODUK BARU: FROZEN FOOD =====
import enakanIniBaksoAyam from '@/assets/images/products/enakan-ini-bakso-ayam.jpeg'
import enakanIniBaksoIkan from '@/assets/images/products/enakan-ini-bakso-ikan.jpeg'
import enakanIniBaksoSapi from '@/assets/images/products/enakan-ini-bakso-sapi.jpeg'

export const portfolioCategories = [
  { key: 'all', label: 'Semua' },
  { key: 'abon', label: 'Abon' },
  { key: 'gula', label: 'Gula Aren' },
  { key: 'selai', label: 'Selai & Fruit Mash' },
  { key: 'frozen-food', label: 'Frozen Food' },
]

// ===== KONSTANTA BERSAMA =====
const kaimonoAbonHighlights = [
  'Tinggi protein',
  'Bahan baku pilihan berkualitas',
  'Tanpa pengawet & pewarna buatan',
  'Gula aren & stevia ber-IG rendah',
]
const kaimonoAbonUsage = 'Saran penyajian: nasi, mie, bubur, telur, roti, atau kentang + abon.'
const kaimonoAbonSweetener =
  'gula aren dan gula stevia ber-IG rendah, bawang merah, bawang putih, minyak kelapa, rempah, garam.'

const palmPowderUsage =
  'Panas: tambahkan 10–30 g ke minuman hangat, aduk hingga rata lalu sajikan. Dingin: tambahkan 10–30 g ke minuman dingin, masukkan es batu, aduk dan nikmati.'
const palmLiquidUsage =
  'Panas: tambahkan 2–3 sendok teh ke minuman hangat, aduk hingga rata lalu sajikan. Dingin: tambahkan 2–3 sendok teh ke minuman dingin, masukkan es batu, aduk dan nikmati.'

const baksoHighlights = [
  'Tinggi protein',
  'Bahan baku pilihan berkualitas',
  'Tanpa pengawet & pewarna buatan',
  'Simpan beku pada -16°C',
]
const baksoUsage =
  '1) Panaskan 2 liter air, campurkan kaldu sapi, ayam, atau ikan. 2) Tambahkan bumbu perasa ke kaldu. 3) Masukkan bakso Enakan Ini. 4) Sajikan bersama pelengkap. Simpan di freezer dan konsumsi segera setelah dibuka.'
const baksoCerts = 'Halal, HACCP, NKV'

export const portfolioProducts = [
  // ================= PRODUK LAMA =================
  {
    id: 'soji-abon-ayam',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Soji',
    title: 'Soji Abon Ayam',
    badge: 'Brand SJI',
    image: abonAyam,
    weight: '50 gram',
    description:
      'Abon pertama di Indonesia dengan daging ayam kampung yang rasanya lebih gurih. Cocok untuk topping, isian roti, atau teman makan nasi.',
    highlights: [
      'Tinggi protein',
      'Tanpa pengawet',
      'Tanpa penguat rasa',
      'Gula aren & stevia ber-IG rendah',
    ],
    ingredients:
      'Daging ayam kampung, gula aren dan gula stevia ber-IG rendah, bawang merah, bawang putih, minyak kelapa, rempah, garam.',
    usage: null,
    certifications: 'Halal, HACCP, NKV, BPOM',
  },
  {
    id: 'soji-abon-sapi',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Soji',
    title: 'Soji Abon Sapi',
    badge: 'Brand SJI',
    image: abonSapi,
    weight: '50 gram',
    description:
      'Abon sapi dengan rasa gurih yang membuat momen makan lebih lahap dan bergizi. Bisa langsung dimakan atau dipakai sebagai topping dan filling roti.',
    highlights: [
      'Tinggi protein',
      'Tanpa pengawet',
      'Tanpa penguat rasa',
      'Gula aren & stevia ber-IG rendah',
    ],
    ingredients:
      'Daging sapi, gula aren dan gula stevia ber-IG rendah, bawang merah, bawang putih, minyak kelapa, rempah, garam.',
    usage: null,
    certifications: 'Halal, HACCP, NKV, BPOM',
  },
  {
    id: 'cinta-barista-palm-sugar',
    category: 'gula',
    icon: 'fas fa-mortar-pestle',
    brand: 'Cinta Barista',
    title: 'Cinta Barista Powder Palm Sugar',
    badge: 'Private Label',
    image: cintaBarista,
    weight: '1000 gram',
    description:
      'Gula aren bubuk alami yang dipakai barista profesional. Larut mudah di minuman panas maupun dingin.',
    highlights: [
      'Gula aren 100% alami',
      'Untuk minuman panas & dingin',
      'Dipakai barista profesional',
      'Premium quality',
    ],
    ingredients: '100% gula aren.',
    usage:
      'Tambahkan 10–30 g ke minuman, lalu aduk rata. Untuk minuman dingin, masukkan es batu terlebih dahulu.',
    certifications: 'Halal, HACCP, BPOM',
  },
  {
    id: 'ok-uk-palm-sugar',
    category: 'gula',
    icon: 'fas fa-mortar-pestle',
    brand: 'OK UK',
    title: 'OK UK Powder Palm Sugar',
    badge: 'Private Label',
    image: okUk,
    weight: '1000 gram',
    description:
      'Gula aren bubuk alami dalam kemasan hitam dan emas. Formulanya sama dengan Cinta Barista, hanya identitas mereknya yang berbeda.',
    highlights: [
      'Gula aren 100% alami',
      'Untuk minuman panas & dingin',
      'Dipakai barista profesional',
      'Premium quality',
    ],
    ingredients: '100% gula aren.',
    usage:
      'Tambahkan 10–30 g ke minuman, lalu aduk rata. Untuk minuman dingin, masukkan es batu terlebih dahulu.',
    certifications: 'Halal, HACCP, BPOM',
  },

  // ================= KAIMONO: ABON =================
  {
    id: 'kaimono-abon-ikan-tuna-flat',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Abon Ikan Tuna (Desain Label)',
    badge: 'Brand SJI',
    image: kaimonoAbonIkanTunaFlat,
    weight: 'Sesuai pesanan',
    description:
      'Abon ikan tuna dari ikan pilihan berkualitas tinggi dengan maskot ikan ungu yang ceria. Cocok untuk teman nasi, mie, bubur, telur, roti, dan kentang.',
    highlights: kaimonoAbonHighlights,
    ingredients: `Ikan tuna pilihan, kaldu ikan, ${kaimonoAbonSweetener}`,
    usage: kaimonoAbonUsage,
    certifications: 'Halal, HACCP, NKV',
  },
  {
    id: 'kaimono-abon-ikan-tuna',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Abon Ikan Tuna 1 kg',
    badge: 'Brand SJI',
    image: kaimonoAbonIkanTuna,
    weight: '1000 gram',
    description:
      'Abon ikan tuna dalam standing pouch 1 kg dengan jendela transparan dan maskot ikan. Praktis untuk kebutuhan keluarga maupun usaha makanan.',
    highlights: kaimonoAbonHighlights,
    ingredients: `Daging ikan pilihan, kaldu ikan, ${kaimonoAbonSweetener}`,
    usage: kaimonoAbonUsage,
    certifications: 'Halal, HACCP, NKV',
  },
  {
    id: 'kaimono-abon-sapi-flat',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Abon Sapi (Desain Label)',
    badge: 'Brand SJI',
    image: kaimonoAbonSapiFlat,
    weight: 'Sesuai pesanan',
    description:
      'Abon sapi dari daging pilihan berkualitas tinggi dengan maskot sapi merah yang ramah. Membuat makan lebih lezat dan bergizi.',
    highlights: kaimonoAbonHighlights,
    ingredients: `Daging sapi, kaldu sapi, ${kaimonoAbonSweetener}`,
    usage: kaimonoAbonUsage,
    certifications: 'Halal, HACCP, NKV, BPOM',
  },
  {
    id: 'kaimono-abon-sapi',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Abon Sapi 1 kg',
    badge: 'Brand SJI',
    image: kaimonoAbonSapi,
    weight: '1000 gram',
    description:
      'Abon sapi dalam standing pouch 1 kg dengan jendela transparan dan maskot sapi. Cocok untuk topping, isian roti, dan teman makan.',
    highlights: kaimonoAbonHighlights,
    ingredients: `Daging sapi, kaldu sapi, ${kaimonoAbonSweetener}`,
    usage: kaimonoAbonUsage,
    certifications: 'Halal, HACCP, NKV, BPOM',
  },
  {
    id: 'kaimono-abon-sapi-100g',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Abon Sapi 100 g (Konsep Anak)',
    badge: 'Konsep Desain',
    image: kaimonoAbonSapi100g,
    weight: '100 gram',
    description:
      'Konsep kemasan abon sapi 100 g bernuansa krem dengan maskot sapi, ditujukan untuk anak ceria. Rasa sapi gurih dengan klaim tinggi protein dan rendah garam.',
    highlights: ['Tinggi protein', 'Tanpa MSG', 'Rendah garam', 'Untuk anak ceria'],
    ingredients: 'Belum tercantum pada desain.',
    usage: null,
    certifications: 'Halal MUI, BPOM MD',
  },
  {
    id: 'kaimono-abon-ayam-flat',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Abon Ayam (Desain Label)',
    badge: 'Brand SJI',
    image: kaimonoAbonAyamFlat,
    weight: 'Sesuai pesanan',
    description:
      'Abon ayam dari daging pilihan berkualitas tinggi dengan maskot ayam biru yang mengacungkan jempol. Lezat dan bergizi untuk segala hidangan.',
    highlights: kaimonoAbonHighlights,
    ingredients: `Daging ayam pilihan, kaldu ayam, ${kaimonoAbonSweetener}`,
    usage: kaimonoAbonUsage,
    certifications: 'Halal, HACCP, NKV, BPOM',
  },
  {
    id: 'kaimono-abon-ayam',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Abon Ayam 1 kg',
    badge: 'Brand SJI',
    image: kaimonoAbonAyam,
    weight: '1000 gram',
    description:
      'Abon ayam dalam standing pouch 1 kg dengan jendela transparan dan maskot ayam. Informasi nilai gizi lengkap tercantum di bagian belakang kemasan.',
    highlights: kaimonoAbonHighlights,
    ingredients: `Daging ayam pilihan, kaldu ayam, ${kaimonoAbonSweetener}`,
    usage: kaimonoAbonUsage,
    certifications: 'Halal, HACCP, NKV, BPOM',
  },
  {
    id: 'kaimono-chicken-floss-150g',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Kaimono',
    title: 'Kaimono Chicken Floss 150 g',
    badge: 'Konsep Desain',
    image: kaimonoChickenFloss150g,
    weight: '150 gram',
    description:
      'Konsep kemasan chicken floss (abon ayam) 150 g dengan maskot anak ayam berpakaian koki. Untuk anak dan keluarga.',
    highlights: ['Tanpa MSG', 'Tinggi protein', 'Bahan alami', 'Untuk anak & keluarga'],
    ingredients: 'Belum tercantum pada desain.',
    usage: null,
    certifications: 'Belum tercantum pada desain',
  },

  // ================= ABON ANAK =================
  {
    id: 'lavee-abon-ayam',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'LaVee',
    title: 'LaVee Abon Ayam untuk Si Kecil',
    badge: 'Konsep Desain',
    image: laveeAbonAyam,
    weight: '60 gram',
    description:
      'Abon ayam untuk si kecil dengan bahan pilihan berkualitas, diolah higienis, dan penuh nutrisi untuk mendukung pertumbuhan setiap hari.',
    highlights: [
      'Tinggi protein & zat besi',
      'Bahan pilihan berkualitas',
      'Tanpa pengawet',
      'Tanpa pewarna buatan',
    ],
    ingredients:
      'Daging ayam, gula, minyak nabati, bumbu-bumbu, garam, kecap manis, bawang putih, bawang merah.',
    usage: 'Saran penyajian: nasi, bubur, roti, kentang, mie, atau telur + abon.',
    certifications: 'Halal',
  },
  {
    id: 'milie-meal-abon',
    category: 'abon',
    icon: 'fas fa-drumstick-bite',
    brand: 'Milie Meal',
    title: 'Milie Meal Abon (Ayam, Sapi, Tuna)',
    badge: 'Konsep Desain',
    image: milieMealAbon,
    weight: '60 gram',
    description:
      'Abon untuk anak Indonesia usia 1+ tahun dalam tiga varian: ayam, sapi, dan tuna. Terinspirasi dari cinta seorang Mama yang ingin memberikan yang terbaik di setiap waktu makan.',
    highlights: [
      'Protein berkualitas',
      'Omega 3 & 6 untuk otak',
      'Tinggi zat besi',
      'Tanpa pengawet & pewarna buatan',
    ],
    ingredients: 'Belum tercantum pada desain.',
    usage: 'Cara nikmat: nasi, bubur, roti, kentang, mie, atau telur + abon.',
    certifications: 'Belum tercantum pada desain',
  },

  // ================= GULA AREN =================
  {
    id: 'kaimono-palm-sugar',
    category: 'gula',
    icon: 'fas fa-mortar-pestle',
    brand: 'Kaimono',
    title: 'Kaimono Palm Sugar Powder',
    badge: 'Brand SJI',
    image: kaimonoPalmSugar,
    weight: 'Sesuai pesanan',
    description:
      'Gula aren bubuk 100% untuk minuman panas dan dingin dengan desain label hitam dan oranye bernuansa modern.',
    highlights: [
      'Gula aren 100% alami',
      'Untuk minuman panas & dingin',
      'Powder base product',
      'Praktis dan mudah larut',
    ],
    ingredients: '100% gula aren.',
    usage: palmPowderUsage,
    certifications: 'Halal, HACCP, BPOM',
  },
  {
    id: 'doreto-palm-sugar-flat',
    category: 'gula',
    icon: 'fas fa-mortar-pestle',
    brand: 'Doreto',
    title: 'Doreto Palm Sugar Powder (Desain Label)',
    badge: 'Private Label',
    image: doretoPalmSugarFlat,
    weight: 'Sesuai pesanan',
    description:
      'Desain label gula aren bubuk Doreto dengan formula yang sama seperti merek lain, hanya identitas mereknya yang berbeda.',
    highlights: [
      'Gula aren 100% alami',
      'Untuk minuman panas & dingin',
      'Powder base product',
      'Praktis dan mudah larut',
    ],
    ingredients: '100% gula aren.',
    usage: palmPowderUsage,
    certifications: 'Halal, HACCP',
  },
  {
    id: 'doreto-palm-sugar',
    category: 'gula',
    icon: 'fas fa-mortar-pestle',
    brand: 'Doreto',
    title: 'Doreto Palm Sugar Powder 1 kg',
    badge: 'Private Label',
    image: doretoPalmSugar,
    weight: '1000 gram',
    description:
      'Gula aren bubuk dalam standing pouch hitam 1 kg dengan jendela label putih. Untuk minuman panas maupun dingin.',
    highlights: [
      'Gula aren 100% alami',
      'Untuk minuman panas & dingin',
      'Powder base product',
      'Praktis dan mudah larut',
    ],
    ingredients: '100% gula aren.',
    usage: palmPowderUsage,
    certifications: 'Halal, HACCP',
  },
  {
    id: 'takami-liquid-palm-sugar',
    category: 'gula',
    icon: 'fas fa-tint',
    brand: 'Takami',
    title: 'Takami Liquid Palm Sugar',
    badge: 'Brand SJI',
    image: takamiPalmSugar,
    weight: '1000 ml',
    description:
      'Gula aren cair 100% dalam standing pouch krem bermotif peta Nusantara. Siap dituang ke minuman panas maupun dingin.',
    highlights: [
      'Gula aren 100% alami',
      'Liquid base product',
      'Untuk minuman panas & dingin',
      'Praktis ditakar per sendok',
    ],
    ingredients: '100% gula aren.',
    usage: palmLiquidUsage,
    certifications: 'Halal, HACCP',
  },
  {
    id: 'dine-liquid-palm-sugar',
    category: 'gula',
    icon: 'fas fa-tint',
    brand: 'Dine',
    title: 'Dine Liquid Palm Sugar',
    badge: 'Private Label',
    image: dinePalmSugar,
    weight: '1000 ml',
    description:
      'Gula aren cair 100% dalam standing pouch hitam dengan ilustrasi pura Bali. Cocok untuk kedai kopi dan minuman kekinian.',
    highlights: [
      'Gula aren 100% alami',
      'Liquid base product',
      'Untuk minuman panas & dingin',
      'Praktis ditakar per sendok',
    ],
    ingredients: '100% gula aren.',
    usage: palmLiquidUsage,
    certifications: 'Halal, HACCP',
  },

  // ================= SELAI / FRUIT MASH =================
  {
    id: 'sji-fruit-mash-koleksi',
    category: 'selai',
    icon: 'fas fa-apple-alt',
    brand: 'Momomi, Mamami, Momiko, Kaori, Kashi, Takami',
    title: 'Koleksi Fruit Mash Premium',
    badge: 'Konsep Desain',
    image: produkGabungan,
    weight: 'Belum ditentukan',
    description:
      'Konsep enam lini fruit mash dengan karakter merek berbeda: stroberi, mangga, blueberry, raspberry, mixed berry, dan persik. Tampilan dari ceria hingga mewah.',
    highlights: [
      '100% buah asli',
      'Fruit mash',
      'Tanpa bahan tambahan',
      'Premium fruit collection',
    ],
    ingredients: '100% buah asli (fruit mash), tanpa bahan tambahan.',
    usage: null,
    certifications: 'Belum tercantum pada desain',
  },
  {
    id: 'takami-fruit-mash-8-varian',
    category: 'selai',
    icon: 'fas fa-apple-alt',
    brand: 'Takami',
    title: 'Takami Fruit Mash 8 Varian',
    badge: 'Konsep Desain',
    image: produkGabungan29,
    weight: 'Belum ditentukan',
    description:
      'Fruit mash Takami dalam delapan varian: nanas, stroberi, raspberry, blueberry, melon, mangga, srikaya, dan mix fruit. Pure fruit, true taste.',
    highlights: [
      '100% buah asli',
      'Tanpa bahan tambahan',
      'Pure fruit mash',
      'Natural goodness',
    ],
    ingredients: '100% buah asli (fruit mash), tanpa bahan tambahan.',
    usage: null,
    certifications: 'Belum tercantum pada desain',
  },

  // ================= FROZEN FOOD =================
  {
    id: 'enakan-ini-bakso-ayam',
    category: 'frozen-food',
    icon: 'fas fa-snowflake',
    brand: 'Enakan Ini',
    title: 'Enakan Ini Bakso Ayam',
    badge: 'Private Label',
    image: enakanIniBaksoAyam,
    weight: 'Isi 50 butir',
    description:
      'Bakso ayam dengan cita rasa gurih dan tekstur kenyal. Setiap hidangan jadi semakin istimewa dan menggugah selera.',
    highlights: baksoHighlights,
    ingredients:
      'Daging ayam, air, tepung tapioka, putih telur, garam, bawang putih, bawang merah, merica, gula, dan bumbu penyedap.',
    usage: baksoUsage,
    certifications: baksoCerts,
  },
  {
    id: 'enakan-ini-bakso-ikan',
    category: 'frozen-food',
    icon: 'fas fa-snowflake',
    brand: 'Enakan Ini',
    title: 'Enakan Ini Bakso Ikan',
    badge: 'Private Label',
    image: enakanIniBaksoIkan,
    weight: 'Isi 50 butir',
    description:
      'Bakso ikan dengan cita rasa gurih dan tekstur kenyal. Setiap hidangan jadi semakin istimewa dan menggugah selera.',
    highlights: baksoHighlights,
    ingredients:
      'Daging ikan, air, tepung tapioka, putih telur, garam, bawang putih, bawang merah, merica, gula, dan bumbu penyedap.',
    usage: baksoUsage,
    certifications: baksoCerts,
  },
  {
    id: 'enakan-ini-bakso-sapi',
    category: 'frozen-food',
    icon: 'fas fa-snowflake',
    brand: 'Enakan Ini',
    title: 'Enakan Ini Bakso Sapi',
    badge: 'Private Label',
    image: enakanIniBaksoSapi,
    weight: 'Isi 50 butir',
    description:
      'Bakso sapi dengan cita rasa gurih dan tekstur kenyal. Setiap hidangan jadi semakin istimewa dan menggugah selera.',
    highlights: baksoHighlights,
    ingredients:
      'Daging sapi, air, tepung tapioka, putih telur, garam, bawang putih, bawang merah, merica, gula, dan bumbu penyedap.',
    usage: baksoUsage,
    certifications: baksoCerts,
  },
]
