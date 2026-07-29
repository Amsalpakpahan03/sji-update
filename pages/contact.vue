<template>
  <div>
    <!-- Hero Section -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden">
      <br />
      <div class="container mx-auto text-center relative z-10">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s">
          Hubungi <span class="text-secondary">Kami</span>
        </h1>
        <p class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up" style="animation-delay: 0.2s">
          Konsultasikan kebutuhan produk Anda dengan tim ahli kami
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-12 sm:py-20">
      <div
        class="max-w-6xl mx-auto bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-700 p-4 sm:p-8 lg:p-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
          <!-- Contact Info -->
          <div ref="contactInfoRef" class="transition-all duration-700"
            :class="contactInfoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
            <div class="flex items-center gap-3 mb-6">
              <img src="/logo.svg" alt="Logo" class="h-10 w-10 sm:h-12 sm:w-12 object-contain" />
              <h2 class="text-xl sm:text-2xl font-heading font-bold text-primary">
                PT Suryamas Jaya Internasional
              </h2>
            </div>

            <div class="space-y-3 sm:space-y-4">
              <div v-for="(info, idx) in contactInfo" :key="info.label"
                class="flex items-start gap-3 p-3 sm:p-4 bg-primary/5 rounded-lg hover:bg-secondary/10 transition-all duration-300 group"
                :style="{ transitionDelay: idx * 0.05 + 's' }">
                <div
                  class="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-secondary transition-all">
                  <i :class="[
                    info.icon,
                    'text-primary group-hover:text-white transition-all text-xs sm:text-sm',
                  ]"></i>
                </div>
                <div>
                  <strong class="text-gray-800 text-sm sm:text-base">{{ info.label }}</strong>
                  <p class="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">{{ info.value }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div ref="contactFormRef" class="transition-all duration-700"
            :class="contactFormVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: '0.1s' }">
            <h2 class="text-xl sm:text-2xl font-heading font-bold text-primary mb-6">Kirim Pesan</h2>
            <form @submit.prevent="submitForm" class="space-y-4">
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Nama Lengkap *</label>
                <input type="text" v-model="form.name" required
                  class="w-full px-4 py-3 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 text-base" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Email *</label>
                <input type="email" v-model="form.email" required
                  class="w-full px-4 py-3 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 text-base" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Perusahaan</label>
                <input type="text" v-model="form.company"
                  class="w-full px-4 py-3 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 text-base" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">No. Telepon</label>
                <input type="tel" v-model="form.phone"
                  class="w-full px-4 py-3 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 text-base" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-2 text-sm">Pesan *</label>
                <textarea v-model="form.message" rows="5" required
                  class="w-full px-4 py-3 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 resize-none text-base"></textarea>
              </div>
              <button type="submit"
                class="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all transform hover:scale-105 shadow-md hover:shadow-lg text-base">
                Kirim Pesan
                <i class="fas fa-arrow-right ml-2"></i>
              </button>
            </form>
          </div>
        </div>

        <!-- ===== PETA LOKASI ===== -->
        <div ref="mapContainer"
          class="w-full h-64 sm:h-80 rounded-lg overflow-hidden shadow-md mt-8 border border-gray-200">
        </div>

        <!-- WhatsApp CTA -->
        <div ref="whatsappRef" class="text-center pt-6 border-t border-gray-200 transition-all duration-700"
          :class="whatsappVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
          :style="{ transitionDelay: '0.2s' }">
          <p class="text-gray-600 mb-4 text-sm">Butuh respon cepat? Chat langsung via WhatsApp</p>
          <a :href="whatsappLink" target="_blank"
            class="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-md hover:shadow-lg w-full sm:w-auto text-sm sm:text-base">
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
import { nextTick, onMounted, ref } from 'vue'

// ===== SEO META =====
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

// ===== STATE =====
const form = ref({
  name: '',
  email: '',
  company: '',
  phone: '',
  message: '',
})

const contactInfoRef = ref(null)
const contactFormRef = ref(null)
const whatsappRef = ref(null)
const mapContainer = ref(null)

const contactInfoVisible = ref(false)
const contactFormVisible = ref(false)
const whatsappVisible = ref(false)

// ===== WHATSAPP =====
const phoneNumber = '6281617632007'
const waMessage = encodeURIComponent(
  'Halo SJI, saya tertarik dengan layanan OEM/Private Label. Mohon informasinya. Terima kasih.',
)
const whatsappLink = `https://wa.me/${phoneNumber}?text=${waMessage}`

// ===== KIRIM PESAN → GMAIL =====
const submitForm = () => {
  const { name, email, company, phone, message } = form.value
  const to = 'info@suryamasinternasional.com'
  const subject = `Pesan dari ${name} - SJI Contact`
  const body = `
Nama: ${name}
Email: ${email}
Perusahaan: ${company}
Telepon: ${phone}
Pesan: ${message}
  `.trim()

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(to)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`

  window.open(gmailUrl, '_blank')
  form.value = { name: '', email: '', company: '', phone: '', message: '' }
}

// ===== LIFECYCLE =====
onMounted(async () => {
  // --- Intersection Observers ---
  const infoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) contactInfoVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (contactInfoRef.value) infoObserver.observe(contactInfoRef.value)

  const formObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) contactFormVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (contactFormRef.value) formObserver.observe(contactFormRef.value)

  const waObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) whatsappVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (whatsappRef.value) waObserver.observe(whatsappRef.value)

  // --- Inisialisasi Leaflet ---
  await nextTick()
  if (!mapContainer.value || typeof window === 'undefined') return

  try {
    const L = (await import('leaflet')).default

    const lat = -7.372045
    const lng = 108.6002892

    const map = L.map(mapContainer.value, {
      attributionControl: false,
    }).setView([lat, lng], 17)

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '',
    }).addTo(map)

    const icon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      shadowSize: [41, 41],
    })

    L.marker([lat, lng], { icon })
      .addTo(map)
      .bindPopup(`
      <strong>PT Suryamas Jaya Internasional</strong><br>
      Jl. Ir. Purnomo Sidi, Pataruman, Kec. Langensari,<br>
      Kota Banjar, Jawa Barat 46335<br>
      <a href="https://maps.app.goo.gl/U3XfHQd45H3Bmry6A"
         target="_blank"
         style="display:inline-block;margin-top:8px;background:#1a73e8;color:white;padding:8px 16px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:14px;">
        <i class="fas fa-map-marker-alt" style="margin-right:6px;"></i> Buka di Google Maps
      </a>
    `)
      .openPopup()

    // PENTING: Pindahkan kontrol zoom ke kanan bawah agar tidak menutupi popup
    map.zoomControl.setPosition('bottomright')

    setTimeout(() => map.invalidateSize(), 300)
  } catch (error) {
    console.error('Gagal memuat peta:', error)
  }
})
</script>

<style scoped>
/* Animasi */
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

/* Mobile first - pastikan input minimal 16px untuk mencegah zoom iOS */
input,
textarea,
button {
  font-size: 16px;
}

/* Perbaikan untuk layar sangat kecil */
@media (max-width: 480px) {
  .container {
    padding-left: 12px;
    padding-right: 12px;
  }
}
</style>

<!-- ===== CSS GLOBAL UNTUK LEAFLET ===== -->
<style>
@import 'leaflet/dist/leaflet.css';
@import '@/assets/styles/leaflet-custom.css';
</style>
