<template>
  <div>
    <!-- Hero Section -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden">
      <br />
      <div class="container mx-auto text-center relative z-10">
        <!-- <div
          class="inline-block px-3 sm:px-4 py-1 bg-white/10 border border-white/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up">
          <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
          <span class="text-white">What We Offer</span>
        </div> -->
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s">
          Layanan <span class="text-secondary">OEM & Private Label</span>
        </h1>
        <p class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up" style="animation-delay: 0.2s">
          Solusi lengkap untuk brand Anda dari awal hingga siap jual
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-16 sm:py-20">
      <!-- Intro Section -->
      <div ref="introRef" class="max-w-4xl mx-auto mb-12 transition-all duration-700 relative"
        :class="introVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
        <!-- Background pattern halus -->
        <div class="absolute -top-6 -right-6 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
        <div class="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>

        <div
          class="relative bg-gradient-to-br from-primary/5 via-white to-primary/5 border-l-4 border-primary p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
          <!-- Badge kecil di atas -->
          <div class="flex items-center gap-2 mb-4">
            <span
              class="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
              <i class="fas fa-handshake text-primary"></i>
              Partner Manufaktur
            </span>
            <span class="h-px flex-1 bg-primary/10"></span>
          </div>

          <!-- Ikon kutip di pojok -->
          <div class="absolute -top-2 -right-2 text-5xl text-primary/5 select-none">
            <i class="fas fa-quote-right"></i>
          </div>

          <p class="text-gray-700 leading-relaxed mb-3 relative z-10">
            <span class="font-bold text-primary">Bermimpi memiliki produk sendiri?</span>
            SJI adalah mitra manufaktur yang mewujudkannya. Kami membantu brand dan pelaku usaha
            mengembangkan produk melalui layanan OEM dan private label yang
            <span class="font-semibold">fleksibel</span>,
            <span class="font-semibold">kolaboratif</span>, dan
            <span class="font-semibold">tanpa ribet</span>.
          </p>

          <!-- Garis dekoratif pemisah -->
          <div class="flex items-center gap-3 my-4">
            <span class="h-px flex-1 bg-gradient-to-r from-transparent to-primary/20"></span>
            <i class="fas fa-chevron-down text-primary/20 text-xs"></i>
            <span class="h-px flex-1 bg-gradient-to-l from-transparent to-primary/20"></span>
          </div>

          <p class="text-gray-700 leading-relaxed relative z-10">
            Kami paham, membangun produk tidak cukup hanya sampai di pabrik. Karena itu, kami
            <span class="font-bold text-primary">dampingi Anda dari awal,</span> mulai dari
            pengembangan rasa, legalitas, hingga produk siap jual.
            <span class="font-semibold">Anda fokus membangun brand, kami urusi produksinya.</span>
          </p>

          <!-- Poin-poin ringkas sebagai visual tambahan -->
          <div class="mt-4 flex flex-wrap gap-3 pt-3 border-t border-primary/5">
            <span class="inline-flex items-center gap-1.5 text-xs text-gray-500">
              <i class="fas fa-check-circle text-primary text-[10px]"></i>
              OEM & Private Label
            </span>
            <span class="inline-flex items-center gap-1.5 text-xs text-gray-500">
              <i class="fas fa-check-circle text-primary text-[10px]"></i>
              Pendampingan Legal
            </span>
            <span class="inline-flex items-center gap-1.5 text-xs text-gray-500">
              <i class="fas fa-check-circle text-primary text-[10px]"></i>
              Siap Jual
            </span>
          </div>
        </div>
      </div>

      <!-- Services Grid -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Layanan Kami</span>
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Yang <span class="text-primary">Kami Tawarkan</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="servicesTitleVisible ? 'w-20' : 'w-0'"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="(service, idx) in services" :key="service.title" :ref="(el) => (serviceRefs[idx] = el)"
            class="group bg-gradient-to-br from-primary/5 to-primary/10 p-6 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 border border-primary/10 duration-700"
            :class="serviceVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: idx * 0.15 + 's' }">
            <div class="flex items-start gap-4">
              <div
                class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-all">
                <i :class="[service.icon, 'text-primary text-2xl']"></i>
              </div>
              <div>
                <h3 class="text-xl font-heading font-bold text-gray-800 mb-2">
                  {{ service.title }}
                </h3>
                <ul class="space-y-1.5">
                  <li v-for="item in service.items" :key="item" class="text-gray-600 flex items-center gap-2 text-sm">
                    <i class="fas fa-check-circle text-primary text-xs"></i>
                    {{ item }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== COLLABORATION STEPS - VISUAL CIRCLE WITH CHAT BUBBLE TOOLTIP ===== -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-8 sm:mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Proses Kerja</span>
          <h2 class="text-2xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Tahapan <span class="text-primary">Kolaborasi</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="stepsTitleVisible ? 'w-20' : 'w-0'"></div>
          <p class="text-gray-500 text-xs sm:text-sm mt-3 max-w-2xl mx-auto">
            6 langkah mudah untuk mewujudkan produk Anda bersama SJI
          </p>
        </div>

        <!-- Grid 3 kolom -->
        <div class="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 lg:gap-10 relative">
          <div v-for="(step, idx) in steps" :key="idx" :ref="(el) => (stepRefs[idx] = el)"
            class="flex flex-col items-center text-center group transition-all duration-700" :class="[
              stepVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
              { 'active-step': activeStep === idx },
            ]" :style="{ transitionDelay: idx * 0.08 + 's' }">
            <!-- Lingkaran Ikon + Nomor -->
            <div class="relative mb-1 sm:mb-2 md:mb-3 lg:mb-4">
              <!-- Lingkaran utama -->
              <div
                class="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center transition-all duration-500 border-2 relative"
                :class="[
                  activeStep === idx
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30 scale-110'
                    : idx % 3 === 0
                      ? 'bg-primary/10 text-primary border-primary/30 group-hover:bg-primary group-hover:text-white'
                      : idx % 3 === 1
                        ? 'bg-primary/10 text-primary border-primary/30 group-hover:bg-primary group-hover:text-white'
                        : 'bg-primary/10 text-primary border-primary/30 group-hover:bg-primary group-hover:text-white',
                ]">
                <i :class="[
                  step.icon,
                  'text-base sm:text-lg md:text-2xl lg:text-3xl transition-all duration-500',
                  activeStep === idx ? 'text-white' : '',
                ]"></i>
              </div>

              <!-- Nomor langkah di pojok kanan bawah -->
              <div
                class="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center text-[8px] sm:text-[10px] md:text-xs font-bold text-white shadow-md transition-all duration-500"
                :class="[
                  activeStep === idx
                    ? 'bg-primary' // <-- ubah dari bg-secondary
                    : idx % 3 === 0
                      ? 'bg-primary'
                      : idx % 3 === 1
                        ? 'bg-primary'
                        : 'bg-primary',
                ]">
                {{ idx + 1 }}
              </div>

              <!-- Indikator progress (lingkaran kecil di bawah nomor) -->
              <div v-if="activeStep === idx"
                class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full animate-pulse">
              </div>
            </div>

            <!-- Judul -->
            <h3
              class="font-heading font-bold text-gray-800 text-[10px] sm:text-xs md:text-sm lg:text-base mb-0.5 sm:mb-1 group-hover:text-primary transition-colors leading-tight">
              {{ step.title }}
            </h3>

            <!-- Deskripsi (hanya di tablet/desktop) -->
            <p
              class="hidden lg:block text-gray-500 text-xs md:text-sm leading-snug line-clamp-3 max-w-[280px] lg:max-w-[320px] mx-auto">
              {{ step.description }}
            </p>
          </div>
        </div>

        <!-- Mobile Chat Bubble Tooltip (hanya di mobile) -->
        <div class="relative block sm:hidden mt-6 px-2">
          <div v-if="activeStep !== null && steps[activeStep]"
            class="relative bg-primary/90 backdrop-blur-sm text-white text-xs sm:text-sm px-4 py-3 rounded-2xl shadow-xl max-w-[90%] mx-auto transition-all duration-500"
            :key="activeStep" style="border-bottom-left-radius: 4px; text-align: left">
            <!-- Segitiga runcing -->
            <div
              class="absolute -top-2 left-4 transform w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[10px] border-b-primary/90">
            </div>

            <!-- Judul -->
            <div class="font-bold text-secondary text-sm sm:text-base mb-1">
              {{ steps[activeStep].title }}
            </div>

            <!-- Deskripsi -->
            <div class="text-gray-100 leading-relaxed text-xs sm:text-sm">
              {{ steps[activeStep].description }}
            </div>
          </div>
        </div>

        <!-- Progress indicator -->
        <div class="flex justify-center gap-1 mt-4 sm:mt-6">
          <div v-for="(_, idx) in steps" :key="idx" class="h-1 rounded-full transition-all duration-500"
            :class="[activeStep === idx ? 'w-6 bg-primary' : 'w-2 bg-gray-300']"></div>
        </div>
      </div>

      <!-- ===== WHY CHOOSE US ===== -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-8 sm:mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Keunggulan</span>
          <h2 class="text-2xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Kenapa <span class="text-primary">Memilih Kami</span>
          </h2>
          <div class="why-title w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="whyTitleVisible ? 'w-20' : 'w-0'"></div>
          <p class="text-gray-500 text-xs sm:text-sm mt-3 max-w-2xl mx-auto">
            Berbagai keunggulan untuk mendukung kesuksesan produk Anda
          </p>
        </div>

        <!-- Grid di mobile (2 kolom, center), Flex horizontal scroll di tablet/desktop (center) -->
        <div
          class="grid grid-cols-2 gap-2 px-1 justify-items-center sm:flex sm:flex-nowrap sm:gap-4 md:gap-6 lg:gap-8 sm:overflow-x-auto sm:pb-4 sm:px-2 sm:justify-center scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent py-2">
          <div v-for="(item, idx) in whyItems" :key="item.id" :ref="(el) => (whyRefs[idx] = el)"
            class="flex flex-col items-center text-center group transition-all duration-700 p-1"
            :class="whyVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: idx * 0.08 + 's' }">
            <!-- Lingkaran berisi logo gambar (skala hover 1.02 agar tidak terpotong) -->
            <div
              class="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full flex items-center justify-center transition-all duration-300 border-2 border-primary/20 bg-white shadow-sm group-hover:shadow-lg group-hover:border-primary group-hover:scale-[1.02]">
              <img :src="item.logo" :alt="item.label"
                class="w-[90%] h-[90%] object-contain transition-all duration-300 group-hover:scale-110 icon-primary-color"
                loading="lazy" />
            </div>

            <!-- Label -->
            <span
              class="mt-2 text-xs sm:text-sm md:text-base font-medium text-gray-700 group-hover:text-primary transition-colors">
              {{ item.label }}
            </span>

            <!-- Deskripsi (hanya muncul di tablet/desktop, tampil dengan efek fade saat hover) -->
            <p
              class="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1 max-w-[80px] sm:max-w-[130px] leading-tight hidden sm:block opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div ref="ctaRef" class="max-w-4xl mx-auto text-center transition-all duration-700"
        :class="ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        :style="{ transitionDelay: '0.2s' }">
        <div class="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-10 text-white shadow-md">
          <h3 class="text-2xl font-heading font-bold mb-4">Siap Memulai?</h3>
          <p class="mb-6 opacity-90">Konsultasikan kebutuhan produk Anda dengan tim ahli kami</p>
          <button @click="goToContact"
            class="bg-secondary text-primary-dark px-8 py-3 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 shadow-md hover:shadow-lg">
            Diskusikan Ide Produk Anda →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

