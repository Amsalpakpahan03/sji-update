// data/certifications.js
import bpomAyamImg from '@/assets/images/certificates/certificate-bpom-md-abon-ayam.webp'
import bpomSapiImg from '@/assets/images/certificates/certificate-bpom-md-abon-sapi.webp'
import fsscImg from '@/assets/images/certificates/certificate-fssc-22000.webp'
import haccpImg from '@/assets/images/certificates/certificate-haccp.webp'
import halalAbonImg from '@/assets/images/certificates/certificate-halal-abon.webp'
import halalImg from '@/assets/images/certificates/certificate-halal.webp'
import isoImg from '@/assets/images/certificates/certificate-iso-9001.webp'
import nkvImg from '@/assets/images/certificates/certificate-nkv.webp'

export const certifications = [
  {
    id: 1,
    name: 'HACCP',
    image: haccpImg,
    description: 'Hazard Analysis Critical Control Point',
  },
  {
    id: 2,
    name: 'BPOM MD Abon Ayam',
    image: bpomAyamImg,
    description: 'Registrasi Produk Pangan BPOM MD Abon Ayam',
  },
  {
    id: 3,
    name: 'BPOM MD Abon Sapi',
    image: bpomSapiImg,
    description: 'Registrasi Produk Pangan BPOM MD Abon Sapi',
  },
  {
    id: 4,
    name: 'Halal',
    image: halalImg,
    description: 'Bersertifikat Halal MUI',
  },
  {
    id: 5,
    name: 'Halal',
    image: halalAbonImg,
    description: 'Bersertifikat Halal MUI untuk Abon',
  },
  {
    id: 6,
    name: 'ISO 9001',
    image: isoImg,
    description: 'Manajemen Mutu',
  },
  {
    id: 7,
    name: 'NKV',
    image: nkvImg,
    description: 'Nomor Kontrol Veteriner',
  },
  // Sertifikat tanpa gambar (gunakan ikon placeholder)
  {
    id: 8,
    name: 'FSSC 22000',
    image: fsscImg,
    description: 'Sistem Keamanan Pangan',
  },
  {
    id: 9,
    name: 'GMP',
    image: null,
    description: 'Good Manufacturing Practice',
  },
]
