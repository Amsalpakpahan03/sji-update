// ============================================================
// 1. IMPORT GAMBAR YANG TERSEDIA (6 FILE)
// ============================================================
import abonImage from '@/assets/images/products/abon-protein.webp'
import gulaArenCair from '@/assets/images/products/gula-aren-cair.webp'
import gulaArenCetak from '@/assets/images/products/gula-aren-cetak.webp'
import gulaArenPowder from '@/assets/images/products/gula-aren-powder.webp'
import gulaKelapaCetak from '@/assets/images/products/gula-kelapa-cetak.webp'
import gulaKelapaPowder from '@/assets/images/products/gula-kelapa-powder.webp'

// ============================================================
// 2. DAFTAR VARIAN ABON (LENGKAP)
// ============================================================
const abonVariants = [
  // ---- SAPI ----
  'Abon Sapi Original',
  'Abon Sapi Pedas',
  'Abon Sapi Rendang',
  'Abon Sapi Gepuk',
  'Abon Sapi Keju',
  'Abon Sapi Rumput Laut',
  'Abonori Sapi Cheese',
  'Abon Sapi Wortel',
  'Abon Sapi Brokoli',
  'Abon Sapi Mix Vegetables',
  // ---- AYAM ----
  'Abon Ayam Original',
  'Abon Ayam Pedas',
  'Abon Ayam Rendang',
  'Abon Ayam Balado',
  'Abon Ayam Opor',
  'Abon Ayam Kari',
  'Abon Ayam Gulai',
  'Abon Ayam Keju',
  'Abon Ayam Rumput Laut',
  'Abon Ayam Spicy Korea',
  'Abon Ayam Wortel',
  'Abon Ayam Brokoli',
  'Abon Ayam Mix Vegetables',
]

// ============================================================
// 3. DATA PRODUK (PARENT) - UNTUK HALAMAN DETAIL
// ============================================================
export const products = [
  {
    id: 'abon-protein',
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Olahan Protein',
    image: abonImage,
    badge: 'Best Seller',
    items: abonVariants, // 23 varian
  },
  {
    id: 'gula-aren-semut',
    icon: 'fas fa-cube',
    title: 'Gula Aren Semut',
    image: gulaArenPowder,
    badge: 'Natural',
    items: [
      'Gula aren bubuk halus',
      'Kemasan 250g, 500g, 1kg',
      'Kadar air rendah',
      'Cocok untuk minuman & kue',
    ],
  },
  {
    id: 'gula-aren-cair',
    icon: 'fas fa-tint',
    title: 'Gula Aren Cair',
    image: gulaArenCair,
    badge: 'Liquid Gold',
    items: [
      'Sirup gula aren alami',
      'Kemasan botol 500ml, 1L',
      'Tanpa pengawet',
      'Untuk minuman & masakan',
    ],
  },
  {
    id: 'gula-aren-cetak',
    icon: 'fas fa-cube',
    title: 'Gula Aren Cetak',
    image: gulaArenCetak,
    badge: 'Tradisional',
    items: ['Gula aren batangan', 'Ukuran 50g, 100g', 'Kemasan vakum', 'Tahan lama'],
  },
  {
    id: 'gula-kelapa-cetak',
    icon: 'fas fa-cube',
    title: 'Gula Kelapa Cetak',
    image: gulaKelapaCetak,
    badge: 'Asli',
    items: [
      'Gula kelapa batangan',
      'Ukuran 50g, 100g',
      'Kemasan ramah lingkungan',
      'Rasa gurih manis',
    ],
  },
  {
    id: 'gula-kelapa-powder',
    icon: 'fas fa-powder',
    title: 'Gula Kelapa Powder',
    image: gulaKelapaPowder,
    badge: 'Instan',
    items: [
      'Gula kelapa bubuk',
      'Halus & cepat larut',
      'Kemasan 250g, 500g',
      'Untuk bakery & minuman',
    ],
  },
]

// ============================================================
// 4. PRODUCT CATEGORIES - UNTUK GRID DI HALAMAN PRODUK
// ============================================================
export const productCategories = [
  {
    id: 'abon-protein',
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Olahan Protein',
    description: 'Olahan daging sapi & ayam premium dengan 23 varian rasa',
    image: abonImage,
    badge: 'Best Seller',
    count: '23 varian',
    tag: 'Premium',
  },
  {
    id: 'gula-aren-semut',
    icon: 'fas fa-cube',
    title: 'Gula Aren Semut',
    description: 'Gula aren kristal alami untuk minuman & kue',
    image: gulaArenPowder,
    badge: 'Natural',
    count: '3 ukuran',
    tag: 'Kristal',
  },
  {
    id: 'gula-aren-cair',
    icon: 'fas fa-tint',
    title: 'Gula Aren Cair',
    description: 'Sirup gula aren premium untuk minuman & masakan',
    image: gulaArenCair,
    badge: 'Liquid Gold',
    count: '2 ukuran',
    tag: 'Cair',
  },
  {
    id: 'gula-aren-cetak',
    icon: 'fas fa-cube',
    title: 'Gula Aren Cetak',
    description: 'Gula aren batangan tradisional berkualitas',
    image: gulaArenCetak,
    badge: 'Tradisional',
    count: '2 ukuran',
    tag: 'Cetak',
  },
  {
    id: 'gula-kelapa-cetak',
    icon: 'fas fa-cube',
    title: 'Gula Kelapa Cetak',
    description: 'Gula kelapa batangan asli untuk kebutuhan sehari-hari',
    image: gulaKelapaCetak,
    badge: 'Asli',
    count: '2 ukuran',
    tag: 'Cetak',
  },
  {
    id: 'gula-kelapa-powder',
    icon: 'fas fa-powder',
    title: 'Gula Kelapa Powder',
    description: 'Gula kelapa bubuk instan untuk minuman & baking',
    image: gulaKelapaPowder,
    badge: 'Instan',
    count: '2 ukuran',
    tag: 'Bubuk',
  },
]
