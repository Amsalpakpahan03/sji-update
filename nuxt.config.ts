export default defineNuxtConfig({
  compatibilityDate: '2026-07-05',

  // ============================================================
  // SSR: Aktif untuk SEO yang lebih baik
  // ============================================================
  ssr: true,

  // ============================================================
  // CSS Global
  // ============================================================
  css: ['~/assets/styles/main.css', '~/assets/styles/leaflet-custom.css'],

  // ============================================================
  // PostCSS & Tailwind
  // ============================================================
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  // ============================================================
  // Modules
  // ============================================================
  modules: [
    '@nuxtjs/tailwindcss',
    // '@nuxtjs/google-fonts', // Opsional: jika ingin manage font lewat module
  ],

  // ============================================================
  // App Head (Meta Tags Global)
  // ============================================================
  app: {
    head: {
      htmlAttrs: {
        lang: 'id',
      },
      title: 'PT. Suryamas Jaya Internasional - OEM/Private Label Food Manufacture',
      meta: [
        // Charset & Viewport
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },

        // SEO Dasar
        {
          name: 'description',
          content:
            'PT Suryamas Jaya Internasional (SJI) merupakan perusahaan pengolahan pangan Indonesia yang berkembang dari pengalaman panjang keluarga di industri makanan sejak tahun 1980. Partner OEM/Private Label terpercaya.',
        },
        { name: 'robots', content: 'index, follow' },

        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'PT. Suryamas Jaya Internasional' },
        { property: 'og:url', content: 'https://suryamasjayainternasional.com' },
        {
          property: 'og:image',
          content: 'https://suryamasjayainternasional.com/og-default.jpg',
        },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@SJIFood' },
        {
          name: 'twitter:title',
          content: 'PT. Suryamas Jaya Internasional - OEM/Private Label Food Manufacture',
        },
        {
          name: 'twitter:description',
          content:
            'PT Suryamas Jaya Internasional (SJI) - Perusahaan pengolahan pangan sejak 1980. Partner OEM/Private Label terpercaya untuk brand makanan Indonesia.',
        },
        {
          name: 'twitter:image',
          content: 'https://suryamasjayainternasional.com/og-default.jpg',
        },

        // Google Search Console (verifikasi)
        {
          name: 'google-site-verification',
          content: 'fFpZ4Wtn5cuvdHJ2nnHSaidq3J1OyTLaG0PMiFnN1J8',
        },
      ],
      link: [
        // Favicon
        // 1. PRIORITAS UTAMA: Pakai PNG ukuran 32px (jauh lebih tajam dari .ico)
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon-32x32.png',
          sizes: '32x32',
        },
        // 2. FALLBACK: Untuk browser yang sangat kuno
        {
          rel: 'alternate icon',
          href: '/favicon.ico',
          sizes: '16x16',
        },
        // 3. Apple Touch Icon (HP iPhone)
        {
          rel: 'apple-touch-icon',
          href: '/apple-touch-icon.png',
          sizes: '180x180',
        },

        // Canonical
        { rel: 'canonical', href: 'https://suryamasjayainternasional.com' },

        // Font Awesome CDN
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        },

        // Google Fonts
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap',
        },
      ],
    },
  },

  // ============================================================
  // Nitro (Static Generation)
  // ============================================================
  nitro: {
    preset: 'static',
    prerender: {
      routes: [
        '/',
        '/about',
        '/services',
        '/products',
        '/products/Production',
        '/contact',
        '/products/abon-protein',
        '/products/gula-aren-semut',
        '/products/gula-aren-cair',
        '/products/gula-aren-cetak',
        '/products/gula-kelapa-cetak',
        '/products/gula-kelapa-powder',
      ],
      failOnError: false, // Ubah ke false agar tidak error jika ada route yang bermasalah
    },
  },

  // ============================================================
  // Opsional: Generate Sitemap Dinamis (jika menggunakan module)
  // ============================================================
  // sitemap: {
  //   hostname: 'https://suryamasjayainternasional.com',
  //   gzip: true,
  //   routes: async () => {
  //     const { products } = await import('./data/products.js')
  //     return [
  //       '/',
  //       '/about',
  //       '/services',
  //       '/products',
  //       '/contact',
  //       ...products.map(p => `/products/${p.id}`),
  //     ]
  //   },
  // },
})
