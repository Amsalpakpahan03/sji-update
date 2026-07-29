<template>
  <div>
    <!-- Hero Section -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden">
      <br />
      <div class="container mx-auto text-center relative z-10">
        <!-- <div
          class="inline-block px-3 sm:px-4 py-1 bg-white/10 border border-white/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up">
          <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
          <span class="text-white">Heritage Since 1980</span>
        </div> -->
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s">
          Perjalanan <span class="text-secondary">Kami</span>
        </h1>
        <p class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up" style="animation-delay: 0.2s">
          Dari Warisan Keluarga Menuju Solusi Pangan Modern
        </p>
      </div>
    </div>

    <!-- Trust Badges Section -->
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

    <div class="container mx-auto px-4 py-16 sm:py-20">
      <!-- Infographic Image -->
      <div ref="infographicRef"
        class="max-w-6xl mx-auto bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-700 overflow-hidden mb-12"
        :class="infographicVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
        <div class="p-6 sm:p-8">
          <h2 class="text-2xl sm:text-3xl font-heading font-bold text-primary mb-4 text-center">
            Timeline Perjalanan SJI
          </h2>
          <div class="relative rounded-lg overflow-hidden shadow-md">
            <img :src="journeyImage" alt="Perjalanan PT Suryamas Jaya Internasional 1980-2023"
              class="w-full h-auto object-contain cursor-pointer hover:scale-105 transition-transform duration-500"
              @click="openModal" />
            <div
              class="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
              <i class="fas fa-search-plus mr-1"></i> Klik untuk perbesar
            </div>
          </div>
        </div>
      </div>

      <!-- ===== Company Description ===== -->
      <div ref="companyDescRef"
        class="max-w-4xl mx-auto bg-white border-l-4 border-primary rounded-r-xl shadow-md hover:shadow-xl transition-all duration-700 p-6 sm:p-8 mb-12"
        :class="companyDescVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        :style="{ transitionDelay: '0.1s' }">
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

      <!-- ===== Key Milestones ===== -->
      <div class="max-w-3xl mx-auto mb-12">
        <div class="text-center mb-8">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Milestone</span>
          <h2 class="text-2xl sm:text-3xl font-heading font-bold text-gray-800 mt-2">
            Perjalanan <span class="text-primary">Bisnis Kami</span>
          </h2>
          <div class="w-16 h-0.5 bg-primary mx-auto mt-3"></div>
        </div>

        <div class="space-y-3">
          <div v-for="(milestone, idx) in milestones" :key="idx"
            class="flex items-start gap-3 sm:gap-4 bg-primary/5 p-3 rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-primary/20">
            <div
              class="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center">
              <span class="text-base sm:text-lg font-heading font-bold text-white">{{ milestone.year }}</span>
            </div>
            <div>
              <h4 class="font-heading font-bold text-gray-800 text-xs sm:text-sm">{{ milestone.title }}</h4>
              <p class="text-gray-600 text-[10px] sm:text-xs leading-relaxed">{{ milestone.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== Capabilities - Card Persegi Background Primary ===== -->
      <div class="max-w-4xl mx-auto mb-12">
        <div class="text-center mb-10">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Kapabilitas</span>
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Kapabilitas <span class="text-primary">Modern SJI</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="capabilitiesTitleVisible ? 'w-20' : 'w-0'"></div>
        </div>

        <!-- Fallback jika data kosong -->
        <div v-if="!capabilities || capabilities.length === 0" class="text-center py-10">
          <i class="fas fa-spinner fa-spin text-2xl text-primary"></i>
          <p class="text-gray-500 mt-2">Memuat data...</p>
        </div>

        <!-- Grid: 2 kolom mobile, 2 kolom tablet, 4 kolom desktop -->
        <div v-else class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div v-for="(cap, idx) in capabilities" :key="cap.title" :ref="(el) => (capabilityRefs[idx] = el)"
            class="group bg-primary rounded-xl shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            :class="[
              activeCapability === idx ? 'ring-2 ring-secondary shadow-xl scale-[1.02]' : '',
              capabilityVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
            ]" :style="{ transitionDelay: (idx % 4) * 0.05 + 's' }">
            <div class="aspect-square flex flex-col items-center justify-center p-4 text-center">
              <!-- Ikon besar -->
              <div
                class="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 mb-3"
                :class="activeCapability === idx ? 'bg-white/20' : ''">
                <i :class="[
                  cap.icon,
                  'text-2xl text-white group-hover:text-secondary transition-all duration-300',
                  activeCapability === idx ? 'text-secondary' : '',
                ]"></i>
              </div>
              <!-- Judul -->
              <h4 class="font-heading font-semibold text-white text-sm group-hover:text-secondary transition-colors"
                :class="activeCapability === idx ? 'text-secondary' : ''">
                {{ cap.title }}
              </h4>
              <!-- Deskripsi -->
              <p class="text-white/70 text-xs mt-1 leading-relaxed">
                {{ cap.description }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== Vision & Mission ===== -->
      <div class="max-w-4xl mx-auto mb-12">
        <div class="text-center mb-8">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Visi & Misi</span>
          <h2 class="text-2xl sm:text-3xl font-heading font-bold text-gray-800 mt-2">
            Arah <span class="text-primary">Perusahaan</span>
          </h2>
          <div class="w-16 h-0.5 bg-primary mx-auto mt-3"></div>
        </div>

        <div class="flex flex-col md:flex-row gap-4">
          <!-- Visi -->
          <div class="flex-1 bg-primary/5 rounded-xl p-4 border border-primary/10">
            <div class="flex items-center gap-2 mb-1">
              <i class="fas fa-eye text-primary text-sm"></i>
              <h4 class="font-heading font-bold text-primary text-sm uppercase tracking-wider">
                Visi
              </h4>
            </div>
            <p class="text-gray-700 text-sm leading-relaxed">
              Menjadi mitra manufaktur pangan terpercaya yang mendukung pertumbuhan brand-brand
              Indonesia.
            </p>
          </div>

          <!-- Misi -->
          <div class="flex-1 bg-primary/5 rounded-xl p-4 border border-primary/10">
            <div class="flex items-center gap-2 mb-1">
              <i class="fas fa-bullseye text-primary text-sm"></i>
              <h4 class="font-heading font-bold text-primary text-sm uppercase tracking-wider">
                Misi
              </h4>
            </div>
            <ul class="text-gray-700 text-sm space-y-1">
              <li class="flex items-start gap-1.5">
                <i class="fas fa-check-circle text-primary text-xs mt-0.5"></i>
                <span>Solusi manufaktur fleksibel & adaptif</span>
              </li>
              <li class="flex items-start gap-1.5">
                <i class="fas fa-check-circle text-primary text-xs mt-0.5"></i>
                <span>Standar kualitas & keamanan pangan tertinggi</span>
              </li>
              <li class="flex items-start gap-1.5">
                <i class="fas fa-check-circle text-primary text-xs mt-0.5"></i>
                <span>Kemitraan jangka panjang saling menguntungkan</span>
              </li>
              <li class="flex items-start gap-1.5">
                <i class="fas fa-check-circle text-primary text-xs mt-0.5"></i>
                <span>Inovasi sesuai kebutuhan pasar Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- ===== Certifications ===== -->
      <div ref="certificationRef"
        class="max-w-6xl mx-auto bg-gradient-to-br from-primary to-primary-dark rounded-xl p-4 sm:p-8">
        <h3 class="text-xl sm:text-2xl font-heading font-bold text-white mb-2 text-center">
          Sertifikasi & Komitmen Kualitas
        </h3>
        <p class="text-white/70 text-center mb-6 text-xs sm:text-sm">
          Diakui secara nasional dan internasional
        </p>

        <!-- Grid kartu sertifikat -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div v-for="cert in certificationsWithImage" :key="cert.id"
            class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col cursor-pointer max-w-xs mx-auto w-full"
            @click="openCertModal(cert)">
            <!-- Gambar sertifikat dengan aspect ratio square -->
            <div class="aspect-square w-full bg-gray-100">
              <img :src="cert.image" :alt="cert.name" class="w-full h-full object-cover" loading="lazy" />
            </div>
            <!-- Informasi -->
            <div class="p-3 text-center flex-1 flex flex-col justify-center">
              <h4 class="font-heading font-bold text-primary text-xs sm:text-sm">{{ cert.name }}</h4>
              <p class="text-gray-600 text-[10px] sm:text-xs">{{ cert.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== MODAL UNTUK JOURNEY ===== -->
    <div v-if="modalOpen" class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      @click="closeModal">
      <div class="relative max-w-5xl w-full" @click.stop>
        <button @click="closeModal"
          class="absolute -top-12 right-0 text-white text-2xl hover:text-gray-300 transition-colors">
          <i class="fas fa-times"></i>
        </button>
        <img :src="journeyImage" alt="Perjalanan SJI Full Size" class="w-full h-auto rounded-lg shadow-2xl" />
      </div>
    </div>

    <!-- ===== MODAL SERTIFIKAT ===== -->
    <div v-if="certModalOpen" class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      @click="closeCertModal">
      <div class="relative max-w-4xl w-full" @click.stop>
        <button @click="closeCertModal"
          class="absolute top-2 right-2 md:-top-12 md:right-0 text-white text-2xl hover:text-gray-300 transition-colors z-10 bg-black/50 md:bg-transparent p-2 md:p-0 rounded-full md:rounded-none">
          <i class="fas fa-times"></i>
        </button>
        <div class="bg-white rounded-lg overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <!-- Gambar - di atas pada mobile, di kiri pada desktop -->
          <div class="md:w-2/3 bg-gray-100 flex items-center justify-center p-2 sm:p-4">
            <img :src="selectedCert?.image" :alt="selectedCert?.name"
              class="w-full h-auto max-h-[50vh] md:max-h-[70vh] object-contain rounded" />
          </div>
          <!-- Informasi - di bawah pada mobile, di kanan pada desktop -->
          <div class="md:w-1/3 p-4 sm:p-6 flex flex-col justify-center bg-white">
            <h3 class="text-xl sm:text-2xl font-heading font-bold text-primary mb-2">
              {{ selectedCert?.name }}
            </h3>
            <p class="text-gray-600 text-sm leading-relaxed">
              {{ selectedCert?.description }}
            </p>
            <div class="mt-4 pt-4 border-t border-gray-200">
              <span class="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                Sertifikasi Resmi
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import journeyImage from '@/assets/images/perjalanan-kami.webp'
import { computed, onMounted, onUnmounted, ref } from 'vue'

import { useCustomSeoMeta } from '@/composables/useCustomSeoMeta'
import { capabilities } from '@/data/capabilities.js'
import { certifications } from '@/data/certifications.js'
import { milestones } from '@/data/milestones.js'
import { trustBadges } from '@/data/trustBadges.js'

// ===== SEO META TAGS =====
useCustomSeoMeta({
  title: 'Tentang Kami - SJI Food Manufacture | Sejak 1980',
  description:
    'PT Suryamas Jaya Internasional (SJI) - Perusahaan pengolahan pangan dengan sejarah sejak 1980, menyediakan solusi OEM/Private Label berkualitas untuk brand Indonesia.',
  keywords:
    'tentang SJI, sejarah SJI, perusahaan pangan, OEM Indonesia, private label, food manufacture',
  ogTitle: 'Tentang Kami - SJI Food Manufacture | Heritage Since 1980',
  ogDescription:
    'PT Suryamas Jaya Internasional (SJI) - Perusahaan pengolahan pangan dengan sejarah sejak 1980, menyediakan solusi OEM/Private Label berkualitas.',
  ogImage: 'https://www.suryamasjayainternasional.com/perjalanan-kami.webp',
  canonical: 'https://www.suryamasjayainternasional.com/about',
})

// ===== STATE UNTUK MODAL JOURNEY =====
const modalOpen = ref(false)

// ===== STATE UNTUK MODAL SERTIFIKAT =====
const certModalOpen = ref(false)
const selectedCert = ref(null)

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

// ===== ACTIVE CAPABILITY FOR AUTO-ROTATE =====
const activeCapability = ref(0)
let autoRotateInterval = null

const startAutoRotate = () => {
  if (autoRotateInterval) clearInterval(autoRotateInterval)
  autoRotateInterval = setInterval(() => {
    activeCapability.value = (activeCapability.value + 1) % capabilities.length
  }, 3000)
}

// ===== COMPUTED =====
const certificationsWithImage = computed(() =>
  certifications.filter(cert => cert.image !== null)
)

// ===== FUNGSI MODAL JOURNEY =====
const openModal = () => {
  modalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  modalOpen.value = false
  document.body.style.overflow = ''
}

// ===== FUNGSI MODAL SERTIFIKAT =====
const openCertModal = (cert) => {
  selectedCert.value = cert
  certModalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeCertModal = () => {
  certModalOpen.value = false
  selectedCert.value = null
  document.body.style.overflow = ''
}

// ===== INTERSECTION OBSERVERS =====
onMounted(() => {
  if (!capabilities || capabilities.length === 0) {
    console.warn('Capabilities data is empty!')
    return
  }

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

  // ===== START AUTO-ROTATE =====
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
