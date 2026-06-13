<template>
  <div>
    <!-- Hero Section -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4">
      <br />
      <div class="container mx-auto text-center">
        <div
          class="inline-block px-4 py-1 bg-white/20 rounded-full text-sm mb-4 backdrop-blur-sm animate-fade-in-up"
        >
          <i class="fas fa-cogs mr-2"></i> What We Offer
        </div>
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Layanan <span class="text-yellow-300">OEM & Private Label</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.2s"
        >
          Solusi lengkap untuk brand Anda dari awal hingga siap jual
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-12">
      <!-- Intro Section -->
      <div
        ref="introRef"
        class="max-w-4xl mx-auto bg-blue-50 border-l-4 border-primary p-6 rounded-lg mb-12 transition-all duration-700"
        :class="introVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <p class="text-gray-700 leading-relaxed mb-3">
          SMI membantu berbagai brand dan pelaku usaha mengembangkan produk mereka melalui layanan
          OEM dan private label yang fleksibel dan kolaboratif.
        </p>
        <p class="text-gray-700 leading-relaxed">
          Kami memahami bahwa membangun sebuah produk tidak hanya berhenti pada proses produksi.
          Karena itu, kami juga memberikan pendampingan untuk membantu partner mempersiapkan produk
          agar lebih siap masuk ke pasar.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Layanan Kami</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Yang <span class="text-primary">Kami Tawarkan</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="servicesTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="(service, idx) in services"
            :key="service.title"
            :ref="(el) => (serviceRefs[idx] = el)"
            class="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100 transition-all duration-700"
            :class="serviceVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: idx * 0.15 + 's' }"
          >
            <div class="flex items-start gap-4">
              <div
                class="w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <i :class="[service.icon, 'text-white text-2xl']"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">{{ service.title }}</h3>
                <ul class="space-y-2">
                  <li
                    v-for="item in service.items"
                    :key="item"
                    class="text-gray-600 flex items-center gap-2"
                  >
                    <i class="fas fa-check-circle text-primary text-sm"></i>
                    {{ item }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Collaboration Steps -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Proses Kerja</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Tahapan <span class="text-primary">Kolaborasi</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="stepsTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(step, idx) in steps"
            :key="idx"
            :ref="(el) => (stepRefs[idx] = el)"
            class="group relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 text-center transition-all duration-700"
            :class="stepVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: idx * 0.08 + 's' }"
          >
            <div
              class="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-all"
            ></div>
            <div
              class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 group-hover:scale-110 transition-all"
            >
              {{ idx + 1 }}
            </div>
            <h3 class="font-semibold text-gray-800">{{ step }}</h3>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div
        ref="ctaRef"
        class="max-w-4xl mx-auto text-center transition-all duration-700"
        :class="ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        :style="{ transitionDelay: '0.2s' }"
      >
        <div class="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-10 text-white">
          <h3 class="text-2xl font-bold mb-4">Siap Memulai?</h3>
          <p class="mb-6 opacity-90">Konsultasikan kebutuhan produk Anda dengan tim ahli kami</p>
          <button
            @click="goToContact"
            class="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            Konsultasi Gratis →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Refs untuk animasi scroll
const introRef = ref(null)
const serviceRefs = ref([])
const stepRefs = ref([])
const ctaRef = ref(null)

// State untuk animasi
const introVisible = ref(false)
const serviceVisible = ref([])
const stepVisible = ref([])
const ctaVisible = ref(false)

// Title line states
const servicesTitleVisible = ref(false)
const stepsTitleVisible = ref(false)

const services = [
  {
    icon: 'fas fa-industry',
    title: 'Layanan Manufaktur',
    items: [
      'OEM Manufacturing',
      'Private Label Production',
      'Custom Recipe Development',
      'Product Customization',
      'Packaging Support',
      'Scale-Up Production',
      'Quality Control & Standardization',
    ],
  },
  {
    icon: 'fas fa-handshake',
    title: 'Pendampingan Legal',
    items: [
      'Konsultasi Nama Brand',
      'Pendampingan Perizinan Produk',
      'Pendampingan Sertifikasi Halal',
      'Pendampingan BPOM MD',
    ],
  },
]

const steps = [
  'Diskusi kebutuhan produk',
  'Pengembangan produk & penyesuaian rasa',
  'Sampling & evaluasi',
  'Persiapan produksi',
  'Produksi & quality control',
  'Pengiriman produk',
]

const goToContact = () => router.push('/contact')

// Setup Intersection Observers untuk animasi scroll
onMounted(() => {
  // Set initial arrays
  serviceVisible.value = new Array(services.length).fill(false)
  stepVisible.value = new Array(steps.length).fill(false)

  // Observer untuk services title
  const servicesTitleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) servicesTitleVisible.value = true
      })
    },
    { threshold: 0.5 },
  )
  const servicesTitleEl = document.querySelector('.services-title')
  if (servicesTitleEl) servicesTitleObserver.observe(servicesTitleEl)

  // Observer untuk steps title
  const stepsTitleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) stepsTitleVisible.value = true
      })
    },
    { threshold: 0.5 },
  )
  const stepsTitleEl = document.querySelector('.steps-title')
  if (stepsTitleEl) stepsTitleObserver.observe(stepsTitleEl)

  // Observer untuk intro section
  const introObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) introVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (introRef.value) introObserver.observe(introRef.value)

  // Observer untuk service cards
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

  // Observer untuk step cards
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

  // Observer untuk CTA section
  const ctaObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) ctaVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (ctaRef.value) ctaObserver.observe(ctaRef.value)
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
