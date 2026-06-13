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
        <div class="max-w-4xl mx-auto text-center text-white">
          <!-- Badge dengan animasi fade-in-up -->
          <div
            class="inline-block px-4 py-1 bg-white/20 rounded-full text-sm mb-4 backdrop-blur-sm animate-fade-in-up"
          >
            <i class="fas fa-check-circle mr-2"></i> Indonesia's Trusted Food Partner
          </div>
          <!-- Title dengan animasi fade-in-up (delay 0.1s) -->
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up" style="animation-delay: 0.1s">
            Rahasia Sukses <span class="text-yellow-300">100+ Brand</span> Makanan Lokal?
          </h1>
          <!-- Subtitle dengan animasi fade-in-up (delay 0.2s) -->
          <p class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up" style="animation-delay: 0.2s">
            Mereka tidak memulai dari pabrik besar. Mereka memulai dari ide, dan kami yang
            mewujudkannya.
          </p>
          <!-- Buttons dengan animasi fade-in-up (delay 0.3s) -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style="animation-delay: 0.3s">
            <button
              @click="goToContact"
              class="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Konsultasi Gratis →
            </button>
            <button
              @click="goToServices"
              class="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all"
            >
              Lihat Layanan
            </button>
          </div>
        </div>
      </div>
      <!-- Scroll Indicator dengan animasi bounce -->
      <div
        class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow cursor-pointer"
        @click="scrollDown"
      >
        <i class="fas fa-chevron-down text-white text-2xl"></i>
      </div>
    </div>

    <!-- Trust Badges -->
    <section class="py-8 bg-gray-50 border-b border-gray-200">
      <div class="container mx-auto px-4">
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          <div
            v-for="badge in trustBadges"
            :key="badge"
            class="flex items-center gap-2 text-gray-600 animate-fade-in-up"
          >
            <i class="fas fa-check-circle text-green-500"></i>
            <span class="text-sm font-medium">{{ badge }}</span>
          </div>
        </div>
      </div>
    </section>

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
              class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-all"
            >
              <i
                :class="[
                  problem.icon,
                  'text-2xl text-primary group-hover:text-white transition-all',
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
    <section ref="solutionsSectionRef" class="py-20">
      <div class="container mx-auto px-4">
        <div
          class="text-center mb-12 transition-all duration-700"
          :class="solutionsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Yang Kami Tawarkan</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Solusi <span class="text-primary">Lengkap</span> untuk Brand Anda
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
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
                class="w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center flex-shrink-0"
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
            @click="goToContact"
          />
        </div>
      </div>
    </section>

    <!-- Facility Gallery -->
    <section ref="gallerySectionRef" class="py-20">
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
            Didukung teknologi modern dan tim profesional
          </p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="(img, idx) in facilityImages"
            :key="img.alt"
            class="group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all transition-all duration-700"
            :class="galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: galleryVisible ? idx * 0.1 + 's' : '0s' }"
          >
            <img
              :src="img.src"
              :alt="img.alt"
              class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div class="p-3 bg-white text-center">
              <p class="text-sm font-medium text-gray-700">{{ img.caption }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial Section -->
    <section ref="testimonialSectionRef" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div
          class="text-center mb-12 transition-all duration-700"
          :class="testimonialVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Testimonial</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Apa Kata <span class="text-primary">Partner Kami</span>?
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(testimonial, idx) in testimonials"
            :key="idx"
            class="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all transition-all duration-700"
            :class="testimonialVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: testimonialVisible ? idx * 0.15 + 's' : '0s' }"
          >
            <i class="fas fa-quote-left text-3xl text-primary/20 mb-4"></i>
            <p class="text-gray-600 italic mb-4">{{ testimonial.text }}</p>
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-white font-bold"
              >
                {{ testimonial.initials }}
              </div>
              <div>
                <h4 class="font-bold text-gray-800">{{ testimonial.name }}</h4>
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
            Siap Membawa <span class="text-primary">Brand Anda</span> ke Level Berikutnya?
          </h2>
          <p class="text-lg text-gray-600 mb-8">Konsultasi gratis dengan tim ahli kami</p>
          <button
            @click="goToContact"
            class="bg-primary text-white px-10 py-4 rounded-lg font-semibold hover:bg-primary-dark transition-all transform hover:scale-105 shadow-lg"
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
import sweetenerImage from '@/assets/images/products/natural-sweetener.webp'
import peanutImage from '@/assets/images/products/roasted-peanut.webp'
import fillingImage from '@/assets/images/products/savory-filling.webp'
import CounterAnimation from '@/components/common/CounterAnimation.vue'
import ProductCarousel from '@/components/common/ProductCarousel.vue'
import { useIntersectionObserver } from '@/composables/useIntersectionObserver'
import { useRouter } from 'vue-router'

// Import gambar facility lokal (.webp)
import machineImage from '@/assets/images/facility/machine.webp'
import qualityControlImage from '@/assets/images/facility/quality-control.webp'
import productionRoomImage from '@/assets/images/facility/production-room.webp'
import packagingImage from '@/assets/images/facility/packaging.webp'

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
const trustBadges = ['Terdaftar BPOM', 'Sertifikasi Halal', 'HACCP Certified', 'GMP Standard']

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
    text: 'SMI membantu kami mengembangkan filling yang sangat cocok dengan selera pelanggan. Prosesnya profesional dan hasilnya konsisten.',
  },
  {
    initials: 'A',
    name: 'Andi (Founder)',
    position: 'Bandung',
    text: 'Pendampingan perizinan dari SMI sangat membantu. Produk kami cepat masuk pasar dengan sertifikasi lengkap.',
  },
  {
    initials: 'S',
    name: 'Sarah (Brand Owner)',
    position: 'Surabaya',
    text: 'Kualitas produk SMI sangat terjaga. Partner yang kami percaya untuk produksi massal.',
  },
]

// Facility Images - Menggunakan gambar lokal .webp
const facilityImages = [
  {
    src: machineImage,
    alt: 'Mesin Produksi Modern',
    caption: 'Mesin Modern',
  },
  {
    src: qualityControlImage,
    alt: 'Quality Control Laboratorium',
    caption: 'Quality Control',
  },
  {
    src: productionRoomImage,
    alt: 'Ruang Produksi Steril',
    caption: 'Ruang Steril',
  },
  {
    src: packagingImage,
    alt: 'Packaging Modern',
    caption: 'Packaging Modern',
  },
]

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
</style>
