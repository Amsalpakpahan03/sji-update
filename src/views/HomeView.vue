<template>
  <div>
    <!-- Hero Section with Background Image -->
    <div
      class="relative min-h-screen flex items-center bg-cover bg-center bg-fixed"
      style="
        background-image: url('https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=1600');
      "
    >
      <div class="absolute inset-0 bg-gradient-to-br from-primary/95 to-primary-dark/95"></div>
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="max-w-4xl mx-auto text-center text-white">
          <div
            class="inline-block px-4 py-1 bg-white/20 rounded-full text-sm mb-4 backdrop-blur-sm"
          >
            <i class="fas fa-check-circle mr-2"></i> Indonesia's Trusted Food Partner
          </div>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up">
            Rahasia Sukses <span class="text-yellow-300">100+ Brand</span> Makanan Lokal?
          </h1>
          <p
            class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
            style="animation-delay: 0.1s"
          >
            Mereka tidak memulai dari pabrik besar. Mereka memulai dari ide, dan kami yang
            mewujudkannya.
          </p>
          <div
            class="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style="animation-delay: 0.2s"
          >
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

      <!-- Scroll Indicator -->
      <div
        class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
        @click="scrollDown"
      >
        <i class="fas fa-chevron-down text-white text-2xl"></i>
      </div>
    </div>

    <!-- Trust Badges Section (Social Proof) -->
    <section class="py-8 bg-gray-50 border-b border-gray-200">
      <div class="container mx-auto px-4">
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          <div
            v-for="badge in trustBadges"
            :key="badge"
            class="flex items-center gap-2 text-gray-600"
          >
            <i class="fas fa-check-circle text-green-500"></i>
            <span class="text-sm font-medium">{{ badge }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Problems Section (Curiosity Gap) -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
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
            v-for="problem in problems"
            :key="problem.title"
            class="group bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer"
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
            <div class="mt-4 opacity-0 group-hover:opacity-100 transition-all">
              <span class="text-primary text-sm font-semibold">Klik untuk solusi →</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Solutions Section dengan Gambar -->
    <section class="py-20">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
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
            v-for="(solution, index) in solutions"
            :key="solution.title"
            class="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100"
            :class="{ 'md:col-span-2 lg:col-span-1': true }"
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

    <!-- Expertise Section dengan Hover Effect -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Keahlian Kami</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Apa yang <span class="text-primary">Bisa Kami Produksi</span>?
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in expertise"
            :key="item.title"
            class="group relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all cursor-pointer"
            @click="goToProducts"
          >
            <div
              class="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-all"
            ></div>
            <i
              :class="[
                item.icon,
                'text-4xl text-primary mb-4 group-hover:scale-110 transition-all inline-block',
              ]"
            ></i>
            <h3 class="text-lg font-bold text-gray-800 mb-2">{{ item.title }}</h3>
            <p class="text-gray-600 text-sm">{{ item.description }}</p>
            <div class="mt-4 flex items-center gap-2 text-primary text-sm font-semibold">
              <span>Pelajari lebih lanjut</span>
              <i class="fas fa-arrow-right group-hover:translate-x-1 transition-all"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats & Capabilities Section dengan Counter Animation -->
    <section ref="statsSectionRef" class="py-20 bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
      </div>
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

    <!-- Testimonial Section (Social Proof) -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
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
            v-for="(testimonial, index) in testimonials"
            :key="index"
            class="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all"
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
            Hubungi Sekarang
            <i class="fas fa-arrow-right ml-2"></i>
          </button>
          <p class="text-sm text-gray-500 mt-4">*Respon dalam waktu 2x24 jam</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useIntersectionObserver } from '@/composables/useIntersectionObserver'
import CounterAnimation from '@/components/common/CounterAnimation.vue'

const router = useRouter()

// Intersection Observer untuk stats section
const { isIntersecting: isStatsVisible, targetRef: statsSectionRef } = useIntersectionObserver({ threshold: 0.3 })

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

const expertise = [
  {
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Olahan Protein',
    description: 'Abon sapi, ayam, custom flavor, savory filling',
  },
  {
    icon: 'fas fa-snowflake',
    title: 'Frozen Fruit',
    description: 'Frozen banana, processed fruit, custom preparation',
  },
  {
    icon: 'fas fa-apple-alt',
    title: 'Savory Filling',
    description: 'Filling bakery, snack, frozen food, ready-to-use',
  },
  {
    icon: 'fas fa-leaf',
    title: 'Natural Sweetener',
    description: 'Gula aren, gula kelapa premium alami',
  },
  {
    icon: 'fas fa-seedling',
    title: 'Roasted Peanut',
    description: 'Kacang sangrai & pengolahan custom',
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
  animation: fadeInUp 0.6s ease-out;
}
</style>
