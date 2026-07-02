<template>
  <div>
    <!-- Hero Section - Konsisten -->
    <div
      class="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 px-4 overflow-hidden"
    >
      <br />
      <div class="container mx-auto text-center relative z-10">
        <!-- Badge - Konsisten -->
        <div
          class="inline-block px-3 sm:px-4 py-1 bg-white/10 border border-white/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up"
        >
          <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
          <span class="text-white">Our Products</span>
        </div>
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          Keahlian & <span class="text-secondary">Produk Kami</span>
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.2s"
        >
          Berbagai solusi produk untuk kebutuhan manufaktur pangan Anda
        </p>
      </div>
    </div>

    <div class="container mx-auto px-4 py-16 sm:py-20">
      <!-- Products Grid with Images -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kategori Produk</span
          >
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Apa yang <span class="text-primary">Bisa Kami Produksi</span>?
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="productsTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(product, idx) in products"
            :key="product.title"
            :ref="(el) => (productRefs[idx] = el)"
            class="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer overflow-hidden duration-700"
            :class="productVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            :style="{ transitionDelay: idx * 0.1 + 's' }"
            @click="goToContact"
          >
            <!-- Product Image -->
            <div class="relative h-48 overflow-hidden bg-gray-100">
              <img
                :src="product.image"
                :alt="product.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <!-- Badge (jika ada) -->
              <span
                v-if="product.badge"
                class="absolute top-2 left-2 bg-secondary text-gray-900 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md"
              >
                {{ product.badge }}
              </span>
            </div>

            <!-- Product Content -->
            <div class="p-5">
              <div class="flex items-center gap-2 mb-2">
                <i :class="[product.icon, 'text-2xl text-secondary']"></i>
                <h3 class="text-lg font-heading font-bold text-gray-800">{{ product.title }}</h3>
              </div>
              <ul class="space-y-1.5">
                <li
                  v-for="item in product.items"
                  :key="item"
                  class="text-gray-600 flex items-center gap-2 text-sm"
                >
                  <i class="fas fa-check-circle text-secondary text-xs"></i>
                  {{ item }}
                </li>
              </ul>
              <div
                class="mt-3 flex items-center gap-2 text-primary text-sm font-semibold group-hover:gap-3 transition-all"
              >
                <span>Info lebih lanjut</span>
                <i class="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-all"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Capabilities -->
      <div class="max-w-6xl mx-auto mb-12">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kapabilitas</span
          >
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Kapabilitas <span class="text-primary">Produksi</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="capabilitiesTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div
          ref="capabilitiesRef"
          class="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-8 text-white transition-all duration-700 shadow-md"
          :class="capabilitiesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="(cap, idx) in capabilities"
              :key="cap"
              class="bg-white/10 backdrop-blur-sm p-3 rounded-lg text-center text-sm hover:bg-white/20 transition-all"
              :style="{ transitionDelay: idx * 0.05 + 's' }"
            >
              <i class="fas fa-cogs mr-2 text-secondary"></i> {{ cap }}
            </div>
          </div>
        </div>
      </div>

      <!-- Industries -->
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Sektor</span>
          <h2 class="text-3xl sm:text-4xl font-heading font-bold text-gray-800 mt-2">
            Industri Yang <span class="text-primary">Kami Layani</span>
          </h2>
          <div
            class="w-20 h-1 bg-primary mx-auto mt-4 transition-all duration-700"
            :class="industriesTitleVisible ? 'w-20' : 'w-0'"
          ></div>
        </div>
        <div
          ref="industriesRef"
          class="flex flex-wrap gap-3 justify-center transition-all duration-700"
          :class="industriesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <span
            v-for="(industry, idx) in industries"
            :key="industry"
            class="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-secondary hover:text-white transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
            :style="{ transitionDelay: idx * 0.03 + 's' }"
          >
            {{ industry }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

// Import gambar lokal
import abonImage from '@/assets/images/products/abon-protein.webp'
import frozenImage from '@/assets/images/products/frozen-fruit.webp'
import gulaArenCair from '@/assets/images/products/gula-aren-cair.webp'
import gulaArenCetak from '@/assets/images/products/gula-aren-cetak.webp'
import gulaArenSemut from '@/assets/images/products/gula-aren-semut.webp'
import gulaKelapaCair from '@/assets/images/products/gula-kelapa-cair.webp'
import gulaKelapaCetak from '@/assets/images/products/gula-kelapa-cetak.webp'
import gulaKelapaPowder from '@/assets/images/products/gula-kelapa-powder.webp'
import sweetenerImage from '@/assets/images/products/natural-sweetener.webp'
import peanutImage from '@/assets/images/products/roasted-peanut.webp'
import fillingImage from '@/assets/images/products/savory-filling.webp'

const router = useRouter()

// Refs
const productRefs = ref([])
const capabilitiesRef = ref(null)
const industriesRef = ref(null)

// States
const productVisible = ref([])
const capabilitiesVisible = ref(false)
const industriesVisible = ref(false)
const productsTitleVisible = ref(false)
const capabilitiesTitleVisible = ref(false)
const industriesTitleVisible = ref(false)

const productImages = {
  abon: abonImage,
  frozen: frozenImage,
  filling: fillingImage,
  sweetener: sweetenerImage,
  peanut: peanutImage,
}

// Products data dengan badge opsional
const products = [
  {
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Olahan Protein',
    image: productImages.abon,
    badge: 'Best Seller',
    items: ['Abon sapi', 'Abon ayam', 'Custom flavor', 'Savory topping & filling'],
  },
  {
    icon: 'fas fa-snowflake',
    title: 'Frozen Fruit',
    image: productImages.frozen,
    badge: 'Populer',
    items: ['Frozen banana', 'Processed frozen fruit', 'Custom preparation'],
  },
  {
    icon: 'fas fa-apple-alt',
    title: 'Savory Filling',
    image: productImages.filling,
    badge: 'Favorite',
    items: ['Filling bakery', 'Filling snack', 'Filling frozen food', 'Ready-to-use'],
  },
  {
    icon: 'fas fa-leaf',
    title: 'Natural Sweetener',
    image: productImages.sweetener,
    badge: 'Organik',
    items: ['Gula aren', 'Gula kelapa'],
  },
  {
    icon: 'fas fa-seedling',
    title: 'Roasted Peanut',
    image: productImages.peanut,
    badge: 'Crispy',
    items: ['Kacang sangrai', 'Pengolahan custom'],
  },
  {
    icon: 'fas fa-cube',
    title: 'Gula Aren Semut',
    image: gulaArenSemut,
    badge: 'Natural',
    items: [
      'Gula aren bubuk halus',
      'Kemasan 250g, 500g, 1kg',
      'Kadar air rendah',
      'Cocok untuk minuman & kue',
    ],
  },
  {
    icon: 'fas fa-tint',
    title: 'Gula Aren Cair',
    image: gulaArenCair,
    badge: 'Liquid Gold',
    items: [
      'Sirup gula aren alami',
      'Kemasan botol 500ml, 1L',
      'Tanpa pengawet',
      'Untuk minuman & masakan',
    ],
  },
  {
    icon: 'fas fa-cube',
    title: 'Gula Aren Cetak',
    image: gulaArenCetak,
    badge: 'Tradisional',
    items: ['Gula aren batangan', 'Ukuran 50g, 100g', 'Kemasan vakum', 'Tahan lama'],
  },
  {
    icon: 'fas fa-tint',
    title: 'Gula Kelapa Cair',
    image: gulaKelapaCair,
    badge: 'Murni',
    items: [
      'Sirup gula kelapa',
      'Kemasan botol 500ml',
      'Rasa karamel khas',
      'Untuk topping & minuman',
    ],
  },
  {
    icon: 'fas fa-cube',
    title: 'Gula Kelapa Cetak',
    image: gulaKelapaCetak,
    badge: 'Asli',
    items: [
      'Gula kelapa batangan',
      'Ukuran 50g, 100g',
      'Kemasan ramah lingkungan',
      'Rasa gurih manis',
    ],
  },
  {
    icon: 'fas fa-powder',
    title: 'Gula Kelapa Powder',
    image: gulaKelapaPowder,
    badge: 'Instan',
    items: [
      'Gula kelapa bubuk',
      'Halus & cepat larut',
      'Kemasan 250g, 500g',
      'Untuk bakery & minuman',
    ],
  },
]

const capabilities = [
  'Kapasitas produksi hingga 1 ton per hari',
  'Shelf life produk hingga 12 bulan',
  'Fleksibilitas MOQ',
  'Pengembangan produk custom',
  'Dukungan multi-channel production',
]

const industries = [
  'Bakery & Pastry',
  'Horeca & Catering',
  'Frozen Food',
  'Retail & Distribusi',
  'Marketplace Brand',
  'Food Service',
  'Emerging Food Brand',
  'Private Label Business',
]

const goToContact = () => router.push('/contact')

// Intersection Observers
onMounted(() => {
  productVisible.value = new Array(products.length).fill(false)

  const titleObserver = (selector, stateRef) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) stateRef.value = true
        })
      },
      { threshold: 0.5 },
    )
    const el = document.querySelector(selector)
    if (el) observer.observe(el)
  }

  titleObserver('.products-title', productsTitleVisible)
  titleObserver('.capabilities-title', capabilitiesTitleVisible)
  titleObserver('.industries-title', industriesTitleVisible)

  const productObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = productRefs.value.findIndex((ref) => ref === entry.target)
        if (index !== -1 && entry.isIntersecting) {
          productVisible.value[index] = true
        }
      })
    },
    { threshold: 0.3 },
  )
  productRefs.value.forEach((ref) => ref && productObserver.observe(ref))

  const capabilitiesObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) capabilitiesVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (capabilitiesRef.value) capabilitiesObserver.observe(capabilitiesRef.value)

  const industriesObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) industriesVisible.value = true
      })
    },
    { threshold: 0.3 },
  )
  if (industriesRef.value) industriesObserver.observe(industriesRef.value)
})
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
.w-0 {
  width: 0;
}
.w-20 {
  width: 5rem;
}
</style>
