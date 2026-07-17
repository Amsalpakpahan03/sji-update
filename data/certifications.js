// data/certifications.js
import fsscImg from '@/assets/images/certificates/certificate-fssc-22000.webp'
import halalImg from '@/assets/images/certificates/certificate-halal.webp'
import isoImg from '@/assets/images/certificates/certificate-iso-9001.webp'
import nkvImg from '@/assets/images/certificates/certificate-nkv.webp'

export const certifications = [
  {
    id: 1,
    name: 'FSSC 22000',
    image: fsscImg,
    description: 'Sistem Keamanan Pangan',
  },
  {
    id: 2,
    name: 'Halal',
    image: halalImg,
    description: 'Bersertifikat Halal MUI',
  },
  {
    id: 3,
    name: 'ISO 9001',
    image: isoImg,
    description: 'Manajemen Mutu',
  },
  {
    id: 4,
    name: 'NKV',
    image: nkvImg,
    description: 'Nomor Kontrol Veteriner',
  },
  // Sertifikat tanpa gambar (gunakan ikon placeholder)
  {
    id: 5,
    name: 'HACCP',
    image: null,
    description: 'Hazard Analysis Critical Control Point',
  },
  {
    id: 6,
    name: 'BPOM MD',
    image: null,
    description: 'Registrasi Produk Pangan',
  },
  {
    id: 7,
    name: 'GMP',
    image: null,
    description: 'Good Manufacturing Practice',
  },
]
