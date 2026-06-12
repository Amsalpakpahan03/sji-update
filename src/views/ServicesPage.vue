<template>
  <div>
    <!-- Hero Section -->
    <div class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4">
      <br />
      <div class="container mx-auto text-center">
        <div class="inline-block px-4 py-1 bg-white/20 rounded-full text-sm mb-4 backdrop-blur-sm">
          <i class="fas fa-cogs mr-2"></i> What We Offer
        </div>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up">
          Layanan <span class="text-yellow-300">OEM & Private Label</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Solusi lengkap untuk brand Anda dari awal hingga siap jual
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-12">
      <!-- Intro Section -->
      <div class="max-w-4xl mx-auto bg-blue-50 border-l-4 border-primary p-6 rounded-lg mb-12">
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

      <!-- Services Grid - Style sama dengan Solutions di HomeView -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Layanan Kami</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Yang <span class="text-primary">Kami Tawarkan</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="service in services"
            :key="service.title"
            class="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100"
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

      <!-- Collaboration Steps - Style sama dengan Expertise di HomeView -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Proses Kerja</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Tahapan <span class="text-primary">Kolaborasi</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="group relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 text-center"
          >
            <div
              class="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-all"
            ></div>
            <div
              class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 group-hover:scale-110 transition-all"
            >
              {{ index + 1 }}
            </div>
            <h3 class="font-semibold text-gray-800">{{ step }}</h3>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="max-w-4xl mx-auto text-center">
        <div class="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-10 text-white">
          <h3 class="text-2xl font-bold mb-4">Siap Memulai?</h3>
          <p class="mb-6 opacity-90">Konsultasikan kebutuhan produk Anda dengan tim ahli kami</p>
          <button
            @click="goToContact"
            class="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            Konsultasi Gratis →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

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
