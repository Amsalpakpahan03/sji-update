<script setup>
import { useHead } from '#app'

const props = defineProps({
  items: {
    type: Array,
    required: true,
    validator: (items) => {
      return items.every(item => {
        // Harus ada name, dan salah satu dari path atau item
        return item.name && (item.path || item.item)
      })
    }
  },
})

// Gunakan siteUrl yang konsisten
const siteUrl = 'https://www.suryamasjayainternasional.com'

// Fungsi untuk mendapatkan URL yang valid
const getItemUrl = (item) => {
  const url = item.path || item.item // ambil path atau item
  if (!url) return siteUrl
  if (url.startsWith('http')) return url
  return `${siteUrl}${url}`
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: props.items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: getItemUrl(item),
  })),
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(breadcrumbSchema),
    },
  ],
})
</script>

<!-- Template visual untuk breadcrumb (opsional) -->
<template>
  <nav aria-label="Breadcrumb" class="container mx-auto px-4 py-3 text-sm">
    <ol class="flex flex-wrap items-center gap-1 text-gray-600">
      <li v-for="(item, index) in items" :key="index" class="flex items-center">
        <NuxtLink v-if="index < items.length - 1" :to="getItemUrl(item)" class="hover:text-primary transition-colors">
          {{ item.name }}
        </NuxtLink>
        <span v-else class="text-gray-900 font-medium">{{ item.name }}</span>
        <span v-if="index < items.length - 1" class="mx-1 text-gray-400">/</span>
      </li>
    </ol>
  </nav>
</template>
