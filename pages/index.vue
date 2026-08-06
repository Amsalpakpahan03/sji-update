<template>
  <div>
    <!-- Hero Section dengan Animasi -->
    <div class="relative min-h-screen flex items-center bg-cover bg-center bg-fixed"
      :style="{ backgroundImage: `url(${heroBg})` }">
      <div class="absolute inset-0 bg-gradient-to-br from-primary/95 to-primary-dark/60"></div>
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="max-w-4xl mx-auto text-center text-white pt-16 sm:pt-20 lg:pt-28 pb-12 sm:pb-16">

          <!-- Title -->
          <h1
            class="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 animate-fade-in-up leading-tight"
            style="animation-delay: 0.1s">
            Rahasia Sukses <span class="text-secondary">50+ Brand</span> Makanan Lokal?
          </h1>

          <!-- Subtitle -->
          <p class="text-sm xs:text-base sm:text-xl mb-6 sm:mb-8 opacity-90 animate-fade-in-up px-2 max-w-2xl mx-auto"
            style="animation-delay: 0.2s">
            Banyak brand makanan sukses tidak memulai dengan membangun pabrik sendiri. Mereka fokus
            membangun pasar. Kami mewujudkan produknya
          </p>

          <!-- Trust Badges -->
          <div class="overflow-hidden w-full mb-6 sm:mb-10 animate-fade-in-up relative" style="animation-delay: 0.25s">
            <div
              class="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-primary/95 to-transparent z-10">
            </div>
            <div
              class="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-primary/95 to-transparent z-10">
            </div>

            <div class="flex animate-marquee whitespace-nowrap">
              <!-- Badge original & duplikat -->
              <div v-for="(badge, index) in [...trustBadges, ...trustBadges]" :key="index"
                class="flex flex-col items-center gap-0.5 sm:gap-1 bg-white px-3 sm:px-5 py-2 sm:py-3 rounded-xl shadow-md hover:shadow-xl transition-all hover:scale-105 min-w-[60px] sm:min-w-[80px] flex-shrink-0 mx-1 sm:mx-2">
                <img :src="badge.image" :alt="badge.name" class="h-8 xs:h-10 sm:h-14 md:h-16 w-auto object-contain" />
                <span
                  class="text-primary-dark text-[7px] xs:text-[8px] sm:text-[10px] md:text-xs font-medium uppercase tracking-wider leading-tight">
                  {{ badge.name }}
                </span>
              </div>
            </div>
          </div>

          <!-- Buttons -->
          <div class="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center animate-fade-in-up px-2"
            style="animation-delay: 0.3s">
            <button @click="goToContact"
              class="bg-secondary text-gray-900 px-5 sm:px-6 md:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 text-sm sm:text-base w-full xs:w-auto max-w-xs shadow-lg hover:shadow-xl">
              Diskusikan Ide Produk Anda →
            </button>
            <button @click="goToServices"
              class="bg-transparent border-2 border-white text-white px-5 sm:px-6 md:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all text-sm sm:text-base w-full xs:w-auto max-w-xs">
              Lihat Layanan
            </button>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-20 sm:bottom-16 left-0 right-0 flex justify-center pointer-events-none z-20">
        <div class="animate-bounce-slow cursor-pointer pointer-events-auto p-3 sm:p-4 transition-all duration-300"
          @click="scrollDown">
          <i class="fas fa-chevron-down text-white text-xl sm:text-2xl"></i>
        </div>
      </div>
    </div>

    <!-- Problems Section - Mobile: Gambar sebagai Background (tanpa overlay) dengan Card Primary -->
    <section ref="problemsSectionRef" class="py-16 sm:py-20 bg-gradient-to-br from-white to-gray-50">
      <div class="container mx-auto px-4">
        <!-- Header -->
        <div class="text-center mb-12 sm:mb-16">
          <span
            class="inline-block bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wider shadow-md">
            Hambatan Umum
          </span>
          <h2 class="text-2xl sm:text-4xl font-bold text-gray-800 mt-2">
            4 Masalah <span class="text-primary">yang Sering Dihadapi</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <!-- Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
          <div v-for="(problem, idx) in problems" :key="idx"
            class="group cursor-pointer transition-all duration-700 ease-out hover:-translate-y-1 md:hover:-translate-y-2 bg-transparent rounded-none shadow-none md:bg-white md:rounded-xl md:shadow-md md:hover:shadow-xl opacity-0 translate-y-8 will-change-transform will-change-opacity backface-hidden"
            :class="problemsVisible ? 'opacity-100 translate-y-0' : ''"
            :style="{ transitionDelay: problemsVisible ? idx * 0.1 + 's' : '0s' }" @click="goToContact">
            <!-- Mobile: Gambar sebagai Background (full bleed) tanpa overlay -->
            <div class="md:hidden relative w-full aspect-square overflow-hidden rounded-xl shadow-md">
              <img :src="problem.image" :alt="problem.title"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy" />

              <!-- Card Teks (melayang di atas gambar) dengan background primary solid -->
              <div class="absolute inset-0 flex flex-col justify-end p-5">
                <div class="bg-primary/80 rounded-2xl p-4 shadow-xl border border-primary/30">
                  <div class="flex items-center gap-2.5 mb-1.5">
                    <div class="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <i :class="[problem.icon, 'text-white text-sm']"></i>
                    </div>
                    <h3 class="font-bold text-white text-base leading-tight">
                      {{ problem.title }}
                    </h3>
                  </div>
                  <p class="text-xs text-white/90 leading-relaxed">
                    {{ problem.description }}
                  </p>
                  <span
                    class="inline-flex items-center mt-2 text-secondary text-xs font-semibold gap-1.5 group-hover:gap-2.5 transition-all">
                    Diskusikan Ide Anda
                    <i class="fas fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"></i>
                  </span>
                </div>
              </div>
            </div>

            <!-- Desktop: Horizontal (gambar di samping) -->
            <div class="hidden md:flex flex-row">
              <div class="w-2/5 overflow-hidden flex-shrink-0 rounded-l-xl">
                <img :src="problem.image" :alt="problem.title"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy" />
              </div>
              <div class="w-3/5 p-6 flex flex-col justify-center">
                <div class="flex items-center gap-3 mb-1.5">
                  <div
                    class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-secondary transition-all flex-shrink-0">
                    <i :class="[
                      problem.icon,
                      'text-primary group-hover:text-white transition-all text-sm',
                    ]"></i>
                  </div>
                  <h3 class="font-bold text-gray-800 text-lg leading-tight">
                    {{ problem.title }}
                  </h3>
                </div>
                <p class="text-sm text-gray-600 leading-relaxed">
                  {{ problem.description }}
                </p>
                <span
                  class="inline-block mt-3 text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Diskusikan Ide Anda →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Solutions Section - Mobile: Gambar di Kiri, Teks di Kanan -->
    <section ref="solutionsSectionRef" class="py-12 sm:py-16 bg-gradient-to-br from-primary to-primary-dark">
      <div class="container mx-auto px-4">
        <div class="text-center mb-8 sm:mb-12 text-white">
          <span class="font-semibold text-xs sm:text-sm uppercase tracking-wider">Layanan Kami</span>
          <h2 class="text-xl sm:text-3xl font-bold mt-2">
            Solusi <span class="text-secondary">Lengkap</span> untuk Brand Anda
          </h2>
          <p class="text-white/70 mt-2 max-w-2xl mx-auto text-xs sm:text-sm">
            Dari konsep hingga produk siap jual, kami bantu Anda mewujudkannya lebih cepat dan
            efisien.
          </p>
          <div class="w-16 h-0.5 bg-secondary mx-auto mt-3"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div v-for="(solution, idx) in solutions" :key="idx"
            class="group bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-white/15 hover:bg-white/20 transition-all cursor-pointer flex flex-row md:flex-col opacity-0 translate-y-8 will-change-transform will-change-opacity backface-hidden"
            :class="solutionsVisible ? 'opacity-100 translate-y-0' : ''"
            :style="{ transitionDelay: solutionsVisible ? idx * 0.12 + 's' : '0s' }" @click="goToContact">
            <!-- Gambar (kiri pada mobile, atas pada desktop) -->
            <div
              class="w-2/5 md:w-full h-full md:h-40 overflow-hidden flex items-center justify-center bg-primary/5 flex-shrink-0">
              <img :src="solution.image" :alt="solution.title"
                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                loading="lazy" />
            </div>
            <!-- Konten (kanan pada mobile, bawah pada desktop) -->
            <div class="w-3/5 md:w-full p-3 sm:p-4 flex flex-col justify-center">
              <div class="flex items-start gap-2 sm:gap-3">
                <div
                  class="w-8 h-8 sm:w-10 sm:h-10 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i :class="[solution.icon, 'text-secondary text-xs sm:text-base']"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <h3 class="text-sm sm:text-base font-bold text-white mb-0.5 leading-tight">
                    {{ solution.title }}
                  </h3>
                  <p class="text-white/70 text-xs leading-relaxed line-clamp-2">
                    {{ solution.benefit }}
                  </p>
                  <span
                    class="inline-flex items-center text-secondary text-xs font-semibold mt-1.5 group-hover:translate-x-1 transition-transform">
                    Diskusikan Ide Anda →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Categories Carousel -->
    <section class="py-20 bg-gradient-to-br from-primary/5 to-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Kategori Produk</span>
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Yang <span class="text-primary">Bisa Kami Produksi</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
          <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
            Klik pada kategori untuk melihat detail lengkap
          </p>
        </div>

        <!-- Carousel Component -->
        <ProductCarousel :items="productCategories" :autoplay="true" @select="goToProductDetail" />
      </div>
    </section>

    <!-- Stats & Capabilities Section -->
    <section ref="statsSectionRef"
      class="py-20 bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden">
      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Kapabilitas Produksi Kami</h2>
          <p class="text-white/80 max-w-2xl mx-auto">
            Didukung fasilitas modern dan tim profesional
          </p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <CounterAnimation v-for="stat in stats" :key="stat.label" :target-value="stat.number" :label="stat.label"
            :is-in-view="isStatsVisible" number-class="text-secondary" @click="goToContact" />
        </div>
      </div>
    </section>

    <!-- Facility Gallery - Grid Rapat dengan Border Tipis & +N Overlay -->
    <section ref="gallerySectionRef" class="py-12 sm:py-16 bg-white">
      <div class="container mx-auto px-0">
        <div class="text-center mb-8 px-4 transition-all duration-700"
          :class="galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
          <h2 class="text-2xl sm:text-4xl font-bold text-gray-800 mt-2 inline-block">
            Proses Produksi <span class="text-primary">Kami</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
          <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
            Klik pada gambar untuk melihat detail fasilitas produksi modern kami
          </p>
        </div>

        <!-- Grid: 3 kolom sejajar di semua ukuran -->
        <div class="grid grid-cols-3 gap-0.5 md:gap-1">
          <div v-for="(img, idx) in displayImages" :key="idx"
            class="relative aspect-square bg-gray-100 overflow-hidden cursor-pointer border border-gray-300/50 hover:border-primary transition-colors"
            @click="openLightbox(idx)">
            <img :src="img.src" :alt="img.alt"
              class="w-full h-full object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
            <!-- Overlay hover -->
            <div class="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            <div
              class="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div
                class="bg-white/30 backdrop-blur-sm rounded-full p-2 transform scale-0 hover:scale-100 transition-transform duration-300">
                <i class="fas fa-expand text-white text-lg"></i>
              </div>
            </div>

            <!-- +N Overlay hanya untuk gambar ke-6 jika ada lebih dari 6 gambar -->
            <div v-if="idx === 5 && baseFacilityImages.length > 6"
              class="absolute inset-0 bg-black/60 flex items-center justify-center hover:bg-black/70 transition-colors">
              <span class="text-white text-2xl sm:text-3xl md:text-4xl font-bold">
                +{{ baseFacilityImages.length - 6 }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div v-if="lightboxOpen" class="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
      @click.self="closeLightbox">
      <button @click="closeLightbox"
        class="absolute top-4 right-4 text-white text-3xl hover:text-secondary transition z-20 focus:outline-none"
        aria-label="Tutup">
        <i class="fas fa-times"></i>
      </button>

      <button @click="prevImage"
        class="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white text-3xl hover:text-secondary transition z-20 bg-black/30 hover:bg-black/50 rounded-full w-12 h-12 flex items-center justify-center focus:outline-none"
        aria-label="Previous">
        <i class="fas fa-chevron-left"></i>
      </button>

      <div class="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center">
        <img :src="baseFacilityImages[lightboxIndex].src" :alt="baseFacilityImages[lightboxIndex].alt"
          class="max-w-full max-h-full object-contain" />
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
          {{ lightboxIndex + 1 }} / {{ baseFacilityImages.length }}
        </div>
      </div>

      <button @click="nextImage"
        class="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white text-3xl hover:text-secondary transition z-20 bg-black/30 hover:bg-black/50 rounded-full w-12 h-12 flex items-center justify-center focus:outline-none"
        aria-label="Next">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>

    <!-- CTA Section -->
    <section class="py-16 bg-gradient-to-br from-primary/5 to-gray-50">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Siap Membawa <span class="text-primary">Brand Anda</span> ke Level Berikutnya?
          </h2>
          <p class="text-lg text-gray-600 mb-8">Diskusikan ide produk anda dengan tim ahli kami</p>
          <button @click="goToContact"
            class="bg-secondary text-gray-900 px-10 py-4 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 shadow-lg">
            Hubungi Sekarang <i class="fas fa-arrow-right ml-2"></i>
          </button>
          <p class="text-sm text-gray-500 mt-4">*Respon dalam waktu 2x24 jam</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import CounterAnimation from '@/components/common/CounterAnimation.vue';
import ProductCarousel from '@/components/common/ProductCarousel.vue';
import { useIntersectionObserver } from '@/composables/useIntersectionObserver';

import heroBg from '@/assets/images/hero.webp';
import { useCustomSeoMeta } from '@/composables/useCustomSeoMeta';
import { baseFacilityImages } from '@/data/facilityImages';
import { problems } from '@/data/problems';
import { productCategories } from '@/data/productCategories';
import { solutions } from '@/data/solutions';
import { stats } from '@/data/stats';
import { trustBadges } from '@/data/trustBadges';

useCustomSeoMeta({
  title: 'Pabrik Abon, Gula Aren, & OEM Food Manufacturer Indonesia - SJI',
  description:
    'Pabrik abon sapi/ayam, gula aren, gula kelapa, dan frozen fruit terpercaya di Indonesia. PT Suryamas Jaya Internasional (SJI) adalah food processing company yang menyediakan layanan OEM, private label, dan supplier bahan baku untuk industri bakery, HORECA, dan food service. Dengan sertifikasi HACCP, Halal, dan BPOM, kami siap menjadi mitra manufaktur pangan Anda.',
  keywords:
    'pabrik abon, pabrik gula aren, pabrik gula kelapa, pabrik frozen fruit, OEM abon, OEM gula aren, food processing company indonesia, OEM food manufacturer, private label food manufacturer, frozen fruit supplier, bakery ingredients indonesia, pabrik abon sapi, pabrik abon ayam, supplier gula aren, maklon abon, food manufacture Indonesia',
  ogTitle: 'Pabrik Abon & Gula Aren - OEM Food Manufacturer Indonesia | SJI',
  ogDescription:
    'Pabrik abon, gula aren, gula kelapa, dan frozen fruit terpercaya di Indonesia. Layanan OEM, private label, dan supplier bahan baku untuk industri bakery & HORECA.',
  ogImage: 'https://suryamasjayainternasional.com/hero.webp',
  canonical: 'https://suryamasjayainternasional.com/',
})

// ===== SCROLL DOWN =====
const scrollDown = () => {
  // Gunakan ref yang sudah ada untuk section Problems
  if (problemsSectionRef.value) {
    problemsSectionRef.value.scrollIntoView({ behavior: 'smooth' });
  }
};

// ===== INTERSECTION OBSERVERS =====
const { isIntersecting: problemsVisible, targetRef: problemsSectionRef } = useIntersectionObserver({
  threshold: 0.2,
})
const { isIntersecting: solutionsVisible, targetRef: solutionsSectionRef } =
  useIntersectionObserver({ threshold: 0.2 })
const { isIntersecting: galleryVisible, targetRef: gallerySectionRef } = useIntersectionObserver({
  threshold: 0.2,
})
const { isIntersecting: isStatsVisible, targetRef: statsSectionRef } = useIntersectionObserver({
  threshold: 0.3,
})

// ===== MASONRY GRID HELPER =====
const getMasonrySize = (index) => {
  const patterns = ['large', 'tall', 'wide', 'small', 'tall', 'wide', 'large']
  return patterns[index % patterns.length]
}

// ===== NAVIGASI (pakai navigateTo dari Nuxt, TANPA import) =====
const goToContact = () => navigateTo('/contact')
const goToServices = () => navigateTo('/services')

// Navigasi langsung ke detail produk berdasarkan ID
const goToProductDetail = (item) => {
  if (item && item.id) {
    navigateTo(`/products/${item.id}`)
  } else {
    // fallback ke halaman produk jika tidak ada ID
    navigateTo('/products')
  }
}

// ===== LIGHTBOX GALLERY =====
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const prevImage = () => {
  if (lightboxIndex.value > 0) {
    lightboxIndex.value--
  } else {
    lightboxIndex.value = baseFacilityImages.length - 1
  }
}

const nextImage = () => {
  if (lightboxIndex.value < baseFacilityImages.length - 1) {
    lightboxIndex.value++
  } else {
    lightboxIndex.value = 0
  }
}

// Keyboard navigation
const handleKeydown = (e) => {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') prevImage()
  if (e.key === 'ArrowRight') nextImage()
}

// Touch events untuk swipe
let touchStartX = 0
let touchEndX = 0

const handleTouchStart = (e) => {
  touchStartX = e.changedTouches[0].screenX
}

const handleTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].screenX
  const diff = touchStartX - touchEndX
  if (Math.abs(diff) > 50) {
    if (diff > 0) nextImage()
    else prevImage()
  }
}

