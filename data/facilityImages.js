import facility1 from '@/assets/images/facility/1.webp'
import facility2 from '@/assets/images/facility/2.webp'
import facility3 from '@/assets/images/facility/3.webp'
import facility4 from '@/assets/images/facility/4.webp'
import facility5 from '@/assets/images/facility/5.webp'
import facility6 from '@/assets/images/facility/6.webp'
import facility7 from '@/assets/images/facility/7.webp'

export const baseFacilityImages = [
  { src: facility1, alt: 'Fasilitas Produksi 1' },
  { src: facility2, alt: 'Fasilitas Produksi 2' },
  { src: facility3, alt: 'Fasilitas Produksi 3' },
  { src: facility4, alt: 'Fasilitas Produksi 4' },
  { src: facility5, alt: 'Fasilitas Produksi 5' },
  { src: facility6, alt: 'Fasilitas Produksi 6' },
  { src: facility7, alt: 'Fasilitas Produksi 7' },
]

export const extendedFacilityImages = [
  ...baseFacilityImages,
  { src: facility1, alt: 'Fasilitas Produksi 1' },
  { src: facility3, alt: 'Fasilitas Produksi 3' },
  { src: facility5, alt: 'Fasilitas Produksi 5' },
  { src: facility2, alt: 'Fasilitas Produksi 2' },
]
