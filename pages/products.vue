<template>
  <div>
    <!-- Hero Section - Konsisten -->
    <div
      class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden"
    >
      <br />
      <div class="container mx-auto text-center relative z-10">
        <!-- Badge - Konsisten -->
        <div
          class="inline-block px-3 sm:px-4 py-1 bg-white/10 border border-white/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up"
        >
          <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
          <span class="text-white">Our Products</span>
        </div>
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Keahlian & <span class="text-secondary">Produk Kami</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.2s"
        >
          Berbagai solusi produk untuk kebutuhan manufaktur pangan Anda
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
      <!-- Products Grid with Images -->
      <div class="max-w-6xl mx-auto mb-16">
        <div class="text-center mb-10">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kategori Produk</span
          >
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Apa yang <span class="text-primary">Bisa Kami Produksi</span>?
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="productsTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>

        <!-- Grid produk: 2 kolom di mobile, 3 di md, 4 di lg -->
        <div
          class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6"
        >
          <div
            v-for="(product, idx) in products"
            :key="product.title"
            :ref="(el) => (productRefs[idx] = el)"
            class="group bg-white rounded-lg border border-gray-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden flex flex-col"
            :class="productVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: idx * 0.05 + 's' }"
            @click="goToContact"
          >
            <!-- Product Image -->
            <div class="relative aspect-square bg-gray-100 overflow-hidden">
              <img
                :src="product.image"
                :alt="product.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <!-- Badge (jika ada) -->
              <span
                v-if="product.badge"
                class="absolute top-2 left-2 bg-secondary text-gray-900 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md"
              >
                {{ product.badge }}
              </span>
            </div>

            <!-- Product Content -->
            <div class="p-3 sm:p-4 flex flex-col flex-1">
              <div class="flex items-start gap-2 mb-1">
                <i :class="[product.icon, 'text-secondary text-base sm:text-lg mt-0.5']"></i>
                <h3
                  class="text-sm sm:text-base font-heading font-bold text-gray-800 leading-tight line-clamp-2"
                >
                  {{ product.title }}
                </h3>
              </div>
              <!-- Deskripsi singkat (ambil item pertama atau buat deskripsi) -->
              <p class="text-xs text-gray-500 line-clamp-2 mt-1 flex-1">
                {{ product.items.slice(0, 2).join(', ') }}
              </p>
              <!-- CTA -->
              <div class="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
                <span
                  class="text-primary text-xs font-semibold group-hover:gap-2 transition-all flex items-center gap-1"
                >
                  <span>Detail</span>
                  <i
                    class="fas fa-arrow-right text-xs transition-transform group-hover:translate-x-1"
                  ></i>
                </span>
                <span class="text-[10px] text-gray-400">Klik untuk info</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Capabilities -->
      <div class="max-w-6xl mx-auto mb-16">
        <div class="text-center mb-10">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kapabilitas</span
          >
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Kapabilitas <span class="text-primary">Produksi</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="capabilitiesTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div
          ref="capabilitiesRef"
          class="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-6 sm:p-8 text-white transition-all duration-700 shadow-md"
          :class="capabilitiesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div
              v-for="(cap, idx) in productionCapabilities"
              :key="cap"
              class="bg-white/10 backdrop-blur-sm p-3 rounded-lg text-center text-sm hover:bg-white/20 transition-all"
              :style="{ transitionDelay: idx * 0.05 + 's' }"
            >
              <i class="fas fa-cogs mr-2 text-secondary"></i> {{ cap }}
            </div>
          </div>
        </div>
      </div>

      <!-- Industries -->
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-10">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Sektor</span>
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Industri Yang <span class="text-primary">Kami Layani</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="industriesTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div
          ref="industriesRef"
          class="flex flex-wrap gap-2 sm:gap-3 justify-center transition-all duration-700"
          :class="industriesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span
            v-for="(industry, idx) in industries"
            :key="industry"
            class="bg-gray-100 text-gray-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm hover:bg-secondary hover:text-white transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
            :style="{ transitionDelay: idx * 0.03 + 's' }"
          >
            {{ industry }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

import { useCustomSeoMeta } from '@/composables/useCustomSeoMeta'
import { industries } from '@/data/industries'
import { productionCapabilities } from '@/data/productionCapabilities'
import { products } from '@/data/products'

// ===== SEO META TAGS =====
useCustomSeoMeta({
  title: 'Produk SJI - Gula Aren, Frozen Fruit, Abon & Natural Sweetener',
  description:
    'Lihat berbagai produk unggulan SJI: abon protein, frozen fruit, gula aren, gula kelapa, savory filling, dan natural sweetener untuk kebutuhan OEM/Private Label.',
  keywords:
    'produk SJI, abon protein, frozen fruit, gula aren, gula kelapa, OEM, private label, natural sweetener',
  ogTitle: 'Produk SJI - OEM/Private Label Food Manufacture',
  ogDescription:
    'Lihat berbagai produk unggulan SJI untuk kebutuhan OEM/Private Label: abon, frozen fruit, gula aren, gula kelapa, savory filling.',
  ogImage: 'https://www.sjayatama.com/og-products.jpg',
  canonical: 'https://www.sjayatama.com/products',
})

// ===== REFS =====
const productRefs = ref([])
const capabilitiesRef = ref(null)
const industriesRef = ref(null)

// ===== STATES =====
const productVisible = ref([])
const capabilitiesVisible = ref(false)
const industriesVisible = ref(false)
const productsTitleVisible = ref(false)
const capabilitiesTitleVisible = ref(false)
const industriesTitleVisible = ref(false)

// ===== METHODS =====
const goToContact = () => navigateTo('/contact')

// ===== INTERSECTION OBSERVERS =====
onMounted(() => {
  productVisible.value = new Array(products.length).fill(false)

  const titleObserver = (selector, stateRef) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) stateRef.value = true
        })
      },
      { threshold: 0.5 },
    )
    const el = document.querySelector(selector)
    if (el) observer.observe(el)
  }

  titleObserver('.products-title', productsTitleVisible)
  titleObserver('.capabilities-title', capabilitiesTitleVisible)
  titleObserver('.industries-title', industriesTitleVisible)

  const productObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = productRefs.value.findIndex((ref) => ref === entry.target)
        if (index !== -1 && entry.isIntersecting) {
          productVisible.value[index] = true
        }
      })
    },
    { threshold: 0.3 },
  )
  productRefs.value.forEach((ref) => ref && productObserver.observe(ref))

  const capabilitiesObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) capabilitiesVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (capabilitiesRef.value) capabilitiesObserver.observe(capabilitiesRef.value)

  const industriesObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) industriesVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (industriesRef.value) industriesObserver.observe(industriesRef.value)
})
</script>

<style scoped>
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 700ms;
}
.opacity-0 {
  opacity: 0;
}
.opacity-100 {
  opacity: 1;
}
.translate-y-0 {
  transform: translateY(0);
}
.translate-y-10 {
  transform: translateY(2.5rem);
}
.w-0 {
  width: 0;
}
.w-20 {
  width: 5rem;
}

/* Tambahan untuk line clamp */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
