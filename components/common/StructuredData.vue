<script setup>
import { useHead } from '#app'

// ============================================================
// DATA LENGKAP PERUSAHAAN (KONSISTEN DENGAN useCustomSeoMeta)
// ============================================================
const siteName = 'PT. Suryamas Jaya Internasional'
const siteUrl = 'https://www.suryamasjayainternasional.com'
const logo = 'https://www.suryamasjayainternasional.com/logo.png'

const companyData = {
  name: siteName,
  alternateName: 'SJI',
  slogan: 'Food Manufacture',
  foundingDate: '1980',
  foundingLocation: 'Boyolali, Jawa Tengah',
  description:
    'PT Suryamas Jaya Internasional (SJI) merupakan perusahaan pengolahan pangan Indonesia yang berkembang dari pengalaman panjang keluarga di industri makanan sejak tahun 1980. Perjalanan tersebut dimulai dari industri pengolahan abon di Boyolali, Jawa Tengah. Hari ini, SJI hadir sebagai mitra manufaktur pangan yang fleksibel, adaptif, dan berorientasi pada pertumbuhan jangka panjang bersama para mitra bisnis.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Raya Ir. Purnomo Sidi, RT/RW 005/004, Lingkar Bojongsari Bojong Kantong',
    addressLocality: 'Kota Banjar',
    addressRegion: 'Jawa Barat',
    postalCode: '46335',
    addressCountry: 'Indonesia',
  },
  telephone: '(0265) 560 3532',
  email: 'info@suryamasjayainternasional.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+62813-1000-0442',
    email: 'info@suryamasjayainternasional.com',
    availableLanguage: ['Indonesian', 'English'],
  },
  certifications: [
    'BPOM',
    'GMP Standard',
    'HACCP Certified',
    'Sertifikasi Halal',
    'NKV Certified',
    'ISO 9001',
    'FSSC 22000',
  ],
  vision:
    'Menjadi mitra manufaktur pangan terpercaya yang mendukung pertumbuhan brand-brand Indonesia.',
  mission: [
    'Solusi manufaktur fleksibel & adaptif',
    'Standar kualitas & keamanan pangan tertinggi',
    'Kemitraan jangka panjang saling menguntungkan',
    'Inovasi sesuai kebutuhan pasar Indonesia',
  ],
  capabilities: [
    '1-Hectare Facility',
    'OEM Manufacturing',
    'Multi-Sector Reach (Bakery, HORECA, Retail)',
    'Certified Quality',
  ],
  sameAs: [
    'https://www.instagram.com/sjifood',
    'https://www.linkedin.com/company/sjifood',
    'https://www.facebook.com/sjifood',
  ],
}

// ============================================================
// ORGANIZATION SCHEMA (LENGKAP)
// ============================================================
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'FoodManufacturer'],
  name: companyData.name,
  alternateName: companyData.alternateName,
  slogan: companyData.slogan,
  description: companyData.description,
  url: siteUrl,
  logo: logo,
  foundingDate: companyData.foundingDate,
  foundingLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Boyolali',
      addressRegion: 'Jawa Tengah',
      addressCountry: 'Indonesia',
    },
  },
  address: companyData.address,
  telephone: companyData.telephone,
  email: companyData.email,
  contactPoint: companyData.contactPoint,
  sameAs: companyData.sameAs,
  award: companyData.certifications.map((cert) => `Sertifikasi ${cert}`),
  hasCertification: companyData.certifications.map((cert) => ({
    '@type': 'Certification',
    name: cert,
  })),
  vision: companyData.vision,
  mission: companyData.mission,
  knowsAbout: companyData.capabilities,
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(organizationSchema),
    },
  ],
})
</script>

<template>
  <!-- Komponen ini hanya untuk menyuntikkan JSON-LD, tidak menampilkan apa pun -->
</template>
