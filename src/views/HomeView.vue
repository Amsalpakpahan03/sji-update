<template>
  <div>
    <!-- Hero Section dengan Animasi -->
    <div
      class="relative min-h-screen flex items-center bg-cover bg-center bg-fixed"
      style="
        background-image: url('https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=1600');
      "
    >
      <div class="absolute inset-0 bg-gradient-to-br from-primary/95 to-primary-dark/95"></div>
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          class="max-w-4xl mx-auto text-center text-white pt-16 sm:pt-20 lg:pt-28 pb-12 sm:pb-16"
        >
          <!-- Badge -->
          <div
            class="inline-block px-3 sm:px-4 py-1 bg-secondary/20 border border-secondary/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up"
          >
            <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
            <span>Indonesia Trusted Private Label Manufacturing</span>
          </div>

          <!-- Title -->
          <h1
            class="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 animate-fade-in-up leading-tight"
            style="animation-delay: 0.1s"
          >
            Rahasia Sukses <span class="text-secondary">100+ Brand</span> Makanan Lokal?
          </h1>

          <!-- Subtitle -->
          <p
            class="text-sm xs:text-base sm:text-xl mb-6 sm:mb-8 opacity-90 animate-fade-in-up px-2 max-w-2xl mx-auto"
            style="animation-delay: 0.2s"
          >
            Banyak brand makanan sukses tidak memulai dengan membangun pabrik sendiri. Mereka fokus
            membangun pasar. Kami mewujudkan produknya
          </p>

          <!-- Trust Badges -->
          <div
            class="overflow-hidden w-full mb-6 sm:mb-10 animate-fade-in-up relative"
            style="animation-delay: 0.25s"
          >
            <div
              class="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-primary/95 to-transparent z-10"
            ></div>
            <div
              class="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-primary/95 to-transparent z-10"
            ></div>

            <div class="flex animate-marquee whitespace-nowrap">
              <!-- Badge original & duplikat -->
              <div
                v-for="(badge, index) in [...trustBadges, ...trustBadges]"
                :key="index"
                class="flex flex-col items-center gap-0.5 sm:gap-1 bg-white px-3 sm:px-5 py-2 sm:py-3 rounded-xl shadow-md hover:shadow-xl transition-all hover:scale-105 min-w-[60px] sm:min-w-[80px] flex-shrink-0 mx-1 sm:mx-2"
              >
                <img
                  :src="badge.image"
                  :alt="badge.name"
                  class="h-8 xs:h-10 sm:h-14 md:h-16 w-auto object-contain"
                />
                <span
                  class="text-primary-dark text-[7px] xs:text-[8px] sm:text-[10px] md:text-xs font-medium uppercase tracking-wider leading-tight"
                >
                  {{ badge.name }}
                </span>
              </div>
            </div>
          </div>

          <!-- Buttons -->
          <div
            class="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center animate-fade-in-up px-2"
            style="animation-delay: 0.3s"
          >
            <button
              @click="goToContact"
              class="bg-secondary text-primary-dark px-5 sm:px-6 md:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 text-sm sm:text-base w-full xs:w-auto max-w-xs shadow-lg hover:shadow-xl"
            >
              Diskusikan Ide Produk Anda →
            </button>
            <button
              @click="goToServices"
              class="bg-transparent border-2 border-white text-white px-5 sm:px-6 md:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all text-sm sm:text-base w-full xs:w-auto max-w-xs"
            >
              Lihat Layanan
            </button>
          </div>
        </div>
      </div>
      <!-- Scroll Indicator -->
      <div
        class="absolute bottom-6 sm:bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow cursor-pointer"
        @click="scrollDown"
      >
        <i class="fas fa-chevron-down text-white text-xl sm:text-2x1"></i>
      </div>
    </div>

    <!-- Problems Section -->
    <section ref="problemsSectionRef" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div
          class="text-center mb-12 transition-all duration-700"
          :class="problemsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Apa yang menghambat bisnis Anda?</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Pernahkah Anda <span class="text-primary">Mengalami Ini</span>?
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(problem, idx) in problems"
            :key="problem.title"
            class="group bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer transition-all duration-700"
            :class="problemsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: problemsVisible ? idx * 0.1 + 's' : '0s' }"
            @click="goToContact"
          >
            <div
              class="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary transition-all"
            >
              <i
                :class="[
                  problem.icon,
                  'text-2xl text-secondary group-hover:text-white transition-all',
                ]"
              ></i>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-2">{{ problem.title }}</h3>
            <p class="text-gray-600">{{ problem.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Solutions Section -->
    <section ref="solutionsSectionRef" class="py-20 bg-gradient-to-br from-primary to-primary-dark">
      <div class="container mx-auto px-4">
        <div
          class="text-center mb-12 transition-all duration-700"
          :class="solutionsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span class="text-white font-semibold text-sm uppercase tracking-wider"
            >Yang Kami Tawarkan</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-white mt-2">
            Solusi <span class="text-secondary">Lengkap</span> untuk Brand Anda
          </h2>
          <div class="w-20 h-1 bg-secondary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="(solution, idx) in solutions"
            :key="solution.title"
            class="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100 transition-all duration-700"
            :class="solutionsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: solutionsVisible ? idx * 0.15 + 's' : '0s' }"
          >
            <div class="flex items-start gap-4">
              <div
                class="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <i :class="[solution.icon, 'text-white text-2xl']"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">{{ solution.title }}</h3>
                <p class="text-gray-600">{{ solution.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Categories Carousel -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kategori Produk</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Yang <span class="text-primary">Bisa Kami Produksi</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
          <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
            Klik pada kategori untuk melihat detail lengkap
          </p>
        </div>

        <!-- Carousel Component -->
        <ProductCarousel :items="productCategories" :autoplay="true" @select="goToProducts" />
      </div>
    </section>

    <!-- Stats & Capabilities Section -->
    <section
      ref="statsSectionRef"
      class="py-20 bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden"
    >
      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Kapabilitas Produksi Kami</h2>
          <p class="text-white/80 max-w-2xl mx-auto">
            Didukung fasilitas modern dan tim profesional
          </p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <CounterAnimation
            v-for="stat in stats"
            :key="stat.label"
            :target-value="stat.number"
            :label="stat.label"
            :is-in-view="isStatsVisible"
            number-class="text-secondary"
            @click="goToContact"
          />
        </div>
      </div>
    </section>

    <!-- Facility Gallery -->
    <section ref="gallerySectionRef" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div
          class="text-center mb-12 transition-all duration-700"
          :class="galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Fasilitas Modern</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Proses Produksi <span class="text-primary">Kami</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
          <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
            Fasilitas produksi modern dengan standar kualitas tinggi
          </p>
        </div>

        <!-- Masonry Grid dengan dense -->
        <div class="masonry-grid">
          <div
            v-for="(img, idx) in extendedFacilityImages"
            :key="idx"
            class="masonry-item group overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-700"
            :class="[
              galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
              getMasonrySize(idx),
            ]"
            :style="{ transitionDelay: galleryVisible ? (idx % 5) * 0.08 + 's' : '0s' }"
          >
            <div class="relative w-full h-full">
              <img
                :src="img.src"
                :alt="img.alt"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <div
                class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <div
                  class="bg-white/20 backdrop-blur-sm rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300"
                >
                  <i class="fas fa-expand text-white text-xl"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial Section -->
    <section
      ref="testimonialSectionRef"
      class="py-20 bg-gradient-to-br from-primary to-primary-dark"
    >
      <div class="container mx-auto px-4">
        <div
          class="text-center mb-12 transition-all duration-700"
          :class="testimonialVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span class="text-white font-semibold text-sm uppercase tracking-wider">Testimonial</span>
          <h2 class="text-3xl sm:text-4xl font-bold text-white mt-2">
            Apa Kata <span class="text-secondary">Partner Kami</span>?
          </h2>
          <div class="w-20 h-1 bg-secondary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(testimonial, idx) in testimonials"
            :key="idx"
            class="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all transition-all duration-700"
            :class="testimonialVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: testimonialVisible ? idx * 0.15 + 's' : '0s' }"
          >
            <i class="fas fa-quote-left text-3xl text-secondary/30 mb-4"></i>
            <p class="text-gray-600 italic mb-4">{{ testimonial.text }}</p>
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-bold"
              >
                {{ testimonial.initials }}
              </div>
              <div>
                <h4 class="font-bold text-secondary">{{ testimonial.name }}</h4>
                <p class="text-sm text-gray-500">{{ testimonial.position }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Siap Membawa <span class="text-secondary">Brand Anda</span> ke Level Berikutnya?
          </h2>
          <p class="text-lg text-gray-600 mb-8">Diskusikan ide produk anda dengan tim ahli kami</p>
          <button
            @click="goToContact"
            class="bg-secondary text-primary-dark px-10 py-4 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 shadow-lg"
          >
            Hubungi Sekarang <i class="fas fa-arrow-right ml-2"></i>
          </button>
          <p class="text-sm text-gray-500 mt-4">*Respon dalam waktu 2x24 jam</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import abonImage from '@/assets/images/products/abon-protein.webp'
import frozenImage from '@/assets/images/products/frozen-fruit.webp'
import gulaArenCair from '@/assets/images/products/gula-aren-cair.webp'
import gulaArenCetak from '@/assets/images/products/gula-aren-cetak.webp'
import gulaArenSemut from '@/assets/images/products/gula-aren-semut.webp'
import gulaKelapaCair from '@/assets/images/products/gula-kelapa-cair.webp'
import gulaKelapaCetak from '@/assets/images/products/gula-kelapa-cetak.webp'
import gulaKelapaPowder from '@/assets/images/products/gula-kelapa-powder.webp'
import sweetenerImage from '@/assets/images/products/natural-sweetener.webp'
import peanutImage from '@/assets/images/products/roasted-peanut.webp'
import fillingImage from '@/assets/images/products/savory-filling.webp'
import CounterAnimation from '@/components/common/CounterAnimation.vue'
import ProductCarousel from '@/components/common/ProductCarousel.vue'
import { useIntersectionObserver } from '@/composables/useIntersectionObserver'
import { useRouter } from 'vue-router'

// Import gambar trust badges
import bpomImage from '@/assets/images/trust_badges/BPOM.webp'
import gmpImage from '@/assets/images/trust_badges/GMP.webp'
import haccpImage from '@/assets/images/trust_badges/HACCP.webp'
import nkvImage from '@/assets/images/trust_badges/NKV.webp'
import halalImage from '@/assets/images/trust_badges/Sertifikasi-Halal.webp'

// ===== IMPORT GAMBAR FACILITY (TAMBAHKAN INI) =====
import facility1 from '@/assets/images/facility/1.webp'
import facility2 from '@/assets/images/facility/2.webp'
import facility3 from '@/assets/images/facility/3.webp'
import facility4 from '@/assets/images/facility/4.webp'
import facility5 from '@/assets/images/facility/5.webp'
import facility6 from '@/assets/images/facility/6.webp'
import facility7 from '@/assets/images/facility/7.webp'

const router = useRouter()

// --- Intersection Observers untuk animasi scroll ---
const { isIntersecting: problemsVisible, targetRef: problemsSectionRef } = useIntersectionObserver({
  threshold: 0.2,
})
const { isIntersecting: solutionsVisible, targetRef: solutionsSectionRef } =
  useIntersectionObserver({ threshold: 0.2 })
const { isIntersecting: categoriesVisible, targetRef: categoriesSectionRef } =
  useIntersectionObserver({ threshold: 0.2 })
const { isIntersecting: galleryVisible, targetRef: gallerySectionRef } = useIntersectionObserver({
  threshold: 0.2,
})
const { isIntersecting: testimonialVisible, targetRef: testimonialSectionRef } =
  useIntersectionObserver({ threshold: 0.2 })
const { isIntersecting: isStatsVisible, targetRef: statsSectionRef } = useIntersectionObserver({
  threshold: 0.3,
})

// --- Data ---
const trustBadges = [
  {
    id: 1,
    name: 'Terdaftar BPOM',
    image: bpomImage,
  },
  {
    id: 2,
    name: 'GMP Standard',
    image: gmpImage,
  },
  {
    id: 3,
    name: 'HACCP Certified',
    image: haccpImage,
  },
  {
    id: 4,
    name: 'Sertifikasi Halal',
    image: halalImage,
  },
  {
    id: 5,
    name: 'NKV Certified',
    image: nkvImage,
  },
]

const problems = [
  {
    icon: 'fas fa-chart-line',
    title: 'Skala Produksi',
    description: 'Permintaan naik tapi kapasitas terbatas?',
  },
  {
    icon: 'fas fa-flask',
    title: 'R&D Terbatas',
    description: 'Mau produk unik tapi tim belum siap?',
  },
  {
    icon: 'fas fa-file-alt',
    title: 'Perizinan Ribet',
    description: 'Pusing dengan BPOM, Halal, dan legalitas?',
  },
  { icon: 'fas fa-clock', title: 'Time to Market', description: 'Proses produksi terlalu lama?' },
]

const solutions = [
  {
    icon: 'fas fa-industry',
    title: 'End-to-End Manufacturing',
    description: 'Dari pengembangan resep hingga produksi siap jual',
  },
  {
    icon: 'fas fa-flask',
    title: 'Custom Recipe Development',
    description: 'Tim R&D siap mengembangkan produk sesuai selera pasar Anda',
  },
  {
    icon: 'fas fa-file-signature',
    title: 'Urusan Legal Kami Bantu',
    description: 'Pendampingan perizinan, sertifikasi halal, & BPOM MD',
  },
  {
    icon: 'fas fa-chart-line',
    title: 'Fleksibel & Scalable',
    description: 'MOQ rendah untuk start, siap scale up saat pesanan membesar',
  },
]

const productCategories = [
  {
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Protein',
    description: 'Olahan daging premium berkualitas',
    image: abonImage,
  },
  {
    icon: 'fas fa-snowflake',
    title: 'Frozen Fruit',
    description: 'Buah beku segar siap olah',
    image: frozenImage,
  },
  {
    icon: 'fas fa-apple-alt',
    title: 'Savory Filling',
    description: 'Isian gurih untuk bakery',
    image: fillingImage,
  },
  {
    icon: 'fas fa-leaf',
    title: 'Natural Sweetener',
    description: 'Gula aren & kelapa asli',
    image: sweetenerImage,
  },
  {
    icon: 'fas fa-seedling',
    title: 'Roasted Peanut',
    description: 'Kacang sangrai berkualitas',
    image: peanutImage,
  },
  {
    icon: 'fas fa-candy-cane',
    title: 'Gula Aren Semut',
    description: 'Pilihan gula alami untuk berbagai kebutuhan',
    image: gulaArenSemut, // bisa diganti dengan gambar lain sesuai kategori
  },
  {
    icon: 'fas fa-candy-cane',
    title: 'Gula Aren Cair',
    description: 'Pilihan gula alami untuk berbagai kebutuhan',
    image: gulaArenCair, // bisa diganti dengan gambar lain sesuai kategori
  },
  {
    icon: 'fas fa-candy-cane',
    title: 'Gula Aren Cetak',
    description: 'Pilihan gula alami untuk berbagai kebutuhan',
    image: gulaArenCetak, // bisa diganti dengan gambar lain sesuai kategori
  },
  {
    icon: 'fas fa-candy-cane',
    title: 'Gula Kelapa Cair',
    description: 'Pilihan gula alami untuk berbagai kebutuhan',
    image: gulaKelapaCair, // bisa diganti dengan gambar lain sesuai kategori
  },
  {
    icon: 'fas fa-candy-cane',
    title: 'Gula Kelapa Cetak',
    description: 'Pilihan gula alami untuk berbagai kebutuhan',
    image: gulaKelapaCetak, // bisa diganti dengan gambar lain sesuai kategori
  },
  {
    icon: 'fas fa-candy-cane',
    title: 'Gula Kelapa Powder',
    description: 'Pilihan gula alami untuk berbagai kebutuhan',
    image: gulaKelapaPowder, // bisa diganti dengan gambar lain sesuai kategori
  },
]

const stats = [
  { number: '1+', label: 'Ton/hari' },
  { number: '12', label: 'Bulan shelf life' },
  { number: '4', label: 'Sertifikasi' },
  { number: '100+', label: 'Brand dipercaya' },
]

const testimonials = [
  {
    initials: 'R',
    name: 'Rina (Owner Bakery)',
    position: 'Jakarta',
    text: 'SJI membantu kami mengembangkan filling yang sangat cocok dengan selera pelanggan. Prosesnya profesional dan hasilnya konsisten.',
  },
  {
    initials: 'A',
    name: 'Andi (Founder)',
    position: 'Bandung',
    text: 'Pendampingan perizinan dari SJI sangat membantu. Produk kami cepat masuk pasar dengan sertifikasi lengkap.',
  },
  {
    initials: 'S',
    name: 'Sarah (Brand Owner)',
    position: 'Surabaya',
    text: 'Kualitas produk SJI sangat terjaga. Partner yang kami percaya untuk produksi massal.',
  },
]

// ===== FACILITY IMAGES =====
const baseFacilityImages = [
  { src: facility1, alt: 'Fasilitas Produksi 1' },
  { src: facility2, alt: 'Fasilitas Produksi 2' },
  { src: facility3, alt: 'Fasilitas Produksi 3' },
  { src: facility4, alt: 'Fasilitas Produksi 4' },
  { src: facility5, alt: 'Fasilitas Produksi 5' },
  { src: facility6, alt: 'Fasilitas Produksi 6' },
  { src: facility7, alt: 'Fasilitas Produksi 7' },
]

// tapi 11 sudah cukup karena ada 1 item large yang memakan 2x2)
const extendedFacilityImages = [
  ...baseFacilityImages,
  // Tambahkan beberapa duplikat untuk mengisi ruang
  { src: facility1, alt: 'Fasilitas Produksi 1' },
  { src: facility3, alt: 'Fasilitas Produksi 3' },
  { src: facility5, alt: 'Fasilitas Produksi 5' },
  { src: facility2, alt: 'Fasilitas Produksi 2' },
]

// ===== MASONRY GRID HELPER =====
const getMasonrySize = (index) => {
  // Pola ukuran yang bervariasi seperti Pinterest
  const patterns = [
    'large', // 2x2 - gambar utama
    'tall', // 1x2 - tinggi
    'wide', // 2x1 - lebar
    'small', // 1x1 - kecil
    'tall', // 1x2 - tinggi
    'wide', // 2x1 - lebar
    'large', // 2x2 - gambar utama
  ]
  return patterns[index % patterns.length]
}

// --- Fungsi Navigasi ---
const goToContact = () => router.push('/contact')
const goToServices = () => router.push('/services')
const goToProducts = () => router.push('/products')
const scrollDown = () => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })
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
    grid-auto-flow: row; /* matikan dense agar urutan rapi */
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
