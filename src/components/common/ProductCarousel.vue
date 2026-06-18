<template>
  <div class="product-carousel">
    <div class="carousel-container">
      <button class="carousel-btn prev" @click="prevSlide">
        <i class="fas fa-chevron-left"></i>
      </button>

      <div class="carousel-track" ref="trackRef">
        <div
          v-for="(item, idx) in items"
          :key="idx"
          class="carousel-slide"
          :class="{ active: idx === currentIndex }"
          @click="$emit('select', item)"
        >
          <div class="slide-content">
            <!-- Gambar Produk -->
            <div class="slide-image">
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.title"
                class="product-img"
                loading="lazy"
              />
              <div v-else class="slide-icon">
                <i :class="[item.icon, 'text-3xl sm:text-4xl text-primary']"></i>
              </div>
            </div>
            <h3 class="slide-title">{{ item.title }}</h3>
            <p class="slide-desc">{{ item.description || 'Klik untuk lihat detail' }}</p>
            <!-- Hover overlay - hanya untuk desktop -->
            <div class="slide-hover desktop-only">
              <span class="hover-text">Lihat Detail <i class="fas fa-arrow-right"></i></span>
            </div>
            <!-- Mobile indicator -->
            <div class="mobile-indicator mobile-only">
              <span class="tap-text"
                ><i class="fas fa-hand-pointer"></i> Tap untuk lihat detail</span
              >
            </div>
          </div>
        </div>
      </div>

      <button class="carousel-btn next" @click="nextSlide">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>

    <!-- Indicators -->
    <div class="carousel-indicators">
      <button
        v-for="(item, idx) in items"
        :key="idx"
        class="indicator"
        :class="{ active: idx === currentIndex }"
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
    if (slides.length === 0) return

    const activeSlide = slides[currentIndex.value]
    if (activeSlide) {
      const containerWidth = trackRef.value.parentElement?.offsetWidth || 0
      const slideWidth = activeSlide.offsetWidth
      const slideLeft = activeSlide.offsetLeft
      const scrollPosition = slideLeft - containerWidth / 2 + slideWidth / 2

      trackRef.value.scrollTo({
        left: Math.max(0, scrollPosition),
        behavior: 'smooth',
      })
    }
  })
}

const nextSlide = () => {
  if (currentIndex.value < props.items.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }
  scrollToActiveSlide()
}

const prevSlide = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  } else {
    currentIndex.value = props.items.length - 1
  }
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
    if (diff > 0) {
      nextSlide()
    } else {
      prevSlide()
    }
  }
  if (props.autoplay) startAutoplay()
}

const handleScroll = () => {
  if (!trackRef.value) return

  const containerWidth = trackRef.value.parentElement?.offsetWidth || 0
  const scrollLeft = trackRef.value.scrollLeft
  const slides = trackRef.value.children

  let closestIndex = 0
  let minDistance = Infinity

  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i]
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2
    const viewportCenter = scrollLeft + containerWidth / 2
    const distance = Math.abs(slideCenter - viewportCenter)

    if (distance < minDistance) {
      minDistance = distance
      closestIndex = i
    }
  }

  if (closestIndex !== currentIndex.value) {
    currentIndex.value = closestIndex
  }
}

const startAutoplay = () => {
  if (props.autoplay) {
    stopAutoplay()
    autoplayInterval = setInterval(() => {
      nextSlide()
    }, props.interval)
  }
}

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

const handleResize = () => {
  scrollToActiveSlide()
}

onMounted(() => {
  startAutoplay()
  window.addEventListener('resize', handleResize)

  if (trackRef.value) {
    trackRef.value.addEventListener('touchstart', handleTouchStart)
    trackRef.value.addEventListener('touchend', handleTouchEnd)
    trackRef.value.addEventListener('scroll', handleScroll)
  }

  setTimeout(() => {
    scrollToActiveSlide()
  }, 100)
})

