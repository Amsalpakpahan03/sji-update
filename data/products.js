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
// 3. DATA PRODUK (HANYA YANG PUNYA GAMBAR)
// ============================================================
export const products = [
  {
    id: 'abon-protein', // <-- ID unik untuk routing
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Olahan Protein',
    image: abonImage,
    badge: 'Best Seller',
    items: abonVariants, // 23 varian child
  },
  {
    id: 'gula-aren-semut',
    icon: 'fas fa-mortar-pestle',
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
    icon: 'fas fa-mortar-pestle',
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
