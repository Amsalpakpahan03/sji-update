<template>
  <div class="product-carousel w-full px-3 sm:px-4 md:px-6 lg:px-8 relative">
    <div class="carousel-container relative flex items-center w-full">
      <!-- Tombol kiri -->
      <button
        class="carousel-btn prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-9 md:w-10 bg-primary hover:bg-primary-dark active:scale-95 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center text-xs sm:text-sm"
        @click="prevSlide"
      >
        <i class="fas fa-chevron-left"></i>
      </button>

      <!-- Track -->
      <div
        ref="trackRef"
        class="carousel-track flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-3 sm:gap-4 md:gap-5 lg:gap-6 py-3 px-1 flex-1 cursor-grab active:cursor-grabbing scrollbar-hide"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
        @scroll="handleScroll"
      >
        <div
          v-for="(item, idx) in items"
          :key="idx"
          class="carousel-slide flex-shrink-0 snap-center w-[85%] sm:w-[55%] md:w-[38%] lg:w-[28%] xl:w-[22%] transition-all duration-300 opacity-50 scale-90 data-[active=true]:opacity-100 data-[active=true]:scale-100"
          :data-active="idx === currentIndex"
          @click="$emit('select', item)"
        >
          <!-- CARD E-COMMERCE STYLE -->
          <div
            class="slide-content bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 hover:border-primary/50 overflow-hidden"
          >
            <!-- Gambar (aspect-square) -->
            <div class="relative w-full aspect-square bg-gray-100 overflow-hidden">
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.title"
                class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
              <div
                v-else
                class="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5"
              >
                <i :class="[item.icon, 'text-5xl text-primary/40']"></i>
              </div>

              <!-- Badge -->
              <span
                v-if="item.badge"
                class="absolute top-2 left-2 bg-secondary text-gray-900 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md"
              >
                {{ item.badge }}
              </span>

              <!-- Overlay hover -->
              <div
                class="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
            </div>

            <!-- Info Produk -->
            <div class="p-3 sm:p-4">
              <h3
                class="font-bold text-gray-800 text-sm sm:text-base leading-tight line-clamp-1 group-hover:text-primary transition-colors"
              >
                {{ item.title }}
              </h3>
              <p class="text-gray-500 text-xs sm:text-sm leading-relaxed line-clamp-2 mt-1">
                {{ item.description || 'Klik untuk lihat detail' }}
              </p>

              <!-- Harga / CTA -->
              <div class="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                <span class="text-xs text-gray-400">Klik untuk detail</span>
                <span
                  class="inline-flex items-center text-primary text-xs font-semibold gap-1 group-hover:gap-2 transition-all duration-300"
                >
                  Lihat
                  <i
                    class="fas fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"
                  ></i>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tombol kanan -->
      <button
        class="carousel-btn next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-9 md:w-10 bg-primary hover:bg-primary-dark active:scale-95 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center text-xs sm:text-sm"
        @click="nextSlide"
      >
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>

    <!-- Indicators -->
    <div class="carousel-indicators flex justify-center gap-2 sm:gap-3 mt-4 sm:mt-6 flex-wrap">
      <button
        v-for="(item, idx) in items"
        :key="idx"
        class="indicator w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-300 transition-all duration-300 data-[active=true]:w-4 sm:data-[active=true]:w-6 data-[active=true]:bg-primary data-[active=true]:rounded-md"
        :data-active="idx === currentIndex"
        @click="goToSlide(idx)"
      ></button>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  autoplay: {
    type: Boolean,
    default: false,
  },
  interval: {
    type: Number,
    default: 4000,
  },
})

const emit = defineEmits(['select'])

const currentIndex = ref(0)
const trackRef = ref(null)
let autoplayInterval = null
let touchStartX = 0
let touchEndX = 0

const scrollToActiveSlide = () => {
  if (!trackRef.value) return
  nextTick(() => {
    const slides = trackRef.value.children
    if (!slides.length) return
    const active = slides[currentIndex.value]
    if (!active) return
    const containerWidth = trackRef.value.parentElement?.offsetWidth || 0
    const slideWidth = active.offsetWidth
    const slideLeft = active.offsetLeft
    const scrollPosition = slideLeft - containerWidth / 2 + slideWidth / 2
    trackRef.value.scrollTo({
      left: Math.max(0, scrollPosition),
      behavior: 'smooth',
    })
  })
}

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % props.items.length
  scrollToActiveSlide()
}

const prevSlide = () => {
  currentIndex.value = currentIndex.value === 0 ? props.items.length - 1 : currentIndex.value - 1
  scrollToActiveSlide()
}

const goToSlide = (index) => {
  currentIndex.value = index
  scrollToActiveSlide()
}

const handleTouchStart = (e) => {
  touchStartX = e.touches[0].clientX
  if (props.autoplay) stopAutoplay()
}

const handleTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].clientX
  const diff = touchStartX - touchEndX
  if (Math.abs(diff) > 50) {
    diff > 0 ? nextSlide() : prevSlide()
  }
  if (props.autoplay) startAutoplay()
}

const handleScroll = () => {
  if (!trackRef.value) return
  const containerWidth = trackRef.value.parentElement?.offsetWidth || 0
  const scrollLeft = trackRef.value.scrollLeft
  const slides = trackRef.value.children
  let closest = 0
  let minDist = Infinity
  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i]
    const center = slide.offsetLeft + slide.offsetWidth / 2
    const viewCenter = scrollLeft + containerWidth / 2
    const dist = Math.abs(center - viewCenter)
    if (dist < minDist) {
      minDist = dist
      closest = i
    }
  }
  if (closest !== currentIndex.value) {
    currentIndex.value = closest
  }
}

const startAutoplay = () => {
  if (props.autoplay) {
    stopAutoplay()
    autoplayInterval = setInterval(nextSlide, props.interval)
  }
}

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

const handleResize = () => scrollToActiveSlide()

onMounted(() => {
  startAutoplay()
  window.addEventListener('resize', handleResize)
  setTimeout(scrollToActiveSlide, 100)
})

onUnmounted(() => {
  stopAutoplay()
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.carousel-track {
  scrollbar-width: none;
}
.carousel-track::-webkit-scrollbar {
  display: none;
}
.carousel-slide {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
</style>
