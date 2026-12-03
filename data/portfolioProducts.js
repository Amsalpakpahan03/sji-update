import abonAyam from '@/assets/images/products/soji-abon-ayam.jpeg'
import abonSapi from '@/assets/images/products/soji-abon-sapi.jpeg'
import cintaBarista from '@/assets/images/products/cinta-barista-palm-sugar.jpeg'
import okUk from '@/assets/images/products/ok-uk-palm-sugar.jpeg'

export const portfolioCategories = [
  { key: 'all', label: 'Semua' },
  { key: 'abon', label: 'Abon Soji' },
  { key: 'gula', label: 'Gula Aren Bubuk' },
]

export const portfolioProducts = [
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
]