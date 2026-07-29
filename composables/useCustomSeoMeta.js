export const useCustomSeoMeta = (options) => {
  const {
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    twitterTitle,
    twitterDescription,
    twitterImage,
    canonical,
    noIndex = false,
    // Parameter tambahan dengan nilai default
    siteName = 'PT. Suryamas Jaya Internasional',
    siteUrl = 'https://www.suryamasjayainternasional.com',
    logo = 'https://www.suryamasjayainternasional.com/logo.png',
    alternateNames = ['SJI Food Manufacture', 'Suryamas Jaya', 'SJI'],
  } = options

  // ===== DEFAULT VALUES YANG KUAT UNTUK SEO =====
  const defaultDescription =
    'PT Suryamas Jaya Internasional (SJI) merupakan perusahaan pengolahan pangan Indonesia yang berkembang dari pengalaman panjang keluarga di industri makanan sejak tahun 1980. Perjalanan tersebut dimulai dari industri pengolahan abon di Boyolali, Jawa Tengah. Hari ini, SJI hadir sebagai mitra manufaktur pangan yang fleksibel, adaptif, dan berorientasi pada pertumbuhan jangka panjang bersama para mitra bisnis.'

  const defaultKeywords =
    'PT Suryamas Jaya Internasional, SJI Food Manufacture, OEM makanan, private label, manufaktur pangan, gula aren, frozen fruit, abon, natural sweetener, food manufacture Indonesia, Boyolali, Banjar'

  const defaultOgImage = 'https://www.suryamasjayainternasional.com/og-default.jpg'
  const defaultOgTitle = 'PT. Suryamas Jaya Internasional - OEM/Private Label Food Manufacture'

  // Data perusahaan (berdasarkan informasi yang diberikan)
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
    email: 'info@suryamasinternasional.com',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+62813-1000-0442',
      email: 'info@suryamasinternasional.com',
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
  }

  const finalTitle = title || defaultOgTitle
  const finalDescription = description || defaultDescription
  const finalKeywords = keywords || defaultKeywords
  const finalOgTitle = ogTitle || finalTitle

  useHead({
    title: finalTitle,
    meta: [
      // SEO Dasar
      { name: 'description', content: finalDescription },
      { name: 'keywords', content: finalKeywords },

      // Open Graph
      { property: 'og:title', content: finalOgTitle },
      { property: 'og:description', content: ogDescription || finalDescription },
      { property: 'og:image', content: ogImage || defaultOgImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:url', content: ogUrl || canonical || siteUrl },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteName },

      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: twitterTitle || finalOgTitle },
      { name: 'twitter:description', content: twitterDescription || ogDescription || finalDescription },
      { name: 'twitter:image', content: twitterImage || ogImage || defaultOgImage },
      { name: 'twitter:site', content: '@SJIFood' },

      // Robots
      { name: 'robots', content: noIndex ? 'noindex, nofollow' : 'index, follow' },
    ],

    link: [
      { rel: 'canonical', href: canonical || ogUrl || siteUrl },
    ],

    // ===== DATA TERSTRUKTUR JSON‑LD =====
    script: [
      // 1. WebSite Schema
      {
        type: 'application/ld+json',
        children: JSON.stringify({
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

      // 2. Organization Schema (diperkaya dengan data lengkap)
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': ['Organization', 'FoodManufacturer'],
          name: siteName,
          alternateName: companyData.alternateName,
          slogan: companyData.slogan,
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
          sameAs: [
            // Tambahkan link media sosial resmi di sini
            // 'https://www.linkedin.com/company/sji-food',
            // 'https://www.instagram.com/sjifood',
            // 'https://www.youtube.com/c/SJIFood'
          ],
          // Sertifikasi (gunakan Award dan HasCertification)
          award: companyData.certifications.map((cert) => `Sertifikasi ${cert}`),
          hasCertification: companyData.certifications.map((cert) => ({
            '@type': 'Certification',
            name: cert,
          })),
          // Visi & Misi
          vision: companyData.vision,
          mission: companyData.mission,
          // Kapabilitas
          knowsAbout: companyData.capabilities,
          // Hubungan dengan produk (akan diisi di halaman produk)
          // manufacturerOf: [ ... ],
        }),
      },

      // 3. BreadcrumbList (dinamis berdasarkan halaman)
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
          ],
        }),
      },
    ],
  })
}