// ===== DISPLAY IMAGES (hanya 6 gambar pertama) =====
const displayImages = computed(() => {
  // Tampilkan maksimal 6 gambar
  return baseFacilityImages.slice(0, 6)
})

// Perbaiki openLightbox agar index yang diklik tetap sesuai
const openLightbox = (index) => {
  // Jika index adalah 5 (gambar ke-6) dan ada lebih dari 6 gambar,
  // kita tetap buka di index 5 (gambar ke-6) agar user bisa melihat semua
  // dari posisi tersebut
  lightboxIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  document.addEventListener('touchstart', handleTouchStart, { passive: true })
  document.addEventListener('touchend', handleTouchEnd, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('touchstart', handleTouchStart)
  document.removeEventListener('touchend', handleTouchEnd)
  document.body.style.overflow = ''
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

@keyframes bounce-slow {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}

/* Animasi Marquee yang lebih smooth */
@keyframes marquee {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 25s linear infinite;
  width: max-content;
  will-change: transform;
}

/* Hover pause dengan transisi halus */
.animate-marquee:hover {
  animation-play-state: paused;
  transition: animation-play-state 0.3s;
}

/* ===== MASONRY GRID STYLES ===== */
.masonry-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  grid-auto-rows: 220px;
  grid-auto-flow: dense;
}

.masonry-item {
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  background: #f3f4f6;
}

/* Ukuran bervariasi hanya untuk desktop */
.masonry-item.tall {
  grid-row: span 2;
  grid-column: span 1;
}

.masonry-item.wide {
  grid-row: span 1;
  grid-column: span 2;
}

.masonry-item.large {
  grid-row: span 2;
  grid-column: span 2;
}

.masonry-item.small {
  grid-row: span 1;
  grid-column: span 1;
}

/* ===== RESPONSIVE ===== */

/* Tablet: 3 kolom */
@media (max-width: 1024px) {
  .masonry-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    grid-auto-rows: 200px;
  }

  /* Tetap gunakan variasi ukuran di tablet */
  .masonry-item.tall {
    grid-row: span 2;
    grid-column: span 1;
  }

  .masonry-item.wide {
    grid-row: span 1;
    grid-column: span 2;
  }

  .masonry-item.large {
    grid-row: span 2;
    grid-column: span 2;
  }

  .masonry-item.small {
    grid-row: span 1;
    grid-column: span 1;
  }
}

/* Mobile: 2 kolom, semua seragam */
@media (max-width: 640px) {
  .masonry-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    grid-auto-rows: 140px;
    grid-auto-flow: row;
    /* matikan dense agar urutan rapi */
  }

  .masonry-item {
    border-radius: 8px;
  }

  /* Reset semua variasi ukuran di mobile - semua menjadi span 1 */
  .masonry-item.tall,
  .masonry-item.wide,
  .masonry-item.large,
  .masonry-item.small {
    grid-row: span 1;
    grid-column: span 1;
  }
}

/* Mobile sangat kecil (≤ 375px) */
@media (max-width: 375px) {
  .masonry-grid {
    gap: 6px;
    grid-auto-rows: 120px;
  }
}
</style>
