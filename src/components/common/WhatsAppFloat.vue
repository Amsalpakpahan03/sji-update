<template>
  <a :href="whatsappLink" target="_blank" class="whatsapp-float group">
    <div class="relative">
      <div class="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
      <div class="relative bg-green-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all group-hover:scale-110">
        <i class="fab fa-whatsapp text-white text-2xl"></i>
      </div>
    </div>
    <span class="whatsapp-tooltip">Chat dengan kami</span>
  </a>
</template>

<script setup>
const phoneNumber = '6281617632007'
const message = encodeURIComponent('Halo SMI, saya tertarik dengan layanan OEM/Private Label. Mohon informasinya. Terima kasih.')
const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`
</script>

<style scoped>
.whatsapp-float {
  position: fixed;
  bottom: 2rem;
  right: 1rem;
  z-index: 100;
  cursor: pointer;
}

.whatsapp-tooltip {
  position: absolute;
  right: 70px;
  top: 50%;
  transform: translateY(-50%);
  background: white;
  color: #333;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.875rem;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.whatsapp-float:hover .whatsapp-tooltip {
  opacity: 1;
  visibility: visible;
  right: 80px;
}

@media (min-width: 768px) {
  .whatsapp-float {
    right: 2rem;
    bottom: 2rem;
  }
}
</style>
