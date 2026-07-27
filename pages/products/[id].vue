<template>
  <div>
    <!-- Hero Section - lebih minimalis -->
    <!-- <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-12 px-4 overflow-hidden">
      <br />
      <br />
      <div class="container mx-auto text-center relative z-10">
        <h1 class="text-3xl sm:text-4xl font-heading font-bold">
          Detail Produk
        </h1>
        <p class="text-sm opacity-90 mt-1">
          Informasi lengkap tentang produk unggulan kami
        </p>
      </div>
    </div> -->

    <div class="container mx-auto px-4 py-8 sm:py-12 mt-12">
      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <i class="fas fa-spinner fa-spin text-4xl text-primary"></i>
        <p class="text-gray-500 mt-4">Memuat produk...</p>
      </div>

      <!-- Not Found -->
      <div v-else-if="!product" class="text-center py-12">
        <i class="fas fa-box-open text-6xl text-gray-300 mb-4"></i>
        <h2 class="text-2xl font-heading font-bold text-gray-700">Produk tidak ditemukan</h2>
        <p class="text-gray-500 mt-2">
          Kembali ke <NuxtLink to="/products" class="text-primary hover:underline">halaman produk</NuxtLink>
        </p>
      </div>

      <!-- Detail Produk -->
      <div v-else class="max-w-7xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="text-sm text-gray-500 mb-6 flex flex-wrap items-center gap-1" aria-label="Breadcrumb">
          <NuxtLink to="/" class="hover:text-primary transition">Home</NuxtLink>
          <span class="mx-1 text-gray-300">/</span>
          <NuxtLink to="/products" class="hover:text-primary transition">Produk</NuxtLink>
          <span class="mx-1 text-gray-300">/</span>
          <span class="text-primary font-medium">{{ product.title }}</span>
        </nav>

        <!-- Product Detail Card -->
        <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-8 lg:p-10">
            <!-- Left Column: Image Gallery -->
            <div class="space-y-4">
              <div class="relative aspect-square bg-gray-100 rounded-xl overflow-hidden shadow-md group">
                <ClientOnly>
                  <img :src="product.image" :alt="product.title"
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <template #fallback>
                    <div class="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                      <i class="fas fa-image text-5xl"></i>
                    </div>
                  </template>
                </ClientOnly>
                <!-- Badge -->
                <span v-if="product.badge"
                  class="absolute top-4 left-4 bg-secondary text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-md z-10">
                  {{ product.badge }}
                </span>
                <span v-if="product.badge === 'Best Seller'"
                  class="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md z-10 flex items-center gap-1">
                  <i class="fas fa-fire"></i> Best
                </span>
              </div>

              <!-- Thumbnail Gallery (untuk pengembangan nanti) -->
              <div class="flex gap-3 overflow-x-auto pb-2">
                <div
                  class="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-gray-200 border-2 border-primary/30 flex-shrink-0 overflow-hidden">
                  <img :src="product.image" alt="thumbnail" class="w-full h-full object-cover" />
                </div>
                <div
                  class="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-gray-100 border border-gray-200 flex-shrink-0 flex items-center justify-center text-gray-400 text-xs">
                  +5
                </div>
              </div>
            </div>

            <!-- Right Column: Product Info -->
            <div class="flex flex-col space-y-5">
              <!-- Title & Icon -->
              <div>
                <div class="flex items-start justify-between">
                  <h1 class="text-2xl sm:text-3xl font-heading font-bold text-gray-800">
                    {{ product.title }}
                  </h1>
                  <i :class="[product.icon, 'text-secondary text-2xl sm:text-3xl']"></i>
                </div>
                <!-- Rating placeholder -->
                <div class="flex items-center gap-2 mt-2">
                  <div class="flex text-yellow-400 text-sm">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star-half-alt"></i>
                  </div>
                  <span class="text-xs text-gray-500">(4.5/5)</span>
                </div>
              </div>

              <!-- Deskripsi singkat (opsional) – kita buat dari item pertama -->
              <p class="text-gray-600 text-sm leading-relaxed border-l-4 border-primary/30 pl-3">
                {{ product.items.length > 0 ? product.items[0] : 'Produk berkualitas dari SJI' }}
              </p>

              <!-- Varian & Spesifikasi -->
              <div>
                <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                  <span>Varian & Spesifikasi</span>
                  <span class="h-px flex-1 bg-gray-200"></span>
                  <span class="text-xs font-normal text-gray-400">{{ product.items.length }} varian</span>
                </h3>
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <li v-for="item in product.items" :key="item"
                    class="flex items-start gap-2 text-gray-700 text-sm p-2 rounded-lg hover:bg-gray-50 transition">
                    <i class="fas fa-check-circle text-primary text-xs mt-0.5"></i>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- Tombol Aksi -->
              <div class="flex flex-col sm:flex-row gap-3 pt-5 border-t border-gray-200">
                <NuxtLink to="/contact"
                  class="flex-1 inline-flex items-center justify-center bg-primary text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-primary-dark transition-all hover:scale-[1.02] shadow-md text-center">
                  <i class="fas fa-paper-plane mr-2"></i>
                  Konsultasi Produk
                </NuxtLink>
                <NuxtLink to="/services"
                  class="flex-1 inline-flex items-center justify-center border-2 border-primary text-primary px-6 py-3.5 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all text-center">
                  <i class="fas fa-cogs mr-2"></i>
                  Layanan OEM
                </NuxtLink>
              </div>
              <!-- WhatsApp -->
              <a :href="`https://wa.me/6281234567890?text=Saya%20tertarik%20dengan%20produk%20${encodeURIComponent(product.title)}`"
                target="_blank" rel="noopener"
                class="inline-flex items-center justify-center gap-2 text-sm text-green-600 hover:text-green-700 transition">
                <i class="fab fa-whatsapp text-lg"></i>
                Tanyakan via WhatsApp
              </a>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        <div v-if="relatedProducts.length" class="mt-16">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl sm:text-2xl font-heading font-bold text-gray-800">
              Produk <span class="text-primary">Lainnya</span>
            </h2>
            <NuxtLink to="/products" class="text-sm text-primary hover:underline flex items-center gap-1">
              Lihat Semua <i class="fas fa-arrow-right text-xs"></i>
            </NuxtLink>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <NuxtLink v-for="related in relatedProducts" :key="related.id" :to="`/products/${related.id}`"
              class="group bg-white rounded-lg border border-gray-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden">
              <div class="aspect-square bg-gray-100 overflow-hidden">
                <ClientOnly>
                  <img :src="related.image" :alt="related.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <template #fallback>
                    <div class="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                      <i class="fas fa-image text-2xl"></i>
                    </div>
                  </template>
                </ClientOnly>
              </div>
              <div class="p-3">
                <p class="text-xs sm:text-sm font-medium text-gray-700 text-center line-clamp-1">
                  {{ related.title }}
                </p>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCustomSeoMeta } from '@/composables/useCustomSeoMeta'
