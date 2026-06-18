<template>
  <div>
    <!-- Hero Section -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4">
      <br />
      <div class="container mx-auto text-center">
        <div
          class="inline-block px-3 sm:px-4 py-1 bg-secondary/20 border border-secondary/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up"
        >
          <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i> Get In Touch
        </div>
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Hubungi <span class="text-yellow-300">Kami</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.2s"
        >
          Konsultasikan kebutuhan produk Anda dengan tim ahli kami
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-12">
      <div class="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6 sm:p-8 lg:p-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <!-- Contact Info -->
          <div
            ref="contactInfoRef"
            class="transition-all duration-700"
            :class="contactInfoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
          >
            <div class="flex items-center gap-3 mb-6">
              <i class="fas fa-industry text-2xl text-primary"></i>
              <h2 class="text-2xl font-bold text-primary">PT Suryamas Jaya Internasional</h2>
            </div>

            <div class="space-y-4">
              <div
                v-for="(info, idx) in contactInfo"
                :key="info.label"
                class="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:shadow-md transition-all"
                :style="{ transitionDelay: idx * 0.05 + 's' }"
              >
                <i :class="[info.icon, 'text-primary text-xl mt-1']"></i>
                <div>
                  <strong>{{ info.label }}</strong>
                  <p class="text-gray-700">{{ info.value }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div
            ref="contactFormRef"
            class="transition-all duration-700"
            :class="contactFormVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: '0.1s' }"
          >
            <h2 class="text-2xl font-bold text-primary mb-6">Kirim Pesan</h2>
            <form @submit.prevent="submitForm" class="space-y-4">
              <div>
                <label class="block text-gray-700 font-medium mb-2">Nama Lengkap *</label>
                <input
                  type="text"
                  v-model="form.name"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all focus:border-primary"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2">Email *</label>
                <input
                  type="email"
                  v-model="form.email"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all focus:border-primary"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2">Perusahaan</label>
                <input
                  type="text"
                  v-model="form.company"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all focus:border-primary"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2">No. Telepon</label>
                <input
                  type="tel"
                  v-model="form.phone"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all focus:border-primary"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2">Pesan *</label>
                <textarea
                  v-model="form.message"
                  rows="5"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all focus:border-primary"
                ></textarea>
              </div>
              <button
                type="submit"
                class="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all transform hover:scale-105"
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>

        <!-- WhatsApp CTA -->
        <div
          ref="whatsappRef"
          class="text-center pt-6 border-t border-gray-200 transition-all duration-700"
          :class="whatsappVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
          :style="{ transitionDelay: '0.2s' }"
        >
          <p class="text-gray-700 mb-4">Butuh respon cepat? Chat langsung via WhatsApp</p>
          <a
            :href="whatsappLink"
            target="_blank"
            class="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            <i class="fab fa-whatsapp text-xl"></i>
            Chat via WhatsApp
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  company: '',
  phone: '',
  message: '',
})

// Refs untuk animasi scroll
const contactInfoRef = ref(null)
const contactFormRef = ref(null)
const whatsappRef = ref(null)

// State untuk animasi
const contactInfoVisible = ref(false)
const contactFormVisible = ref(false)
const whatsappVisible = ref(false)

const contactInfo = [
  {
    icon: 'fas fa-map-marker-alt',
    label: 'Alamat',
    value:
      'Jl. Raya Ir. Purnomo Sidi, RT/RW 005/004, Lingkar Bojongsari Bojong Kantong, Kota Banjar, Jawa Barat, Indonesia',
  },
  { icon: 'fas fa-phone', label: 'Phone', value: '081310000442' },
  { icon: 'fas fa-envelope', label: 'Email', value: 'info@suryamasinternasional.com' },
  { icon: 'fas fa-globe', label: 'Website', value: 'suryamasinternasional.com' },
  // { icon: 'fab fa-instagram', label: 'Social Media', value: '@SJIfoodpartner' },
]

const phoneNumber = '6281617632007'
const message = encodeURIComponent(
  'Halo SJI, saya tertarik dengan layanan OEM/Private Label. Mohon informasinya. Terima kasih.',
)
const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`

const submitForm = () => {
  console.log('Form submitted:', form.value)
  alert('Terima kasih! Pesan Anda akan segera kami respon.')
  form.value = { name: '', email: '', company: '', phone: '', message: '' }
}

// Setup Intersection Observers untuk animasi scroll
onMounted(() => {
  // Observer untuk contact info
  const contactInfoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) contactInfoVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (contactInfoRef.value) contactInfoObserver.observe(contactInfoRef.value)

  // Observer untuk contact form
  const contactFormObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) contactFormVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (contactFormRef.value) contactFormObserver.observe(contactFormRef.value)

  // Observer untuk whatsapp CTA
  const whatsappObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) whatsappVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (whatsappRef.value) whatsappObserver.observe(whatsappRef.value)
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

/* Hover effect untuk form input */
input:focus,
textarea:focus {
  box-shadow: 0 0 0 2px rgba(26, 95, 122, 0.2);
}
</style>