onUnmounted(() => {
  stopAutoplay()
  window.removeEventListener('resize', handleResize)
  if (trackRef.value) {
    trackRef.value.removeEventListener('touchstart', handleTouchStart)
    trackRef.value.removeEventListener('touchend', handleTouchEnd)
    trackRef.value.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
.product-carousel {
  position: relative;
  width: 100%;
  padding: 0.5rem 1.5rem;
}

.carousel-container {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.carousel-track {
  display: flex;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  gap: 1rem;
  padding: 0.75rem 0;
  scrollbar-width: none;
  flex: 1;
  cursor: grab;
  scroll-snap-stop: always;
}

.carousel-track:active {
  cursor: grabbing;
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

/* Ukuran slide */
.carousel-slide {
  flex: 0 0 85%;
  scroll-snap-align: center;
  transition: all 0.3s ease;
  opacity: 0.5;
  transform: scale(0.9);
}

.carousel-slide.active {
  opacity: 1;
  transform: scale(1);
}

/* Tablet */
@media (min-width: 640px) {
  .product-carousel {
    padding: 0.5rem 2rem;
  }

  .carousel-slide {
    flex: 0 0 55%;
  }

  .carousel-track {
    gap: 1.25rem;
  }
}

/* Desktop */
@media (min-width: 768px) {
  .carousel-slide {
    flex: 0 0 38%;
  }
}

@media (min-width: 1024px) {
  .product-carousel {
    padding: 0.5rem 2.5rem;
  }

  .carousel-slide {
    flex: 0 0 28%;
  }

  .carousel-track {
    gap: 1.5rem;
  }
}

@media (min-width: 1280px) {
  .carousel-slide {
    flex: 0 0 22%;
  }
}

.slide-content {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
}

.slide-content:active {
  transform: scale(0.98);
}

/* Gambar */
.slide-image {
  width: 100%;
  height: 160px;
  overflow: hidden;
  background: linear-gradient(135deg, #f0f7fa 0%, #e8f0f5 100%);
}

@media (min-width: 640px) {
  .slide-image {
    height: 180px;
  }
}

@media (min-width: 1024px) {
  .slide-image {
    height: 200px;
  }
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.slide-content:hover .product-img {
  transform: scale(1.1);
}

/* Icon fallback */
.slide-icon {
  width: 100%;
  height: 160px;
  background: linear-gradient(135deg, #f0f7fa 0%, #e8f0f5 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

@media (min-width: 640px) {
  .slide-icon {
    height: 180px;
  }
}

/* Konten */
.slide-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0.75rem 0.75rem 0.25rem;
}

@media (min-width: 640px) {
  .slide-title {
    font-size: 1rem;
    margin: 1rem 1rem 0.5rem;
  }
}

@media (min-width: 1024px) {
  .slide-title {
    font-size: 1.125rem;
  }
}

.slide-desc {
  font-size: 0.65rem;
  color: #6b7280;
  margin: 0 0.75rem 0.75rem;
}

@media (min-width: 640px) {
  .slide-desc {
    font-size: 0.7rem;
    margin: 0 1rem 1rem;
  }
}

@media (min-width: 1024px) {
  .slide-desc {
    font-size: 0.75rem;
  }
}

/* Mobile indicator - hanya tampil di mobile */
.mobile-only {
  display: none;
}

.mobile-indicator {
  padding: 0.5rem;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  margin-top: 0.5rem;
}

.tap-text {
  font-size: 0.7rem;
  color: #0058a3; /* primary baru */
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.tap-text i {
  font-size: 0.8rem;
}

@media (max-width: 767px) {
  .mobile-only {
    display: block;
  }

  .desktop-only {
    display: none;
  }

  .slide-desc {
    margin-bottom: 0.5rem;
  }
}

/* Hover overlay - hanya untuk desktop */
@media (min-width: 768px) {
  .slide-hover {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to top, rgba(0, 88, 163, 0.95), transparent);
    padding: 3rem 1rem 1rem;
    transform: translateY(100%);
    transition: transform 0.3s ease;
    pointer-events: none;
  }

  .slide-content:hover .slide-hover {
    transform: translateY(0);
  }

  .hover-text {
    display: inline-block;
    color: white;
    font-size: 0.75rem;
    font-weight: 500;
    background: rgba(255, 255, 255, 0.2);
    padding: 0.4rem 0.8rem;
    border-radius: 2rem;
    backdrop-filter: blur(4px);
  }

  .hover-text i {
    margin-left: 0.5rem;
    transition: transform 0.3s ease;
  }

  .slide-content:hover .hover-text i {
    transform: translateX(4px);
  }
}

/* ===== TOMBOL NAVIGASI ===== */
.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  background: #0058a3; /* primary baru */
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  color: white;
}

@media (min-width: 640px) {
  .carousel-btn {
    width: 32px;
    height: 32px;
  }
}

@media (min-width: 768px) {
  .carousel-btn {
    width: 36px;
    height: 36px;
  }
}

.carousel-btn:hover {
  background: #003d73; /* primary-dark */
  transform: translateY(-50%) scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.carousel-btn:active {
  transform: translateY(-50%) scale(0.95);
}

.carousel-btn.prev {
  left: -8px;
}

@media (min-width: 640px) {
  .carousel-btn.prev {
    left: -12px;
  }
}

.carousel-btn.next {
  right: -8px;
}

@media (min-width: 640px) {
  .carousel-btn.next {
    right: -12px;
  }
}

/* Mobile: tombol lebih besar dan posisi di dalam */
@media (max-width: 480px) {
  .carousel-btn {
    width: 40px;
    height: 40px;
    font-size: 0.75rem;
  }

  .carousel-btn.prev {
    left: 4px;
  }

  .carousel-btn.next {
    right: 4px;
  }

  .carousel-btn i {
    font-size: 0.65rem;
  }
}

/* Indicators */
.carousel-indicators {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

@media (min-width: 640px) {
  .carousel-indicators {
    margin-top: 1.5rem;
    gap: 0.75rem;
  }
}

.indicator {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d1d5db;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

@media (min-width: 640px) {
  .indicator {
    width: 8px;
    height: 8px;
  }
}

.indicator.active {
  width: 16px;
  border-radius: 4px;
  background: #0058a3; /* primary baru */
}

@media (min-width: 640px) {
  .indicator.active {
    width: 24px;
  }
}
</style>
