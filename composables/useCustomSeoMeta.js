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
  } = options

  const siteName = 'SJI Food Manufacture'
  const defaultOgImage = 'https://www.sjayatama.com/og-default.jpg'
  const siteUrl = 'https://www.sjayatama.com'

  useHead({
    title: title || siteName,
    meta: [
      { name: 'description', content: description || '' },
      { name: 'keywords', content: keywords || '' },
      { property: 'og:title', content: ogTitle || title || siteName },
      { property: 'og:description', content: ogDescription || description || '' },
      { property: 'og:image', content: ogImage || defaultOgImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:url', content: ogUrl || canonical || siteUrl },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteName },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: twitterTitle || ogTitle || title || siteName },
      { name: 'twitter:description', content: twitterDescription || ogDescription || description || '' },
      { name: 'twitter:image', content: twitterImage || ogImage || defaultOgImage },
      { name: 'twitter:site', content: '@SJIFood' },
      { name: 'robots', content: noIndex ? 'noindex, nofollow' : 'index, follow' },
    ],
    link: [
      { rel: 'canonical', href: canonical || ogUrl || siteUrl },
    ],
  })
}
