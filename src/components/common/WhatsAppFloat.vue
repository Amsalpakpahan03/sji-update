<template>
  <a 
    :href="whatsappLink" 
    target="_blank" 
    rel="noopener noreferrer"
    class="whatsapp-float"
  >
    <div class="whatsapp-button">
      <i class="fab fa-whatsapp"></i>
      <span class="whatsapp-tooltip">Chat via WhatsApp</span>
    </div>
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
  bottom: 16px;
  left: 16px;
  z-index: 999;
  transition: all 0.3s ease;
}

.whatsapp-button {
  position: relative;
  width: 56px;
  height: 56px;
  background: #25D366;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  cursor: pointer;
}

.whatsapp-button i {
  font-size: 28px;
  color: white;
}

.whatsapp-button:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

/* Tooltip - posisi di sebelah kiri */
.whatsapp-tooltip {
  position: absolute;
  left: 70px;
  top: 50%;
  transform: translateY(-50%);
  background: #1f2937;
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  pointer-events: none;
  font-family: 'Inter', sans-serif;
}

.whatsapp-tooltip::after {
  content: '';
  position: absolute;
  left: -6px;
  top: 50%;
  transform: translateY(-50%);
  border-width: 6px 6px 6px 0;
  border-style: solid;
  border-color: transparent #1f2937 transparent transparent;
}

.whatsapp-button:hover .whatsapp-tooltip {
  opacity: 1;
  visibility: visible;
  left: 80px;
}

/* Tambahan efek pulse agar lebih menarik (opsional) */
@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(37, 211, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
  }
}

.whatsapp-button {
  animation: pulse 2s infinite;
}

.whatsapp-button:hover {
  animation: none;
}

/* Mobile */
@media (max-width: 768px) {
  .whatsapp-float {
    bottom: 12px;
    left: 12px;
  }
  
  .whatsapp-button {
    width: 48px;
    height: 48px;
  }
  
  .whatsapp-button i {
    font-size: 24px;
  }
  
  .whatsapp-tooltip {
    display: none;
  }
  
  /* Matikan pulse animation di mobile agar tidak mengganggu */
  .whatsapp-button {
    animation: none;
  }
}

/* Desktop */
@media (min-width: 769px) and (max-width: 1024px) {
  .whatsapp-button {
    width: 52px;
    height: 52px;
  }
  
  .whatsapp-button i {
    font-size: 26px;
  }
}
</style>
