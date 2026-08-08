// composables/useCustomSeoMeta.js
import { unref } from 'vue'

export const useCustomSeoMeta = (options) => {
  // Ambil semua properti, lalu unref setiap nilainya agar bisa menerima Ref/ComputedRef
  const {
    title: titleRaw,
    description: descriptionRaw,
    keywords: keywordsRaw,
    ogTitle: ogTitleRaw,
    ogDescription: ogDescriptionRaw,
    ogImage: ogImageRaw,
    ogUrl: ogUrlRaw,
    twitterTitle: twitterTitleRaw,
    twitterDescription: twitterDescriptionRaw,
    twitterImage: twitterImageRaw,
    canonical: canonicalRaw,
    noIndex = false,
    siteName = 'PT. Suryamas Jaya Internasional',
    siteUrl = 'https://suryamasjayainternasional.com',
    logo = 'https://suryamasjayainternasional.com/logo.png',
    alternateNames = ['SJI Food Manufacture', 'Suryamas Jaya', 'SJI'],
  } = options

  // Unwrap semua nilai reaktif menjadi string/primitif biasa
  const title = unref(titleRaw) || ''
  const description = unref(descriptionRaw) || ''
  const keywords = unref(keywordsRaw) || ''
  const ogTitle = unref(ogTitleRaw) || ''
  const ogDescription = unref(ogDescriptionRaw) || ''
  const ogImage = unref(ogImageRaw) || ''
  const ogUrl = unref(ogUrlRaw) || ''
  const twitterTitle = unref(twitterTitleRaw) || ''
  const twitterDescription = unref(twitterDescriptionRaw) || ''
  const twitterImage = unref(twitterImageRaw) || ''
  const canonical = unref(canonicalRaw) || ''

  // ---------------------- DEFAULT TEXT ----------------------
  const defaultDescription =
    'Pusing mikirin produksi makanan skala besar? Takut modal habis untuk beli mesin? Ingin bikin brand makanan sendiri tapi gak punya pabrik? PT Suryamas Jaya Internasional (SJI) adalah solusi jasa maklon makanan terpercaya di Jawa Barat (Bandung, Banjar). Kami bantu produksi abon sapi/ayam tahan lama (tidak cepat tengik), gula aren cair premium yang tidak basi, dan gula kelapa bubuk berkualitas. Mulai dari MOQ rendah, bantu urus BPOM MD, sertifikat Halal, NKV, dan HACCP. Anda fokus jualan, kami urusi produksi & legalitas. Sudah dipercaya 50+ brand makanan Indonesia sejak 1980.'

  const defaultKeywords =
    'pabrik abon, pabrik gula aren, pabrik gula kelapa, pabrik frozen fruit, ' +
    'OEM abon, OEM gula aren, food processing company indonesia, ' +
    'OEM food manufacturer, private label food manufacturer, frozen fruit supplier, ' +
    'bakery ingredients indonesia, ' +
    'jasa maklon makanan, pabrik maklon makanan, maklon makanan start up, ' +
    'jasa co-packing, private label makanan, OEM makanan, pabrik abon sapi, ' +
    'abon ayam kiloan, abon tahan lama, supplier abon untuk roti, ' +
    'gula aren cair, gula aren untuk kopi, gula kelapa bubuk, ' +
    'supplier gula aren Indonesia, produsen gula aren Banjar, ' +
    'bantuan BPOM MD, bantuan sertifikat halal, pendampingan izin PIRT, ' +
    'maklon abon BPOM, maklon gula aren, ' +
    'usaha makanan rumahan naik kelas, cara membuat brand makanan sendiri, ' +
    'tempat bikin produk makanan pakai merk sendiri, ' +
    'cara memproduksi makanan kemasan modal kecil, ' +
    'pabrik maklon pangan bersertifikat, food manufacture Indonesia, SJI Food Manufacture, ' +
    'PT. Suryamas Jaya Internasional, SJI, Suryamas Jaya'

  const defaultOgImage = 'https://suryamasjayainternasional.com/og-default.webp'

  // ---------------------- OTOMATIS TAMBAHKAN NAMA PERUSAHAAN ----------------------
  let finalTitle = title || 'PT. Suryamas Jaya Internasional'

  const companyName = siteName // "PT. Suryamas Jaya Internasional"
  // Hanya tambahkan jika belum mengandung nama perusahaan atau "SJI"
  if (!finalTitle.includes(companyName) && !finalTitle.includes('SJI')) {
    const maxLength = 60
    const suffix = ` - ${companyName}`
    const availableLength = maxLength - suffix.length

    if (finalTitle.length > availableLength) {
      finalTitle = finalTitle.substring(0, availableLength - 1) + '…'
    }
    finalTitle = `${finalTitle}${suffix}`
  }

  const finalDescription = description || defaultDescription
  const finalKeywords = keywords || defaultKeywords
  const finalOgTitle = ogTitle || finalTitle

  // ---------------------- DATA PERUSAHAAN UNTUK STRUKTURED DATA ----------------------
  const companyData = {
    name: siteName,
    alternateName: 'SJI',
    slogan: 'Food Manufacture',
    foundingDate: '1980',
    foundingLocation: 'Boyolali, Jawa Tengah',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Raya Ir. Purnomo Sidi, RT/RW 005/004, Lingkar Bojongsari Bojong Kantong',
      addressLocality: 'Kota Banjar',
      addressRegion: 'Jawa Barat',
      postalCode: '',
      addressCountry: 'Indonesia',
    },
    telephone: '(0265) 560 3532',
    email: 'suryamasjayainternasional@gmail.com',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+62813-1000-0442',
      email: 'suryamasjayainternasional@gmail.com',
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
  }

  // ---------------------- USEHEAD ----------------------
  useHead({
    title: finalTitle,
    meta: [
      { name: 'description', content: finalDescription },
      { name: 'keywords', content: finalKeywords },
      { property: 'og:title', content: finalOgTitle },
      { property: 'og:description', content: ogDescription || finalDescription },
      { property: 'og:image', content: ogImage || defaultOgImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:url', content: ogUrl || canonical || siteUrl },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteName },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: twitterTitle || finalOgTitle },
      { name: 'twitter:description', content: twitterDescription || ogDescription || finalDescription },
      { name: 'twitter:image', content: twitterImage || ogImage || defaultOgImage },
      { name: 'twitter:site', content: '' },
      { name: 'robots', content: noIndex ? 'noindex, nofollow' : 'index, follow' },
      { name: 'theme-color', content: '#ffffff' },
    ],
    link: [
      { rel: 'canonical', href: canonical || ogUrl || siteUrl },
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'shortcut icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteName,
          alternateName: alternateNames,
          url: siteUrl,
          description: defaultDescription,
          potentialAction: {
            '@type': 'SearchAction',
            target: `${siteUrl}/search?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        }),
      },
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': ['Organization', 'LocalBusiness'],
          name: siteName,
          alternateName: companyData.alternateName,
          slogan: 'Solusi Maklon, Abon, Gula Aren & Legalitas untuk UMKM',
          url: siteUrl,
          logo: logo,
          description: defaultDescription,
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
          award: companyData.certifications.map((cert) => `Sertifikasi ${cert}`),
          hasCertification: companyData.certifications.map((cert) => ({
            '@type': 'Certification',
            name: cert,
          })),
          knowsAbout: [
            'Jasa maklon makanan',
            'Pabrik abon sapi dan ayam',
            'Supplier gula aren cair dan gula kelapa bubuk',
            'Private label makanan',
            'Bantuan pengurusan BPOM MD, Halal, NKV',
            'MOQ rendah',
            'Abon tahan lama',
            'Gula aren untuk kopi dan kue',
            'OEM makanan Indonesia',
            'Pendampingan izin PIRT',
          ],
        }),
      },
    ],
  })
}
