<template>
  <div>
    <!-- Hero Section -->
    <div
      class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden"
    >
      <br />
      <div class="container mx-auto text-center relative z-10">
        <!-- Badge - Konsisten dengan HomeView -->
        <div
          class="inline-block px-3 sm:px-4 py-1 bg-white/10 border border-white/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up"
        >
          <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
          <span class="text-white">Heritage Since 1980</span>
        </div>
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Perjalanan <span class="text-secondary">Kami</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.2s"
        >
          Dari Warisan Keluarga Menuju Solusi Pangan Modern
        </p>
      </div>
    </div>

    <!-- Trust Badges Section - Konsisten dengan HomeView -->
    <section class="py-8 bg-gradient-to-br from-primary/5 to-gray-50 border-b border-gray-200">
      <div class="container mx-auto px-4">
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          <div
            v-for="badge in trustBadges"
            :key="badge.id"
            class="flex flex-col items-center gap-1"
          >
            <img :src="badge.image" :alt="badge.name" class="h-12 md:h-14 w-auto object-contain" />
            <span class="text-xs font-medium text-gray-600">{{ badge.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="container mx-auto px-4 py-16 sm:py-20">
      <!-- Infographic Image Full Display -->
      <div
        ref="infographicRef"
        class="max-w-6xl mx-auto bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-700 overflow-hidden mb-12"
        :class="infographicVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <div class="p-6 sm:p-8">
          <h2 class="text-2xl sm:text-3xl font-heading font-bold text-primary mb-4 text-center">
            Timeline Perjalanan SJI
          </h2>
          <div class="relative rounded-lg overflow-hidden shadow-md">
            <img
              :src="journeyImage"
              alt="Perjalanan PT Suryamas Jaya Internasional 1980-2023"
              class="w-full h-auto object-contain cursor-pointer hover:scale-105 transition-transform duration-500"
              @click="openModal"
            />
            <div
              class="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm"
            >
              <i class="fas fa-search-plus mr-1"></i> Klik untuk perbesar
            </div>
          </div>
        </div>
      </div>

      <!-- Company Description -->
      <div
        ref="companyDescRef"
        class="max-w-4xl mx-auto bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-700 p-6 sm:p-8 mb-12"
        :class="companyDescVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        :style="{ transitionDelay: '0.1s' }"
      >
        <div class="flex items-center gap-3 mb-6">
          <img src="/logo.svg" alt="Logo" class="h-12 w-12 object-contain" />
          <h2 class="text-2xl font-heading font-bold text-primary">
            PT Suryamas Jaya Internasional
          </h2>
        </div>
        <p class="text-gray-700 leading-relaxed mb-4">
          PT Suryamas Jaya Internasional (SJI) merupakan perusahaan pengolahan pangan Indonesia yang
          berkembang dari pengalaman panjang keluarga di industri makanan sejak tahun 1980.
        </p>
        <p class="text-gray-700 leading-relaxed mb-4">
          Perjalanan tersebut dimulai dari industri pengolahan abon di Boyolali, Jawa Tengah, daerah
          yang dikenal sebagai salah satu sentra peternakan sapi terbesar di Indonesia.
        </p>
        <p class="text-gray-700 leading-relaxed">
          Hari ini, SJI hadir sebagai partner manufaktur pangan yang fleksibel, adaptif, dan
          berorientasi pada pertumbuhan jangka panjang bersama para mitra bisnis.
        </p>
      </div>

      <!-- Key Milestones -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Milestone</span>
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Perjalanan <span class="text-primary">Bisnis Kami</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="milestonesTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="(milestone, idx) in milestones"
            :key="milestone.year"
            :ref="(el) => (milestoneRefs[idx] = el)"
            class="group bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 duration-700"
            :class="
              milestoneVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            "
            :style="{ transitionDelay: idx * 0.1 + 's' }"
          >
            <div class="flex items-start gap-4">
              <div
                class="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-secondary transition-all"
              >
                <span
                  class="text-xl font-heading font-bold text-secondary group-hover:text-white transition-all"
                  >{{ milestone.year }}</span
                >
              </div>
              <div>
                <h4 class="font-heading font-bold text-gray-800 mb-2">{{ milestone.title }}</h4>
                <p class="text-gray-600 text-sm">{{ milestone.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Capabilities Grid -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kapabilitas</span
          >
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Kapabilitas <span class="text-primary">Modern SJI</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="capabilitiesTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(cap, idx) in capabilities"
            :key="cap.title"
            :ref="(el) => (capabilityRefs[idx] = el)"
            class="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 text-center group duration-700"
            :class="
              capabilityVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            "
            :style="{ transitionDelay: idx * 0.1 + 's' }"
          >
            <div
              class="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary transition-all"
            >
              <i
                :class="[cap.icon, 'text-2xl text-secondary group-hover:text-white transition-all']"
              ></i>
            </div>
            <h3 class="font-heading font-bold text-gray-800 mb-2">{{ cap.title }}</h3>
            <p class="text-sm text-gray-500">{{ cap.description }}</p>
          </div>
        </div>
      </div>

      <!-- Vision & Mission -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Visi & Misi</span
          >
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Arah <span class="text-primary">Perusahaan</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="visionTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            ref="visionRef"
            class="group bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-700"
            :class="visionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
          >
            <div
              class="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-secondary transition-all"
            >
              <i
                class="fas fa-eye text-2xl text-secondary group-hover:text-white transition-all"
              ></i>
            </div>
            <h4 class="text-xl font-heading font-bold text-secondary mb-3">Visi</h4>
            <p class="text-gray-700">
              Menjadi mitra manufaktur pangan terpercaya yang mendukung pertumbuhan brand-brand
              Indonesia.
            </p>
          </div>
          <div
            ref="missionRef"
            class="group bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-700"
            :class="missionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: '0.1s' }"
          >
            <div
              class="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-secondary transition-all"
            >
              <i
                class="fas fa-bullseye text-2xl text-secondary group-hover:text-white transition-all"
              ></i>
            </div>
            <h4 class="text-xl font-heading font-bold text-secondary mb-3">Misi</h4>
            <ul class="text-gray-700 space-y-2">
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                <span>Solusi manufaktur fleksibel & adaptif</span>
              </li>
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                <span>Standar kualitas & keamanan pangan tertinggi</span>
              </li>
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                <span>Kemitraan jangka panjang saling menguntungkan</span>
              </li>
              <li class="flex items-start gap-2">
                <i class="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                <span>Inovasi sesuai kebutuhan pasar Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Certifications -->
      <div
        ref="certificationRef"
        class="max-w-6xl mx-auto bg-gradient-to-br from-primary to-primary-dark rounded-xl p-8 text-center transition-all duration-700"
        :class="certificationVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <h3 class="text-2xl font-heading font-bold text-white mb-6">
          Sertifikasi & Komitmen Kualitas
        </h3>
        <div class="flex flex-wrap gap-3 justify-center">
          <span
            v-for="cert in certifications"
            :key="cert"
            class="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm hover:bg-white/30 transition-all"
          >
            <i class="fas fa-certificate mr-1 text-secondary"></i> {{ cert }}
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
          class="absolute -top-12 right-0 text-white text-2xl hover:text-gray-300 transition-colors"
        >
          <i class="fas fa-times"></i>
        </button>
        <img
          :src="journeyImage"
          alt="Perjalanan SJI Full Size"
          class="w-full h-auto rounded-lg shadow-2xl"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import journeyImage from '@/assets/images/perjalanan-kami.webp'
import bpomImage from '@/assets/images/trust_badges/BPOM.webp'
import gmpImage from '@/assets/images/trust_badges/GMP.webp'
import haccpImage from '@/assets/images/trust_badges/HACCP.webp'
import nkvImage from '@/assets/images/trust_badges/NKV.webp'
import halalImage from '@/assets/images/trust_badges/Sertifikasi-Halal.webp'
import { onMounted, ref } from 'vue'

const modalOpen = ref(false)

// Refs untuk animasi scroll
const infographicRef = ref(null)
const companyDescRef = ref(null)
const milestoneRefs = ref([])
const capabilityRefs = ref([])
const visionRef = ref(null)
const missionRef = ref(null)
const certificationRef = ref(null)

// State untuk animasi
const infographicVisible = ref(false)
const companyDescVisible = ref(false)
const milestoneVisible = ref([])
const capabilityVisible = ref([])
const visionVisible = ref(false)
const missionVisible = ref(false)
const certificationVisible = ref(false)

// Title line states
const milestonesTitleVisible = ref(false)
const capabilitiesTitleVisible = ref(false)
const visionTitleVisible = ref(false)

const openModal = () => {
  modalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  modalOpen.value = false
  document.body.style.overflow = ''
}

const trustBadges = [
  { id: 1, name: 'Terdaftar BPOM', image: bpomImage },
  { id: 2, name: 'GMP Standard', image: gmpImage },
  { id: 3, name: 'HACCP Certified', image: haccpImage },
  { id: 4, name: 'Sertifikasi Halal', image: halalImage },
  { id: 5, name: 'NKV Certified', image: nkvImage },
]
const certifications = ['HACCP', 'HALAL', 'BPOM MD', 'GMP', 'NKV']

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

// Setup Intersection Observers
onMounted(() => {
  milestoneVisible.value = new Array(milestones.length).fill(false)
  capabilityVisible.value = new Array(capabilities.length).fill(false)

  const infographicObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) infographicVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (infographicRef.value) infographicObserver.observe(infographicRef.value)

  const companyDescObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) companyDescVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (companyDescRef.value) companyDescObserver.observe(companyDescRef.value)

  const milestonesTitleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) milestonesTitleVisible.value = true
      })
    },
    { threshold: 0.5 },
  )
  const milestonesTitleEl = document.querySelector('.milestones-title')
  if (milestonesTitleEl) milestonesTitleObserver.observe(milestonesTitleEl)

  const capabilitiesTitleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) capabilitiesTitleVisible.value = true
      })
    },
    { threshold: 0.5 },
  )
  const capabilitiesTitleEl = document.querySelector('.capabilities-title')
  if (capabilitiesTitleEl) capabilitiesTitleObserver.observe(capabilitiesTitleEl)

  const visionTitleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visionTitleVisible.value = true
      })
    },
    { threshold: 0.5 },
  )
  const visionTitleEl = document.querySelector('.vision-title')
  if (visionTitleEl) visionTitleObserver.observe(visionTitleEl)

  const milestoneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = milestoneRefs.value.findIndex((ref) => ref === entry.target)
        if (index !== -1 && entry.isIntersecting) milestoneVisible.value[index] = true
      })
    },
    { threshold: 0.3 },
  )
  milestoneRefs.value.forEach((ref) => ref && milestoneObserver.observe(ref))

  const capabilityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = capabilityRefs.value.findIndex((ref) => ref === entry.target)
        if (index !== -1 && entry.isIntersecting) capabilityVisible.value[index] = true
      })
    },
    { threshold: 0.3 },
  )
  capabilityRefs.value.forEach((ref) => ref && capabilityObserver.observe(ref))

  const visionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visionVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (visionRef.value) visionObserver.observe(visionRef.value)

  const missionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) missionVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (missionRef.value) missionObserver.observe(missionRef.value)

  const certificationObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) certificationVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (certificationRef.value) certificationObserver.observe(certificationRef.value)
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

/* Transition untuk scroll animation */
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
</style>