import { useCustomSeoMeta } from '@/composables/useCustomSeoMeta';
import { services } from '@/data/services.js';
import { steps } from '@/data/steps.js';
import { whyItems } from '@/data/whyItems.js'; // <-- import from data folder

// ===== SEO META TAGS =====
useCustomSeoMeta({
  title: 'Layanan OEM & Private Label - SJI Food Manufacture',
  description:
    'Layanan OEM dan Private Label dari SJI: manufaktur, pengembangan produk, pendampingan legal, dan solusi produksi untuk brand makanan Indonesia.',
  keywords:
    'OEM makanan, private label, manufaktur pangan, jasa produksi makanan, SJI, food manufacture',
  ogTitle: 'Layanan OEM & Private Label - SJI Food Manufacture',
  ogDescription:
    'Layanan OEM dan Private Label dari SJI untuk brand makanan: manufaktur, pengembangan produk, pendampingan legal.',
  ogImage: 'https://www.sjayatama.com/og-services.jpg',
  canonical: 'https://www.sjayatama.com/services',
})

// Refs
const introRef = ref(null)
const serviceRefs = ref([])
const stepRefs = ref([])
const whyRefs = ref([])
const ctaRef = ref(null)

// States
const introVisible = ref(false)
const serviceVisible = ref([])
const stepVisible = ref([])
const whyVisible = ref([])
const ctaVisible = ref(false)
const servicesTitleVisible = ref(false)
const stepsTitleVisible = ref(false)
const whyTitleVisible = ref(false)

