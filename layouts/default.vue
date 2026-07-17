<template>
  <div>
    <StructuredData />
    <ClientOnly>
      <Breadcrumbs :items="breadcrumbItems" />
    </ClientOnly>

    <MainLayout>
      <slot />
    </MainLayout>
  </div>
</template>

<script setup>
import { useRoute } from '#app'
import Breadcrumbs from '@/components/common/Breadcrumbs.vue'
import StructuredData from '@/components/common/StructuredData.vue'
import MainLayout from '@/layouts/MainLayout.vue'

const route = useRoute()
const breadcrumbItems = computed(() => {
  const path = route.path
  const paths = path.split('/').filter(Boolean)
  const items = [{ name: 'Beranda', item: '/' }]
  let currentPath = ''
  paths.forEach((segment) => {
    currentPath += '/' + segment
    const name = segment.charAt(0).toUpperCase() + segment.slice(1)
    items.push({ name, item: currentPath })
  })
  return items
})
</script>
