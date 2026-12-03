<template>
  <div>
    <!-- Hero Section -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden">
      <br />
      <div class="container mx-auto text-center relative z-10">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s">
          Hasil <span class="text-secondary">Produk Kami</span>
        </h1>
        <p class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up" style="animation-delay: 0.2s">
          Brand sendiri dan contoh private label hasil produksi SJI
        </p>
      </div>
    </div>

    <!-- Trust Badges -->
    <section class="py-8 bg-gradient-to-br from-primary/5 to-gray-50 border-b border-gray-200">
      <div class="container mx-auto px-4">
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          <div v-for="badge in trustBadges" :key="badge.id" class="flex flex-col items-center gap-1">
            <img :src="badge.image" :alt="badge.name" class="h-12 md:h-14 w-auto object-contain" />
            <span class="text-xs font-medium text-gray-600">{{ badge.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
      <div class="max-w-6xl mx-auto mb-16">
        <!-- Judul bagian -->
        <div class="text-center mb-8">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Hasil Produksi</span>
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Produk yang <span class="text-primary">Sudah Kami Buat</span>
          </h2>
          <div ref="titleRef" class="h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="titleVisible ? 'w-20' : 'w-0'"></div>
        </div>

        <!-- Filter kategori -->
        <div class="flex flex-wrap justify-center gap-2 mb-8" role="tablist" aria-label="Kategori produk">
          <button v-for="cat in portfolioCategories" :key="cat.key" type="button" role="tab"
            :aria-selected="activeCategory === cat.key"
            class="px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300" :class="activeCategory === cat.key
              ? 'bg-primary text-white border-primary shadow-md'
              : 'bg-white text-gray-700 border-gray-200 hover:border-primary/40 hover:text-primary'"
            @click="activeCategory = cat.key">
            {{ cat.label }}
          </button>
        </div>

        <!-- Grid produk -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          <button
            v-for="(product, idx) in filteredProducts"
            :key="product.id"
            type="button"
            class="group text-left bg-white rounded-lg border border-gray-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 overflow-hidden flex flex-col cursor-pointer"
            :class="[
              isFlatImage(product)
                ? 'sm:col-span-2 lg:col-span-3 col-start-1'
                : 'col-span-1'
            ]"
            @click="openModal(product)"
          >
            <!-- Gambar -->
            <div
              class="relative bg-gray-100 overflow-hidden transition-all duration-500"
              :class="isFlatImage(product) ? 'aspect-[16/5] sm:aspect-[21/6]' : 'aspect-[4/3]'"
            >
              <img
                :src="product?.image"
                :alt="`Kemasan ${product?.title ?? 'produk'}`"
                class="w-full h-full transition-transform duration-500"
                :class="isFlatImage(product) || isContainImage(product)
                  ? 'object-contain p-0 bg-white'
                  : 'object-cover scale-110 group-hover:scale-[1.15]'"
                loading="lazy"
              />

              <div
                class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>

              <span
                class="absolute top-2 left-2 bg-secondary text-gray-900 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md z-10"
              >
                {{ product.badge }}
              </span>
            </div>

            <!-- Konten -->
            <div class="p-3 sm:p-4 flex flex-col flex-1">
              <div class="flex items-start gap-2 mb-1">
                <i :class="[product.icon, 'text-primary text-base sm:text-lg mt-0.5']"></i>

                <div>
                  <h3 class="text-sm sm:text-base font-heading font-bold text-gray-800 leading-tight">
                    {{ product.title }}
                  </h3>
                  <p class="text-[11px] text-gray-400 mt-0.5">
                    Brand: {{ product.brand }}
                  </p>
                </div>
              </div>

              <p class="text-xs text-gray-500 line-clamp-2 mt-1 flex-1">
                {{ product.description }}
              </p>

              <div class="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
                <span class="text-primary text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  <span>Detail</span>
                  <i class="fas fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
                </span>

                <span class="text-[10px] text-gray-400">
                  {{ product.weight }}
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Private label -->
      <div ref="labelRef" class="max-w-6xl mx-auto mb-16 transition-all duration-700"
        :class="labelVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
        <div class="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-6 sm:p-8 text-white shadow-md">
          <div class="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <div class="flex-1">
              <h3 class="text-xl sm:text-2xl font-heading font-bold mb-2">
                Satu formula, <span class="text-secondary">banyak merek</span>
              </h3>
              <p class="text-white/80 text-sm sm:text-base leading-relaxed">
                Cinta Barista dan OK UK memakai gula aren bubuk yang sama, hanya kemasan dan mereknya yang
                berbeda. Kami bantu dari formula, produksi, hingga kemasan untuk brand Anda.
              </p>
            </div>
            <ul class="grid grid-cols-1 gap-2 text-sm md:w-72">
              <li v-for="item in labelPoints" :key="item"
                class="bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg flex items-center gap-2">
                <i class="fas fa-check-circle text-secondary text-xs"></i>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div ref="ctaRef" class="max-w-4xl mx-auto text-center transition-all duration-700"
        :class="ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
        <div class="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-10 text-white shadow-md">
          <h3 class="text-2xl font-heading font-bold mb-4">Siap Memulai?</h3>
          <p class="mb-6 opacity-90">Konsultasikan kebutuhan produk Anda dengan tim ahli kami</p>
          <button @click="goToContact"
            class="bg-secondary text-primary-dark px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 shadow-md hover:shadow-lg text-sm sm:text-base">
            Diskusikan Ide Produk Anda →
          </button>
        </div>
      </div>
    </div>

    <!-- ===== MODAL DETAIL PRODUK ===== -->
    <div v-if="selected" class="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4" role="dialog"
      aria-modal="true" :aria-label="selected.title" @click="closeModal">
      <div class="relative max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-lg" @click.stop>
        <button type="button" aria-label="Tutup" @click="closeModal"
          class="absolute top-2 right-2 z-10 w-9 h-9 flex items-center justify-center text-white bg-black/50 hover:bg-black/70 rounded-full transition-colors">
          <i class="fas fa-times"></i>
        </button>

        <div class="bg-white rounded-lg overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <!-- Gambar (Di Modal, menggunakan object-contain agar selalu full) -->
          <div class="md:w-3/5 bg-gray-100 flex items-center justify-center p-4">
            <img :src="selected.image" :alt="`Kemasan ${selected.title}, tampak depan dan belakang`"
              class="w-full h-auto max-h-[70vh] object-contain" />
          </div>

          <!-- Info -->
          <div class="md:w-2/5 p-4 sm:p-6 flex flex-col">
            <span class="self-start bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
              {{ selected.badge }}
            </span>
            <h3 class="text-xl sm:text-2xl font-heading font-bold text-primary mt-3">
              {{ selected.title }}
            </h3>
            <p class="text-xs text-gray-400 mt-1">Berat bersih {{ selected.weight }}</p>
            <p class="text-gray-600 text-sm leading-relaxed mt-3">{{ selected.description }}</p>

            <ul class="mt-4 space-y-1.5">
              <li v-for="h in selected.highlights" :key="h" class="text-gray-700 flex items-center gap-2 text-sm">
                <i class="fas fa-check-circle text-primary text-xs"></i>
                {{ h }}
              </li>
            </ul>

            <div class="mt-4 pt-4 border-t border-gray-200 space-y-3 text-sm">
              <div>
                <strong class="text-gray-800">Komposisi</strong>
                <p class="text-gray-600 text-xs leading-relaxed mt-0.5">{{ selected.ingredients }}</p>
              </div>
              <div v-if="selected.usage">
                <strong class="text-gray-800">Penyajian</strong>
                <p class="text-gray-600 text-xs leading-relaxed mt-0.5">{{ selected.usage }}</p>
              </div>
              <div>
                <strong class="text-gray-800">Sertifikasi</strong>
                <p class="text-gray-600 text-xs mt-0.5">{{ selected.certifications }}</p>
              </div>
            </div>

            <div class="flex flex-col gap-3 mt-5 pt-4 border-t border-gray-200">
              <NuxtLink to="/contact"
                class="inline-flex items-center justify-center bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all text-sm">
                <i class="fas fa-paper-plane mr-2"></i>
                Konsultasi Produk
              </NuxtLink>
              <a :href="whatsappLink(selected)" target="_blank" rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 text-sm text-green-600 hover:text-green-700 transition">
                <i class="fab fa-whatsapp text-lg"></i>
                Tanyakan via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

import { useCustomSeoMeta } from '@/composables/useCustomSeoMeta'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import { portfolioCategories, portfolioProducts } from '@/data/portfolioProducts'
import { trustBadges } from '@/data/trustBadges'

useCustomSeoMeta({
  title: 'Portofolio Produk',
  description:
    'Portofolio produk SJI: abon ayam dan abon sapi Soji, serta gula aren bubuk untuk barista dengan merek Cinta Barista dan OK UK. Tersedia layanan OEM dan private label.',
  keywords:
    'portofolio produk SJI, abon Soji, gula aren bubuk, private label gula aren, OEM abon, maklon makanan',
  canonical: 'https://suryamasjayainternasional.com/products/portofolio',
})

// ===== KLASIFIKASI GAMBAR PRODUK =====
const isFlatImage = (product) => {
  const image = String(product?.image ?? '')
  const id = String(product?.id ?? '')
  return id.endsWith('-flat') || image.includes('-flat')
}

const isContainImage = (product) => {
  const id = String(product?.id ?? '')
  return id === 'lavee-abon-ayam' || id === 'milie-meal-abon'
}

// ===== FILTER & URUTAN =====
const activeCategory = ref('all')

const filteredProducts = computed(() => {
  const products = Array.isArray(portfolioProducts)
    ? portfolioProducts
    : []

  const filtered = activeCategory.value === 'all'
    ? products
    : products.filter(
        (product) => product?.category === activeCategory.value
      )

  const normalProducts = filtered.filter(
    (product) => !isFlatImage(product)
  )

  const flatProducts = filtered.filter(isFlatImage)

  // Sisipkan produk flat setiap 3 produk biasa
  const result = []
  let flatIndex = 0

  normalProducts.forEach((product, index) => {
    result.push(product)

    if ((index + 1) % 3 === 0 && flatIndex < flatProducts.length) {
      result.push(flatProducts[flatIndex])
      flatIndex++
    }
  })

  // Masukkan sisa produk flat jika masih ada
  while (flatIndex < flatProducts.length) {
    result.push(flatProducts[flatIndex])
    flatIndex++
  }

  return result
})

// ===== ANIMASI SCROLL =====
const { isVisible: titleVisible, elementRef: titleRef } = useScrollAnimation({ threshold: 0.5 })
const { isVisible: labelVisible, elementRef: labelRef } = useScrollAnimation({ threshold: 0.3 })
const { isVisible: ctaVisible, elementRef: ctaRef } = useScrollAnimation({ threshold: 0.3 })

const labelPoints = ['Formula siap pakai atau custom', 'MOQ fleksibel', 'Pendampingan BPOM MD & Halal']

// ===== MODAL DETAIL =====
const selected = ref(null)

const openModal = (product) => {
  selected.value = product
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selected.value = null
  document.body.style.overflow = ''
}

const handleKeydown = (e) => {
  if (e.key === 'Escape' && selected.value) closeModal()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

// ===== NAVIGASI & WHATSAPP =====
const goToContact = () => navigateTo('/contact')

const whatsappLink = (product) =>
  `https://wa.me/6285710000442?text=${encodeURIComponent(
    `Halo SJI, saya tertarik dengan produk ${product.title}. Mohon informasinya.`,
  )}`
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

@media (prefers-reduced-motion: reduce) {
  .animate-fade-in-up {
    animation: none;
    opacity: 1;
  }
}
</style>
