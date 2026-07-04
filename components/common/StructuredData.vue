<script setup>
import { useHead } from '#app'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'PT Suryamas Jaya Internasional',
  description: 'Solusi Manufaktur Pangan untuk Brand Anda. OEM, Private Label, Food Manufacturing.',
  url: 'https://www.sjayatama.com',
  logo: 'https://www.sjayatama.com/logo.svg',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+6281310000442',
    contactType: 'Sales',
    availableLanguage: ['Indonesian', 'English'],
  },
  sameAs: [
    'https://www.instagram.com/sjifood',
    'https://www.linkedin.com/company/sjifood',
    'https://www.facebook.com/sjifood',
  ],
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
  <!-- Kosongkan template -->
</template>