import { products } from '@/data/products'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// ===== ROUTE VALIDATION =====
definePageMeta({
  validate: async (route) => {
    const product = products.find(p => p.id === route.params.id)
    return !!product // 404 jika tidak ditemukan
  }
})

const route = useRoute()
const productId = route.params.id
const loading = ref(true)

const product = computed(() => {
  return products.find(p => p.id === productId) || null
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products
    .filter(p => p.id !== product.value.id)
    .slice(0, 4)
})

// ===== SEO =====
useCustomSeoMeta({
  title: computed(() => product.value ? `${product.value.title} - SJI Food Manufacture` : 'Detail Produk - SJI'),
  description: computed(() => product.value ? `Produk ${product.value.title} dari SJI: ${product.value.items.slice(0, 3).join(', ')}` : ''),
  keywords: computed(() => product.value ? `${product.value.title}, SJI, OEM, private label, food manufacture` : ''),
  ogTitle: computed(() => product.value ? `${product.value.title} - SJI` : 'Detail Produk SJI'),
  ogDescription: computed(() => product.value ? `Produk ${product.value.title} dari SJI, solusi manufaktur pangan berkualitas.` : ''),
  canonical: computed(() => `https://www.sjayatama.com/products/${productId}`),
})

// ===== MOUNTED =====
onMounted(() => {
  loading.value = false
  // Debugging (optional)
  console.log('Product ID:', productId)
  console.log('Product found:', !!product.value)
})
</script>

<style scoped>
/* Menjaga line clamp */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Transisi halus */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* Tambahan untuk tampilan yang lebih rapi */
.rounded-xl {
  border-radius: 0.75rem;
}
</style>