// Active step untuk animasi otomatis
const activeStep = ref(0)
let autoRotateInterval = null

// Methods
const goToContact = () => navigateTo('/contact')

const startAutoRotate = () => {
  if (autoRotateInterval) clearInterval(autoRotateInterval)
  autoRotateInterval = setInterval(() => {
    activeStep.value = (activeStep.value + 1) % steps.length
  }, 3000) // ganti setiap 3 detik
}

// Intersection Observers
onMounted(async () => {
  await nextTick()

  serviceVisible.value = new Array(services.length).fill(false)
  stepVisible.value = new Array(steps.length).fill(false)
  whyVisible.value = new Array(whyItems.length).fill(false)

  // Title Observers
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

  titleObserver('.services-title', servicesTitleVisible)
  titleObserver('.steps-title', stepsTitleVisible)
  titleObserver('.why-title', whyTitleVisible)

  // Intro Observer
  const introObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) introVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (introRef.value) introObserver.observe(introRef.value)

  // Service Observer
  const serviceObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = serviceRefs.value.findIndex((ref) => ref === entry.target)
        if (index !== -1 && entry.isIntersecting) {
          serviceVisible.value[index] = true
        }
      })
    },
    { threshold: 0.3 },
  )
  serviceRefs.value.forEach((ref) => ref && serviceObserver.observe(ref))

  // Step Observer
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = stepRefs.value.findIndex((ref) => ref === entry.target)
        if (index !== -1 && entry.isIntersecting) {
          stepVisible.value[index] = true
        }
      })
    },
    { threshold: 0.3 },
  )
  stepRefs.value.forEach((ref) => ref && stepObserver.observe(ref))

  // Why Choose Us Observer
  const whyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = whyRefs.value.findIndex((ref) => ref === entry.target)
        if (index !== -1 && entry.isIntersecting) {
          whyVisible.value[index] = true
        }
      })
    },
    { threshold: 0.3 },
  )
  whyRefs.value.forEach((ref) => ref && whyObserver.observe(ref))

  // CTA Observer
  const ctaObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) ctaVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (ctaRef.value) ctaObserver.observe(ctaRef.value)

  // Mulai auto rotate setelah observer selesai
  startAutoRotate()
})

onUnmounted(() => {
  if (autoRotateInterval) {
    clearInterval(autoRotateInterval)
  }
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

/* Line clamp untuk deskripsi */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.active-step .w-12,
.active-step .w-16,
.active-step .w-20,
.active-step .w-24 {
  transform: scale(1.05);
  box-shadow: 0 0 0 4px rgba(0, 74, 173, 0.2);
}

/* Animasi pulsing untuk dot indicator */
.animate-pulse {
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.3;
  }
}

/* Animasi untuk tooltip mobile */
.block.sm\:hidden .inline-block {
  animation: tooltipFadeIn 0.4s ease-out forwards;
}

@keyframes tooltipFadeIn {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.95);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Custom scrollbar untuk horizontal scroll */
.scrollbar-thin::-webkit-scrollbar {
  height: 4px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(0, 74, 173, 0.2);
  border-radius: 9999px;
}

.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 74, 173, 0.4);
}
</style>
