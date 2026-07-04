<template>
  <div>
    <!-- Hero Section - Konsisten dengan HomeView & AboutView -->
    <div
      class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden"
    >
      <br />
      <div class="container mx-auto text-center relative z-10">
        <!-- Badge - Konsisten -->
        <div
          class="inline-block px-3 sm:px-4 py-1 bg-white/10 border border-white/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up"
        >
          <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
          <span class="text-white">Get In Touch</span>
        </div>
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Hubungi <span class="text-secondary">Kami</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.2s"
        >
          Konsultasikan kebutuhan produk Anda dengan tim ahli kami
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-16 sm:py-20">
      <div
        class="max-w-6xl mx-auto bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-700 p-6 sm:p-8 lg:p-10"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <!-- Contact Info -->
          <div
            ref="contactInfoRef"
            class="transition-all duration-700"
            :class="contactInfoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
          >
            <div class="flex items-center gap-3 mb-6">
              <img src="/logo.svg" alt="Logo" class="h-12 w-12 object-contain" />
              <h2 class="text-2xl font-heading font-bold text-primary">
                PT Suryamas Jaya Internasional
              </h2>
            </div>

            <div class="space-y-4">
              <div
                v-for="(info, idx) in contactInfo"
                :key="info.label"
                class="flex items-start gap-3 p-4 bg-primary/5 rounded-lg hover:bg-secondary/10 transition-all duration-300 group"
                :style="{ transitionDelay: idx * 0.05 + 's' }"
              >
                <div
                  class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-secondary transition-all"
                >
                  <i
                    :class="[
                      info.icon,
                      'text-primary group-hover:text-white transition-all text-sm',
                    ]"
                  ></i>
                </div>
                <div>
                  <strong class="text-gray-800">{{ info.label }}</strong>
                  <p class="text-gray-600 text-sm leading-relaxed">{{ info.value }}</p>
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
            <h2 class="text-2xl font-heading font-bold text-primary mb-6">Kirim Pesan</h2>
            <form @submit.prevent="submitForm" class="space-y-4">
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Nama Lengkap *</label>
                <input
                  type="text"
                  v-model="form.name"
                  required
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Email *</label>
                <input
                  type="email"
                  v-model="form.email"
                  required
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Perusahaan</label>
                <input
                  type="text"
                  v-model="form.company"
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">No. Telepon</label>
                <input
                  type="tel"
                  v-model="form.phone"
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Pesan *</label>
                <textarea
                  v-model="form.message"
                  rows="5"
                  required
                  class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                class="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                Kirim Pesan
                <i class="fas fa-arrow-right ml-2"></i>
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
          <p class="text-gray-600 mb-4 text-sm">Butuh respon cepat? Chat langsung via WhatsApp</p>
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
import { useCustomSeoMeta } from '@/composables/useCustomSeoMeta'
import { contactInfo } from '@/data/contactInfo.js'
import { onMounted, ref } from 'vue'

// ===== SEO META TAGS =====

useCustomSeoMeta({
  title: 'Hubungi SJI - OEM/Private Label Food Manufacture',
  description:
    'Hubungi SJI untuk konsultasi OEM/Private Label. Alamat, telepon, email, dan WhatsApp tersedia untuk diskusi produk makanan Anda.',
  keywords: 'kontak SJI, alamat SJI, telepon SJI, WhatsApp SJI, konsultasi OEM, private label',
  ogTitle: 'Hubungi SJI - Konsultasi OEM/Private Label',
  ogDescription:
    'Hubungi SJI untuk konsultasi OEM/Private Label. Alamat, telepon, email, dan WhatsApp tersedia.',
  ogImage: 'https://www.sjayatama.com/og-contact.jpg',
  canonical: 'https://www.sjayatama.com/contact',
})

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

// Setup Intersection Observers
onMounted(() => {
  const contactInfoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) contactInfoVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (contactInfoRef.value) contactInfoObserver.observe(contactInfoRef.value)

  const contactFormObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) contactFormVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (contactFormRef.value) contactFormObserver.observe(contactFormRef.value)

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

input:focus,
textarea:focus {
  outline: none;
}
</style>
