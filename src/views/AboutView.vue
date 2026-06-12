<template>
  <div>
    <!-- Hero Section - Sama dengan HomeView -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4">
      <br />
      <div class="container mx-auto text-center">
        <div class="inline-block px-4 py-1 bg-white/20 rounded-full text-sm mb-4 backdrop-blur-sm">
          <i class="fas fa-history mr-2"></i> Heritage Since 1980
        </div>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up">
          Perjalanan <span class="text-yellow-300">Kami</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Dari Warisan Keluarga Menuju Solusi Pangan Modern
        </p>
      </div>
    </div>

    <!-- Trust Badges Section -->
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

    <div class="container mx-auto px-4 py-12">
      <!-- Infographic Image Full Display -->
      <div class="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden mb-12">
        <div class="p-6 sm:p-8">
          <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4 text-center">
            Timeline Perjalanan SMI
          </h2>
          <div class="relative rounded-lg overflow-hidden shadow-md">
            <img
              :src="journeyImage"
              alt="Perjalanan PT Suryamas Jaya Internasional 1980-2023"
              class="w-full h-auto object-contain cursor-pointer hover:scale-105 transition-transform duration-500"
              @click="openModal"
            />
            <div
              class="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm"
            >
              <i class="fas fa-search-plus mr-1"></i> Klik untuk perbesar
            </div>
          </div>
        </div>
      </div>

      <!-- Company Description -->
      <div class="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 sm:p-8 mb-12">
        <div class="flex items-center gap-3 mb-6">
          <i class="fas fa-industry text-2xl text-primary"></i>
          <h2 class="text-2xl font-bold text-primary">PT Suryamas Jaya Internasional</h2>
        </div>
        <p class="text-gray-700 leading-relaxed mb-4">
          PT Suryamas Jaya Internasional (SMI) merupakan perusahaan pengolahan pangan Indonesia yang
          berkembang dari pengalaman panjang keluarga di industri makanan sejak tahun 1980.
        </p>
        <p class="text-gray-700 leading-relaxed mb-4">
          Perjalanan tersebut dimulai dari industri pengolahan abon di Boyolali, Jawa Tengah —
          daerah yang dikenal sebagai salah satu sentra peternakan sapi terbesar di Indonesia.
        </p>
        <p class="text-gray-700 leading-relaxed">
          Hari ini, SMI hadir sebagai partner manufaktur pangan yang fleksibel, adaptif, dan
          berorientasi pada pertumbuhan jangka panjang bersama para mitra bisnis.
        </p>
      </div>

      <!-- Key Milestones - Style sama dengan Expertise di HomeView -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Milestone</span>
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Perjalanan <span class="text-primary">Bisnis Kami</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="milestone in milestones"
            :key="milestone.year"
            class="group bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-2"
          >
            <div class="flex items-start gap-4">
              <div
                class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-all"
              >
                <span
                  class="text-xl font-bold text-primary group-hover:text-white transition-all"
                  >{{ milestone.year }}</span
                >
              </div>
              <div>
                <h4 class="font-bold text-gray-800 mb-2">{{ milestone.title }}</h4>
                <p class="text-gray-600 text-sm">{{ milestone.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Capabilities Grid - Style sama dengan Solutions di HomeView -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kapabilitas</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Kapabilitas <span class="text-primary">Modern SMI</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="cap in capabilities"
            :key="cap.title"
            class="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 text-center group"
          >
            <div
              class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-all"
            >
              <i
                :class="[cap.icon, 'text-2xl text-primary group-hover:text-white transition-all']"
              ></i>
            </div>
            <h3 class="font-bold text-gray-800 mb-2">{{ cap.title }}</h3>
            <p class="text-sm text-gray-500">{{ cap.description }}</p>
          </div>
        </div>
      </div>

      <!-- Vision & Mission - Style sama dengan Problems di HomeView -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Visi & Misi</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Arah <span class="text-primary">Perusahaan</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="group bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all">
            <div
              class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-all"
            >
              <i class="fas fa-eye text-2xl text-primary group-hover:text-white transition-all"></i>
            </div>
            <h4 class="text-xl font-bold text-primary mb-3">Visi</h4>
            <p class="text-gray-700">
              Menjadi mitra manufaktur pangan terpercaya yang mendukung pertumbuhan brand-brand
              Indonesia.
            </p>
          </div>
          <div class="group bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all">
            <div
              class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-all"
            >
              <i
                class="fas fa-bullseye text-2xl text-primary group-hover:text-white transition-all"
              ></i>
            </div>
            <h4 class="text-xl font-bold text-primary mb-3">Misi</h4>
            <ul class="text-gray-700 space-y-2">
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-primary mt-1 text-sm"></i>
                <span>Solusi manufaktur fleksibel & adaptif</span>
              </li>
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-primary mt-1 text-sm"></i>
                <span>Standar kualitas & keamanan pangan tertinggi</span>
              </li>
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-primary mt-1 text-sm"></i>
                <span>Kemitraan jangka panjang saling menguntungkan</span>
              </li>
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-primary mt-1 text-sm"></i>
                <span>Inovasi sesuai kebutuhan pasar Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Certifications - Style sama dengan Stats di HomeView -->
      <div
        class="max-w-6xl mx-auto bg-gradient-to-br from-primary to-primary-dark rounded-xl p-8 text-center"
      >
        <h3 class="text-2xl font-bold text-white mb-6">Sertifikasi & Komitmen Kualitas</h3>
        <div class="flex flex-wrap gap-3 justify-center">
          <span class="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm">
            <i class="fas fa-certificate mr-1"></i> HACCP
          </span>
          <span class="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm">
            <i class="fas fa-certificate mr-1"></i> HALAL
          </span>
          <span class="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm">
            <i class="fas fa-certificate mr-1"></i> BPOM MD
          </span>
          <span class="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm">
            <i class="fas fa-certificate mr-1"></i> GMP
          </span>
        </div>
      </div>
    </div>

    <!-- Modal for full size image -->
    <div
      v-if="modalOpen"
      class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      @click="closeModal"
    >
      <div class="relative max-w-5xl w-full" @click.stop>
        <button
          @click="closeModal"
          class="absolute -top-12 right-0 text-white text-2xl hover:text-gray-300"
        >
          <i class="fas fa-times"></i>
        </button>
        <img
          :src="journeyImage"
          alt="Perjalanan SMI Full Size"
          class="w-full h-auto rounded-lg shadow-2xl"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import journeyImage from '@/assets/images/perjalanan-kami.webp'
import { ref } from 'vue'

const modalOpen = ref(false)

const openModal = () => {
  modalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  modalOpen.value = false
  document.body.style.overflow = ''
}

const trustBadges = ['Terdaftar BPOM', 'Sertifikasi Halal', 'HACCP Certified', 'GMP Standard']

const milestones = [
  {
    year: '1980',
    title: 'Heritage Roots in Boyolali',
    description:
      'Memulai bisnis keluarga sebagai pengolahan abon di sentra peternakan sapi terbesar Indonesia.',
  },
  {
    year: '2013',
    title: 'Expansion into Industrial Bakery',
    description: 'Memasok komponen frozen fruit ke jaringan bakery nasional.',
  },
  {
    year: '2015',
    title: 'Establishing the Banjar Facility',
    description: 'Mendirikan pusat produksi baru di Jawa Barat untuk mendukung kemitraan nasional.',
  },
  {
    year: '2023',
    title: 'Modernised Production Hub',
    description: 'Ekspansi fasilitas produksi seluas 1 hektar untuk abon dan savory filling.',
  },
]

const capabilities = [
  { icon: 'fas fa-industry', title: '1-Hectare Facility', description: 'Modern Production Hub' },
  { icon: 'fas fa-cogs', title: 'OEM Manufacturing', description: 'End-to-end solutions' },
  { icon: 'fas fa-chart-line', title: 'Multi-Sector Reach', description: 'Bakery, HORECA, Retail' },
  {
    icon: 'fas fa-certificate',
    title: 'Certified Quality',
    description: 'HACCP, Halal, BPOM, GMP',
  },
]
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
