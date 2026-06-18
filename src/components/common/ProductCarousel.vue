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
          <div
            class="slide-content bg-white rounded-2xl overflow-hidden text-center shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer relative"
          >
            <!-- Gambar / Icon -->
            <div
              class="slide-image w-full h-40 sm:h-44 md:h-48 lg:h-52 overflow-hidden bg-gradient-to-br from-primary-light/20 to-primary/10"
            >
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.title"
                class="product-img w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                loading="lazy"
              />
              <div
                v-else
                class="slide-icon w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-light/20 to-primary/10"
              >
                <i :class="[item.icon, 'text-3xl sm:text-4xl text-primary']"></i>
              </div>
            </div>

            <!-- Judul & Deskripsi -->
            <h3
              class="slide-title font-heading font-semibold text-gray-800 text-sm sm:text-base lg:text-lg mt-3 sm:mt-4 mx-3 sm:mx-4"
            >
              {{ item.title }}
            </h3>
            <p class="slide-desc text-gray-500 text-xs sm:text-sm mx-3 sm:mx-4 mb-3 sm:mb-4">
              {{ item.description || 'Klik untuk lihat detail' }}
            </p>

            <!-- Hover overlay (desktop) -->
            <div
              class="slide-hover hidden md:block absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/95 to-transparent pt-12 pb-3 px-3 translate-y-full transition-transform duration-300 group-hover:translate-y-0 pointer-events-none"
            >
              <span
                class="hover-text inline-block text-white text-xs font-medium bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full"
              >
                Lihat Detail
                <i
                  class="fas fa-arrow-right ml-2 transition-transform duration-300 group-hover:translate-x-1"
                ></i>
              </span>
            </div>

            <!-- Mobile indicator -->
            <div
              class="mobile-indicator md:hidden mt-2 pt-2 border-t border-gray-100 bg-gray-50/80 px-3 py-2"
            >
              <span
                class="tap-text text-primary text-xs font-medium flex items-center justify-center gap-2"
              >
                <i class="fas fa-hand-pointer"></i> Tap untuk lihat detail
              </span>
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
/* Hanya style yang tidak bisa diganti dengan Tailwind */
.carousel-track {
  scrollbar-width: none; /* Firefox */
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
