export default defineNuxtConfig({
  compatibilityDate: '2026-07-05',
  ssr: true,
  css: ['~/assets/styles/main.css', '~/assets/styles/leaflet-custom.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  modules: ['@nuxtjs/tailwindcss'],
  // @ts-ignore
  app: {
    head: {
      title: 'SJI Food Manufacture',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'PT Suryamas Jaya Internasional - Solusi Manufaktur Pangan untuk Brand Anda.',
        },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'SJI Food Manufacture' },
        { property: 'og:url', content: 'https://www.sjayatama.com' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@SJIFood' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://www.sjayatama.com' },
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap',
        },
      ],
    },
  },
  // @ts-ignore
  nitro: {
    preset: 'static',
    prerender: {
      routes: ['/'],
      failOnError: true,
    },
  },
})
