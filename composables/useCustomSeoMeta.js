// /composables/useCustomSeoMeta.js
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
    siteName = 'Suryamas Jaya Internasional',
    siteUrl = 'https://www.suryamasjayainternasional.com',
    logo = 'https://www.suryamasjayainternasional.com/logo.svg',
    alternateNames = ['SJI Food Manufacture', 'Suryamas Jaya', 'SJI'],
  } = options

  // ============================================================
  //  DEFAULT DESCRIPTION & KEYWORDS (UNTUK UMKM & BRAND OWNER)
  //  - Menggunakan bahasa masalah & solusi dari master keyword
  //  - Menyentuh 4 pilar: Maklon, Abon, Gula Aren, Legalitas
  // ============================================================
  const defaultDescription =
    'Pusing mikirin produksi makanan skala besar? Takut modal habis untuk beli mesin? Ingin bikin brand makanan sendiri tapi gak punya pabrik? PT Suryamas Jaya Internasional (SJI) adalah solusi jasa maklon makanan terpercaya di Jawa Barat (Bandung, Banjar). Kami bantu produksi abon sapi/ayam tahan lama (tidak cepat tengik), gula aren cair premium yang tidak basi, dan gula kelapa bubuk berkualitas. Mulai dari MOQ rendah, bantu urus BPOM MD, sertifikat Halal, NKV, dan HACCP. Anda fokus jualan, kami urusi produksi & legalitas. Sudah dipercaya 50+ brand makanan Indonesia sejak 1980.'

  const defaultKeywords =
    'jasa maklon makanan, pabrik maklon makanan, maklon makanan start up, jasa co-packing, private label makanan, OEM makanan, pabrik abon sapi, abon ayam kiloan, abon tahan lama, supplier abon untuk roti, gula aren cair, gula aren untuk kopi, gula kelapa bubuk, supplier gula aren Jakarta, produsen gula aren Banjar, bantuan BPOM MD, bantuan sertifikat halal, pendampingan izin PIRT, maklon abon BPOM, maklon gula aren, usaha makanan rumahan naik kelas, cara membuat brand makanan sendiri, tempat bikin produk makanan pakai merk sendiri, cara memproduksi makanan kemasan modal kecil, pabrik maklon pangan bersertifikat, food manufacture Indonesia, SJI Food Manufacture'

  const defaultOgImage = 'https://www.suryamasjayainternasional.com/og-default.webp'
  const defaultOgTitle = 'Jasa Maklon & Produsen Abon/Gula Aren untuk UMKM - SJI'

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

      // 2. Organization Schema (diperkaya dengan data lengkap & keyword)
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': ['Organization', 'FoodManufacturer'],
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
          sameAs: [
            // Tambahkan link media sosial resmi di sini
            // 'https://www.linkedin.com/company/sji-food',
            // 'https://www.instagram.com/sjifood',
            // 'https://www.youtube.com/c/SJIFood'
          ],
          award: companyData.certifications.map((cert) => `Sertifikasi ${cert}`),
          hasCertification: companyData.certifications.map((cert) => ({
            '@type': 'Certification',
            name: cert,
          })),
          vision: companyData.vision,
          mission: companyData.mission,
          // KNOWS ABOUT – DAFTAR LAYANAN UTAMA (KEYWORD)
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
