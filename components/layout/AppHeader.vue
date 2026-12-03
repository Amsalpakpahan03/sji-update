<template>
  <header
    class="fixed top-0 left-0 right-0 bg-white z-50 transition-all duration-300"
    :class="isScrolled ? 'shadow-lg' : 'shadow-sm'"
  >
    <nav class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16 lg:h-20">
        <!-- Logo -->
        <div class="flex items-center gap-2 cursor-pointer" @click="scrollToTop">
          <img src="/logo.svg" alt="Logo" class="h-12 w-12 object-contain" />
          <div class="flex flex-col">
            <span class="text-xs font-bold text-primary-brand"
              >PT. Suryamas Jaya Internasional</span
            >
            <span class="text-xs text-gray-500 tracking-wide">Food Manufacture</span>
          </div>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-8">
          <a href="/" class="text-gray-700 hover:text-primary transition-colors font-medium"
            >Beranda</a
          >
          <a href="/about" class="text-gray-700 hover:text-primary transition-colors font-medium"
            >Tentang</a
          >
          <a href="/services" class="text-gray-700 hover:text-primary transition-colors font-medium"
            >Layanan</a
          >
<a href="/products" class="text-gray-700 hover:text-primary transition-colors font-medium"
  >Produk</a
>
<!-- TAMBAH INI -->
<a href="/products/portofolio" class="text-gray-700 hover:text-primary transition-colors font-medium"
  >Portofolio</a
>
<button
  @click="handleContact"
  class="bg-primary text-white px-5 py-2 rounded-lg hover:bg-primary-dark transition-all"
>
  Konsultasi →
</button>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="toggleMenu" class="md:hidden text-gray-700 text-2xl">
          <i :class="isMenuOpen ? 'fas fa-times' : 'fas fa-bars'"></i>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <div
        v-show="isMenuOpen"
        class="md:hidden fixed inset-0 top-16 bg-white z-40"
        @click.self="closeMenu"
      >
        <div class="flex flex-col p-6 space-y-4">
          <a
            href="/"
            @click="closeMenu"
            class="text-gray-700 hover:text-primary transition-colors py-2 border-b border-gray-100"
            >Beranda</a
          >
          <a
            href="/about"
            @click="closeMenu"
            class="text-gray-700 hover:text-primary transition-colors py-2 border-b border-gray-100"
            >Tentang</a
          >
          <a
            href="/services"
            @click="closeMenu"
            class="text-gray-700 hover:text-primary transition-colors py-2 border-b border-gray-100"
            >Layanan</a
          >
          <a
            href="/products"
            @click="closeMenu"
            class="text-gray-700 hover:text-primary transition-colors py-2 border-b border-gray-100"
            >Produk</a
          >
          <button
            @click="handleContact"
            class="bg-primary text-white px-5 py-2 rounded-lg hover:bg-primary-dark transition-all mt-4"
          >
            Konsultasi →
          </button>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

const closeMenu = () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleContact = () => {
  navigateTo('/contact') // <-- ganti navigate dengan navigateTo
  closeMenu()
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
