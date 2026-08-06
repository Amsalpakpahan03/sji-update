<template>
  <footer class="bg-gray-900 text-white pt-12 pb-6">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        <!-- Kolom 1: Brand -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <img src="/logo.svg" alt="Logo" class="h-12 w-12 object-contain" />
            <h3 class="text-xl font-bold">PT Suryamas Jaya Internasional</h3>
          </div>
          <p class="text-gray-400 mb-2">Crafted Through Experience</p>
          <p class="text-gray-400">OEM • Private Label • Food Manufacturing</p>
        </div>

        <!-- Kolom 2: Kontak -->
        <div>
          <h4 class="font-bold text-lg mb-4 text-primary">Kontak</h4>
          <div class="space-y-2 text-gray-400">
            <p><i class="fas fa-phone mr-2"></i><a href="tel:+6281310000442">(0265) 560 3532</a></p>
            <p><i class="fa-solid fa-mobile-screen-button mr-2"></i> <a href="tel:+6281310000442">0813-1000-0442</a></p>
            <p><i class="fas fa-envelope mr-2"></i> suryamasjayainternasional@gmail.com</p>
            <p>
              <i class="fas fa-map-marker-alt mr-2"></i> Jl. Raya Ir. Purnomo Sidi, RT/RW 005/004,
              Lingkar Bojongsari Bojong Kantong, Kota Banjar, Jawa Barat, Indonesia
            </p>
          </div>
        </div>

        <!-- Kolom 3: Sertifikasi dengan bentuk mengikuti logo -->
        <div>
          <h4 class="font-bold text-lg mb-4 text-primary">Sertifikasi</h4>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div v-for="badge in trustBadges" :key="badge.id" class="flex flex-col items-center justify-center">
              <!-- Container dengan background putih, sudut melengkung, dan padding -->
              <div
                class="bg-white rounded-md shadow-sm p-1.5 flex items-center justify-center min-h-[3.5rem] min-w-[3.5rem]">
                <img v-if="badge.image" :src="badge.image" :alt="badge.name"
                  class="h-12 w-auto max-w-full object-contain" loading="lazy" />
                <span v-else class="text-xs font-semibold text-gray-700">
                  {{ badge.name.slice(0, 2) }}
                </span>
              </div>
              <p class="text-[10px] text-gray-400 mt-1 text-center leading-tight">
                {{ badge.name }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-gray-800 pt-6 pb-4 sm:pb-6 text-center text-gray-400 text-sm">
        <div class="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <p>&copy; {{ currentYear }} PT Suryamas Jaya Internasional. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { trustBadges } from '@/data/trustBadges'; // sesuaikan path
import { ref } from 'vue';

const currentYear = ref(new Date().getFullYear());
</script>
