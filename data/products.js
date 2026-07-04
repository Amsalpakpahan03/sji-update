import abonImage from '@/assets/images/products/abon-protein.webp'
import frozenImage from '@/assets/images/products/frozen-fruit.webp'
import gulaArenCair from '@/assets/images/products/gula-aren-cair.webp'
import gulaArenCetak from '@/assets/images/products/gula-aren-cetak.webp'
import gulaArenSemut from '@/assets/images/products/gula-aren-semut.webp'
import gulaKelapaCair from '@/assets/images/products/gula-kelapa-cair.webp'
import gulaKelapaCetak from '@/assets/images/products/gula-kelapa-cetak.webp'
import gulaKelapaPowder from '@/assets/images/products/gula-kelapa-powder.webp'
import sweetenerImage from '@/assets/images/products/natural-sweetener.webp'
import peanutImage from '@/assets/images/products/roasted-peanut.webp'
import fillingImage from '@/assets/images/products/savory-filling.webp'

export const productImages = {
  abon: abonImage,
  frozen: frozenImage,
  filling: fillingImage,
  sweetener: sweetenerImage,
  peanut: peanutImage,
}

export const products = [
  {
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Olahan Protein',
    image: productImages.abon,
    badge: 'Best Seller',
    items: ['Abon sapi', 'Abon ayam', 'Custom flavor', 'Savory topping & filling'],
  },
  {
    icon: 'fas fa-snowflake',
    title: 'Frozen Fruit',
    image: productImages.frozen,
    badge: 'Populer',
    items: ['Frozen banana', 'Processed frozen fruit', 'Custom preparation'],
  },
  {
    icon: 'fas fa-apple-alt',
    title: 'Savory Filling',
    image: productImages.filling,
    badge: 'Favorite',
    items: ['Filling bakery', 'Filling snack', 'Filling frozen food', 'Ready-to-use'],
  },
  {
    icon: 'fas fa-leaf',
    title: 'Natural Sweetener',
    image: productImages.sweetener,
    badge: 'Organik',
    items: ['Gula aren', 'Gula kelapa'],
  },
  {
    icon: 'fas fa-seedling',
    title: 'Roasted Peanut',
    image: productImages.peanut,
    badge: 'Crispy',
    items: ['Kacang sangrai', 'Pengolahan custom'],
  },
  {
    icon: 'fas fa-cube',
    title: 'Gula Aren Semut',
    image: gulaArenSemut,
    badge: 'Natural',
    items: [
      'Gula aren bubuk halus',
      'Kemasan 250g, 500g, 1kg',
      'Kadar air rendah',
      'Cocok untuk minuman & kue',
    ],
  },
  {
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
    icon: 'fas fa-cube',
    title: 'Gula Aren Cetak',
    image: gulaArenCetak,
    badge: 'Tradisional',
    items: ['Gula aren batangan', 'Ukuran 50g, 100g', 'Kemasan vakum', 'Tahan lama'],
  },
  {
    icon: 'fas fa-tint',
    title: 'Gula Kelapa Cair',
    image: gulaKelapaCair,
    badge: 'Murni',
    items: [
      'Sirup gula kelapa',
      'Kemasan botol 500ml',
      'Rasa karamel khas',
      'Untuk topping & minuman',
    ],
  },
  {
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
