<template>
  <footer class="bg-gray-900 text-white pt-12 pb-6">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <i class="fas fa-industry text-2xl text-primary-light"></i>
            <h3 class="text-xl font-bold">PT Suryamas Jaya Internasional</h3>
          </div>
          <p class="text-gray-400 mb-2">Crafted Through Experience</p>
          <p class="text-gray-400">OEM • Private Label • Food Manufacturing</p>
        </div>

        <div>
          <h4 class="font-bold text-lg mb-4 text-primary-light">Kontak</h4>
          <div class="space-y-2 text-gray-400">
            <p><i class="fas fa-phone mr-2"></i> 081617632007 (Sarah)</p>
            <p><i class="fas fa-envelope mr-2"></i> info@suryamasinternasional.com</p>
            <p><i class="fas fa-map-marker-alt mr-2"></i> Banjar, Jawa Barat</p>
          </div>
        </div>

        <div>
          <h4 class="font-bold text-lg mb-4 text-primary-light">Social Media</h4>
          <div class="flex gap-4">
            <a href="#" class="text-gray-400 hover:text-primary-light transition-colors text-2xl">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="#" class="text-gray-400 hover:text-primary-light transition-colors text-2xl">
              <i class="fab fa-linkedin"></i>
            </a>
            <a href="#" class="text-gray-400 hover:text-primary-light transition-colors text-2xl">
              <i class="fab fa-facebook"></i>
            </a>
          </div>
        </div>

        <div>
          <h4 class="font-bold text-lg mb-4 text-primary-light">Sertifikasi</h4>
          <div class="flex flex-wrap gap-2">
            <span class="bg-gray-800 px-3 py-1 rounded-full text-sm">✓ HACCP</span>
            <span class="bg-gray-800 px-3 py-1 rounded-full text-sm">✓ HALAL</span>
            <span class="bg-gray-800 px-3 py-1 rounded-full text-sm">✓ BPOM MD</span>
            <span class="bg-gray-800 px-3 py-1 rounded-full text-sm">✓ GMP</span>
          </div>
        </div>
      </div>

      <div class="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm">
        <p>&copy; {{ currentYear }} PT Suryamas Jaya Internasional. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const currentYear = ref(new Date().getFullYear())
</script>
