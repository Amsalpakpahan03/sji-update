<template>
  <div>
    <!-- Hero Section dengan Animasi -->
    <div
      class="relative min-h-screen flex items-center bg-cover bg-center bg-fixed"
      style="
        background-image: url('https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=1600');
      "
    >
      <div class="absolute inset-0 bg-gradient-to-br from-primary/95 to-primary-dark/95"></div>
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          class="max-w-4xl mx-auto text-center text-white pt-16 sm:pt-20 lg:pt-28 pb-12 sm:pb-16"
        >
          <!-- Badge - Perbaikan kontras -->
          <div
            class="inline-block px-3 sm:px-4 py-1 bg-white/10 border border-white/30 rounded-full text-[10px] sm:text-sm mb-3 sm:mb-4 backdrop-blur-sm animate-fade-in-up"
          >
            <i class="fas fa-check-circle mr-1 sm:mr-2 text-secondary"></i>
            <span class="text-white">Indonesia Trusted Private Label Manufacturing</span>
          </div>

          <!-- Title -->
          <h1
            class="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 animate-fade-in-up leading-tight"
            style="animation-delay: 0.1s"
          >
            Rahasia Sukses <span class="text-secondary">100+ Brand</span> Makanan Lokal?
          </h1>

          <!-- Subtitle -->
          <p
            class="text-sm xs:text-base sm:text-xl mb-6 sm:mb-8 opacity-90 animate-fade-in-up px-2 max-w-2xl mx-auto"
            style="animation-delay: 0.2s"
          >
            Banyak brand makanan sukses tidak memulai dengan membangun pabrik sendiri. Mereka fokus
            membangun pasar. Kami mewujudkan produknya
          </p>

          <!-- Trust Badges -->
          <div
            class="overflow-hidden w-full mb-6 sm:mb-10 animate-fade-in-up relative"
            style="animation-delay: 0.25s"
          >
            <div
              class="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-primary/95 to-transparent z-10"
            ></div>
            <div
              class="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-primary/95 to-transparent z-10"
            ></div>

            <div class="flex animate-marquee whitespace-nowrap">
              <!-- Badge original & duplikat -->
              <div
                v-for="(badge, index) in [...trustBadges, ...trustBadges]"
                :key="index"
                class="flex flex-col items-center gap-0.5 sm:gap-1 bg-white px-3 sm:px-5 py-2 sm:py-3 rounded-xl shadow-md hover:shadow-xl transition-all hover:scale-105 min-w-[60px] sm:min-w-[80px] flex-shrink-0 mx-1 sm:mx-2"
              >
                <img
                  :src="badge.image"
                  :alt="badge.name"
                  class="h-8 xs:h-10 sm:h-14 md:h-16 w-auto object-contain"
                />
                <span
                  class="text-primary-dark text-[7px] xs:text-[8px] sm:text-[10px] md:text-xs font-medium uppercase tracking-wider leading-tight"
                >
                  {{ badge.name }}
                </span>
              </div>
            </div>
          </div>

          <!-- Buttons -->
          <div
            class="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center animate-fade-in-up px-2"
            style="animation-delay: 0.3s"
          >
            <button
              @click="goToContact"
              class="bg-secondary text-gray-900 px-5 sm:px-6 md:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 text-sm sm:text-base w-full xs:w-auto max-w-xs shadow-lg hover:shadow-xl"
            >
              Diskusikan Ide Produk Anda →
            </button>
            <button
              @click="goToServices"
              class="bg-transparent border-2 border-white text-white px-5 sm:px-6 md:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all text-sm sm:text-base w-full xs:w-auto max-w-xs"
            >
              Lihat Layanan
            </button>
          </div>
        </div>
      </div>
      <!-- Scroll Indicator -->
      <div
        class="absolute bottom-6 sm:bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow cursor-pointer"
        @click="scrollDown"
      >
        <i class="fas fa-chevron-down text-white text-xl sm:text-2x1"></i>
      </div>
    </div>

    <!-- Problems Section - Mobile: Gambar sebagai Background (tanpa overlay) dengan Card Primary -->
    <section
      ref="problemsSectionRef"
      class="py-16 sm:py-20 bg-gradient-to-br from-white to-gray-50"
    >
      <div class="container mx-auto px-4">
        <!-- Header -->
        <div class="text-center mb-12 sm:mb-16">
          <span
            class="inline-block bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wider shadow-md"
          >
            Hambatan Umum
          </span>
          <h2 class="text-2xl sm:text-4xl font-bold text-gray-800 mt-2">
            4 Masalah <span class="text-primary">yang Sering Dihadapi</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <!-- Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
          <div
            v-for="(problem, idx) in problems"
            :key="idx"
            class="group cursor-pointer transition-all duration-700 ease-out hover:-translate-y-1 md:hover:-translate-y-2 bg-transparent rounded-none shadow-none md:bg-white md:rounded-xl md:shadow-md md:hover:shadow-xl opacity-0 translate-y-8 will-change-transform will-change-opacity backface-hidden"
            :class="problemsVisible ? 'opacity-100 translate-y-0' : ''"
            :style="{ transitionDelay: problemsVisible ? idx * 0.1 + 's' : '0s' }"
            @click="goToContact"
          >
            <!-- Mobile: Gambar sebagai Background (full bleed) tanpa overlay -->
            <div
              class="md:hidden relative w-full aspect-square overflow-hidden rounded-xl shadow-md"
            >
              <img
                :src="problem.image"
                :alt="problem.title"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              <!-- Card Teks (melayang di atas gambar) dengan background primary solid -->
              <div class="absolute inset-0 flex flex-col justify-end p-5">
                <div class="bg-primary/80 rounded-2xl p-4 shadow-xl border border-primary/30">
                  <div class="flex items-center gap-2.5 mb-1.5">
                    <div
                      class="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0"
                    >
                      <i :class="[problem.icon, 'text-white text-sm']"></i>
                    </div>
                    <h3 class="font-bold text-white text-base leading-tight">
                      {{ problem.title }}
                    </h3>
                  </div>
                  <p class="text-xs text-white/90 leading-relaxed">
                    {{ problem.description }}
                  </p>
                  <span
                    class="inline-flex items-center mt-2 text-secondary text-xs font-semibold gap-1.5 group-hover:gap-2.5 transition-all"
                  >
                    Diskusikan Ide Anda
                    <i
                      class="fas fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"
                    ></i>
                  </span>
                </div>
              </div>
            </div>

            <!-- Desktop: Horizontal (gambar di samping) -->
            <div class="hidden md:flex flex-row">
              <div class="w-2/5 overflow-hidden flex-shrink-0 rounded-l-xl">
                <img
                  :src="problem.image"
                  :alt="problem.title"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div class="w-3/5 p-6 flex flex-col justify-center">
                <div class="flex items-center gap-3 mb-1.5">
                  <div
                    class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-secondary transition-all flex-shrink-0"
                  >
                    <i
                      :class="[
                        problem.icon,
                        'text-primary group-hover:text-white transition-all text-sm',
                      ]"
                    ></i>
                  </div>
                  <h3 class="font-bold text-gray-800 text-lg leading-tight">
                    {{ problem.title }}
                  </h3>
                </div>
                <p class="text-sm text-gray-600 leading-relaxed">
                  {{ problem.description }}
                </p>
                <span
                  class="inline-block mt-3 text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Diskusikan Ide Anda →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Solutions Section - Mobile: Gambar di Kiri, Teks di Kanan -->
    <section
      ref="solutionsSectionRef"
      class="py-12 sm:py-16 bg-gradient-to-br from-primary to-primary-dark"
    >
      <div class="container mx-auto px-4">
        <div class="text-center mb-8 sm:mb-12 text-white">
          <span class="font-semibold text-xs sm:text-sm uppercase tracking-wider"
            >Layanan Kami</span
          >
          <h2 class="text-xl sm:text-3xl font-bold mt-2">
            Solusi <span class="text-secondary">Lengkap</span> untuk Brand Anda
          </h2>
          <p class="text-white/70 mt-2 max-w-2xl mx-auto text-xs sm:text-sm">
            Dari konsep hingga produk siap jual, kami bantu Anda mewujudkannya lebih cepat dan
            efisien.
          </p>
          <div class="w-16 h-0.5 bg-secondary mx-auto mt-3"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div
            v-for="(solution, idx) in solutions"
            :key="idx"
            class="group bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-white/15 hover:bg-white/20 transition-all cursor-pointer flex flex-row md:flex-col opacity-0 translate-y-8 will-change-transform will-change-opacity backface-hidden"
            :class="solutionsVisible ? 'opacity-100 translate-y-0' : ''"
            :style="{ transitionDelay: solutionsVisible ? idx * 0.12 + 's' : '0s' }"
            @click="goToContact"
          >
            <!-- Gambar (kiri pada mobile, atas pada desktop) -->
            <div
              class="w-2/5 md:w-full h-full md:h-40 overflow-hidden flex items-center justify-center bg-primary/5 flex-shrink-0"
            >
              <img
                :src="solution.image"
                :alt="solution.title"
                class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <!-- Konten (kanan pada mobile, bawah pada desktop) -->
            <div class="w-3/5 md:w-full p-3 sm:p-4 flex flex-col justify-center">
              <div class="flex items-start gap-2 sm:gap-3">
                <div
                  class="w-8 h-8 sm:w-10 sm:h-10 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0"
                >
                  <i :class="[solution.icon, 'text-secondary text-xs sm:text-base']"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <h3 class="text-sm sm:text-base font-bold text-white mb-0.5 leading-tight">
                    {{ solution.title }}
                  </h3>
                  <p class="text-white/70 text-xs leading-relaxed line-clamp-2">
                    {{ solution.benefit }}
                  </p>
                  <span
                    class="inline-flex items-center text-secondary text-xs font-semibold mt-1.5 group-hover:translate-x-1 transition-transform"
                  >
                    Diskusikan Ide Anda →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Categories Carousel -->
    <section class="py-20 bg-gradient-to-br from-primary/5 to-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider"
            >Kategori Produk</span
          >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">
            Yang <span class="text-primary">Bisa Kami Produksi</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
          <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
            Klik pada kategori untuk melihat detail lengkap
          </p>
        </div>

        <!-- Carousel Component -->
        <ProductCarousel :items="productCategories" :autoplay="true" @select="goToProducts" />
      </div>
    </section>

    <!-- Stats & Capabilities Section -->
    <section
      ref="statsSectionRef"
      class="py-20 bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden"
    >
      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Kapabilitas Produksi Kami</h2>
          <p class="text-white/80 max-w-2xl mx-auto">
            Didukung fasilitas modern dan tim profesional
          </p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <CounterAnimation
            v-for="stat in stats"
            :key="stat.label"
            :target-value="stat.number"
            :label="stat.label"
            :is-in-view="isStatsVisible"
            number-class="text-secondary"
            @click="goToContact"
          />
        </div>
      </div>
    </section>

    <!-- Facility Gallery -->
    <section ref="gallerySectionRef" class="py-20 bg-gradient-to-br from-primary/5 to-gray-50">
      <div class="container mx-auto px-4">
        <div
          class="text-center mb-12 transition-all duration-700"
          :class="galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mt-2 inline-block">
            Proses Produksi <span class="text-primary">Kami</span>
          </h2>
          <div class="w-20 h-1 bg-primary mx-auto mt-4"></div>
          <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
            Fasilitas produksi modern dengan standar kualitas tinggi
          </p>
        </div>

        <!-- Masonry Grid dengan dense -->
        <div class="masonry-grid">
          <div
            v-for="(img, idx) in extendedFacilityImages"
            :key="idx"
            class="masonry-item group overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-700"
            :class="[
              galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
              getMasonrySize(idx),
            ]"
            :style="{ transitionDelay: galleryVisible ? (idx % 5) * 0.08 + 's' : '0s' }"
          >
            <div class="relative w-full h-full">
              <img
                :src="img.src"
                :alt="img.alt"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <div
                class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <div
                  class="bg-white/20 backdrop-blur-sm rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300"
                >
                  <i class="fas fa-expand text-white text-xl"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial Slider - Dengan Social Proof & CTA -->
    <section
      class="py-16 sm:py-20 bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden"
    >
      <!-- Background Decoration -->
      <div class="absolute -top-24 -right-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-32 -left-32 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

      <div class="container mx-auto px-4 relative z-10">
        <!-- Header -->
        <div class="text-center mb-12 text-white">
          <span class="text-white/80 uppercase tracking-wider text-sm">Testimonial</span>
          <h2 class="text-2xl sm:text-4xl font-bold mt-2">
            Apa Kata <span class="text-secondary">Partner Kami</span>?
          </h2>
          <p class="text-white/60 text-sm max-w-2xl mx-auto mt-2">
            Mereka telah merasakan dampak nyata setelah bekerja sama dengan SJI
          </p>
        </div>

        <!-- Slider Container -->
        <div class="max-w-5xl mx-auto relative">
          <!-- Slide -->
          <div class="overflow-hidden rounded-3xl">
            <div
              class="flex transition-transform duration-700 ease-in-out"
              :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
              @mouseenter="pauseAutoSlide"
              @mouseleave="resumeAutoSlide"
            >
              <div
                v-for="(item, idx) in testimonials"
                :key="idx"
                class="w-full flex-shrink-0 px-4 sm:px-6"
              >
                <div
                  class="bg-white/10 backdrop-blur-xl p-6 sm:p-8 md:p-10 rounded-3xl border border-white/20"
                >
                  <div class="flex flex-col md:flex-row items-start gap-6 md:gap-10">
                    <!-- Avatar + Identitas -->
                    <div
                      class="flex-shrink-0 w-full md:w-auto flex flex-col items-center md:items-start gap-3"
                    >
                      <!-- Foto (jika ada) atau Avatar dengan inisial -->
                      <div class="relative">
                        <img
                          v-if="item.photo"
                          :src="item.photo"
                          :alt="item.name"
                          class="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-secondary shadow-xl"
                        />
                        <div
                          v-else
                          class="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-secondary rounded-full flex items-center justify-center text-3xl sm:text-4xl font-bold text-white shadow-xl"
                        >
                          {{ item.initials }}
                        </div>
                        <!-- Badge Rating di atas avatar -->
                        <div
                          class="absolute -bottom-2 -right-2 bg-white rounded-full px-2 py-0.5 shadow-lg flex items-center gap-1"
                        >
                          <i class="fas fa-star text-yellow-400 text-xs"></i>
                          <span class="text-xs font-bold text-gray-800">{{ item.rating }}</span>
                        </div>
                      </div>

                      <!-- Nama & Brand -->
                      <div class="text-center md:text-left">
                        <h4 class="font-bold text-white text-lg">{{ item.name }}</h4>
                        <p class="text-white/70 text-sm">{{ item.position }}</p>
                        <div class="flex items-center gap-2 mt-1">
                          <span class="text-xs font-semibold text-secondary">{{ item.brand }}</span>
                          <!-- Logo brand jika ada -->
                          <img
                            v-if="item.brandLogo"
                            :src="item.brandLogo"
                            alt="brand"
                            class="h-6 w-auto object-contain opacity-80"
                          />
                        </div>
                      </div>
                    </div>
                    <!-- Testimonial Teks + Hasil -->
                    <div class="flex-1 text-white">
                      <i
                        class="fas fa-quote-left text-2xl sm:text-3xl text-secondary/30 mb-2 block"
                      ></i>
                      <p class="text-xs sm:text-sm md:text-base leading-relaxed italic">
                        "{{ item.text }}"
                      </p>

                      <!-- Hasil Konkret (Angka) - Lebih kecil di mobile -->
                      <div class="mt-2 sm:mt-3 flex flex-wrap items-center gap-1.5 sm:gap-3">
                        <div
                          v-for="result in item.results"
                          :key="result.label"
                          class="flex items-center gap-1 bg-white/10 rounded-full px-2 sm:px-3 py-1 sm:py-1.5"
                        >
                          <i :class="[result.icon, 'text-secondary text-[10px] sm:text-xs']"></i>
                          <span class="text-[10px] sm:text-xs font-semibold text-white">{{
                            result.value
                          }}</span>
                          <span class="text-[9px] sm:text-xs text-white/70">{{
                            result.label
                          }}</span>
                        </div>
                      </div>

                      <!-- Rating Bintang - Lebih kecil di mobile -->
                      <div class="mt-2 sm:mt-3 flex items-center gap-1.5">
                        <div class="flex text-yellow-400 text-[10px] sm:text-sm">
                          <i
                            v-for="n in 5"
                            :key="n"
                            class="fas fa-star"
                            :class="n <= item.rating ? 'text-yellow-400' : 'text-white/20'"
                          ></i>
                        </div>
                        <span class="text-[9px] sm:text-xs text-white/70"
                          >{{ item.rating }} / 5.0</span
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Tombol Navigasi -->
          <button
            @click="prevSlide"
            class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-5 bg-white/20 hover:bg-white/40 p-2 sm:p-3 rounded-full text-white transition-all z-10 backdrop-blur-sm"
            aria-label="Previous"
          >
            <i class="fas fa-chevron-left text-sm sm:text-base"></i>
          </button>
          <button
            @click="nextSlide"
            class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-5 bg-white/20 hover:bg-white/40 p-2 sm:p-3 rounded-full text-white transition-all z-10 backdrop-blur-sm"
            aria-label="Next"
          >
            <i class="fas fa-chevron-right text-sm sm:text-base"></i>
          </button>

          <!-- Indikator Dot -->
          <div class="flex justify-center gap-2 mt-6">
            <button
              v-for="(item, idx) in testimonials"
              :key="idx"
              @click="goToSlide(idx)"
              class="h-2 rounded-full transition-all duration-300"
              :class="
                currentSlide === idx ? 'bg-secondary w-8' : 'bg-white/30 hover:bg-white/50 w-2'
              "
            ></button>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gradient-to-br from-primary/5 to-gray-50">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Siap Membawa <span class="text-primary">Brand Anda</span> ke Level Berikutnya?
          </h2>
          <p class="text-lg text-gray-600 mb-8">Diskusikan ide produk anda dengan tim ahli kami</p>
          <button
            @click="goToContact"
            class="bg-secondary text-gray-900 px-10 py-4 rounded-lg font-semibold hover:bg-secondary-dark transition-all transform hover:scale-105 shadow-lg"
          >
            Hubungi Sekarang <i class="fas fa-arrow-right ml-2"></i>
          </button>
          <p class="text-sm text-gray-500 mt-4">*Respon dalam waktu 2x24 jam</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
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
import CounterAnimation from '@/components/common/CounterAnimation.vue'
import ProductCarousel from '@/components/common/ProductCarousel.vue'
import { useIntersectionObserver } from '@/composables/useIntersectionObserver'
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

// Import gambar trust badges
import bpomImage from '@/assets/images/trust_badges/BPOM.webp'
import gmpImage from '@/assets/images/trust_badges/GMP.webp'
import haccpImage from '@/assets/images/trust_badges/HACCP.webp'
import nkvImage from '@/assets/images/trust_badges/NKV.webp'
import halalImage from '@/assets/images/trust_badges/Sertifikasi-Halal.webp'

// ===== IMPORT GAMBAR FACILITY =====
import facility1 from '@/assets/images/facility/1.webp'
import facility2 from '@/assets/images/facility/2.webp'
import facility3 from '@/assets/images/facility/3.webp'
import facility4 from '@/assets/images/facility/4.webp'
import facility5 from '@/assets/images/facility/5.webp'
import facility6 from '@/assets/images/facility/6.webp'
import facility7 from '@/assets/images/facility/7.webp'

import problemLegal from '@/assets/images/illustrations/problem-legal.webp'
import problemRd from '@/assets/images/illustrations/problem-rd.webp'
import problemScale from '@/assets/images/illustrations/problem-scale.webp'
import problemTime from '@/assets/images/illustrations/problem-time.webp'

// ===== IMPORT GAMBAR SOLUTIONS =====
import solutionIde from '@/assets/images/illustrations/solution-ide.webp'
import solutionIzin from '@/assets/images/illustrations/solution-izin.webp'
import solutionRasa from '@/assets/images/illustrations/solution-rasa.webp'
import solutionScale from '@/assets/images/illustrations/solution-scale.webp'

const router = useRouter()

// --- Intersection Observers untuk animasi scroll ---
const { isIntersecting: problemsVisible, targetRef: problemsSectionRef } = useIntersectionObserver({
  threshold: 0.2,
})
const { isIntersecting: solutionsVisible, targetRef: solutionsSectionRef } =
  useIntersectionObserver({ threshold: 0.2 })
const { isIntersecting: galleryVisible, targetRef: gallerySectionRef } = useIntersectionObserver({
  threshold: 0.2,
})
const { isIntersecting: testimonialVisible, targetRef: testimonialSectionRef } =
  useIntersectionObserver({ threshold: 0.2 })
const { isIntersecting: isStatsVisible, targetRef: statsSectionRef } = useIntersectionObserver({
  threshold: 0.3,
})

// --- Data ---
const trustBadges = [
  {
    id: 1,
    name: 'Terdaftar BPOM',
    image: bpomImage,
  },
  {
    id: 2,
    name: 'GMP Standard',
    image: gmpImage,
  },
  {
    id: 3,
    name: 'HACCP Certified',
    image: haccpImage,
  },
  {
    id: 4,
    name: 'Sertifikasi Halal',
    image: halalImage,
  },
  {
    id: 5,
    name: 'NKV Certified',
    image: nkvImage,
  },
]

const problems = [
  {
    title: 'Skala Produksi',
    description: 'Permintaan naik tapi kapasitas terbatas?',
    icon: 'fas fa-chart-line',
    image: problemScale,
  },
  {
    title: 'R&D Terbatas',
    description: 'Mau produk unik tapi tim belum siap?',
    icon: 'fas fa-flask',
    image: problemRd,
  },
  {
    title: 'Perizinan Ribet',
    description: 'Pusing dengan BPOM, Halal, dan legalitas?',
    icon: 'fas fa-file-alt',
    image: problemLegal,
  },
  {
    title: 'Time to Market',
    description: 'Proses produksi terlalu lama?',
    icon: 'fas fa-clock',
    image: problemTime,
  },
]

const solutions = [
  {
    title: 'Dari Ide ke Pasar Tanpa Pusing Pabrik',
    description: 'Kami urus produksi dari A sampai Z, Anda tinggal jual.',
    benefit: 'Mulai dari konsep, riset resep, produksi, hingga packing—kami tangani semua.',
    icon: 'fas fa-industry',
    image: solutionIde,
  },
  {
    title: 'Rasa yang Pas di Lidah Konsumen',
    description: 'Tim R&D kami ciptakan resep yang cocok dengan selera target pasar Anda.',
    benefit: 'Kami ciptakan rasa yang bikin konsumen ketagihan dan brand Anda makin dicari.',
    icon: 'fas fa-flask',
    image: solutionRasa,
  },
  {
    title: 'Izin BPOM & Halal Kami Bantu',
    description: 'Pendampingan legalitas hingga sertifikat siap, tanpa ribet.',
    benefit: 'Dari pengurusan BPOM hingga sertifikat Halal—kami dampingi sampai terbit.',
    icon: 'fas fa-file-signature',
    image: solutionIzin,
  },
  {
    title: 'Mulai Kecil, Scale Up Kapan Saja',
    description: 'MOQ rendah untuk start-up, kapasitas besar untuk brand yang sudah besar.',
    benefit: 'Mulai dari 1.000 pcs, scale up produksi hingga 10 ton/hari saat bisnis Anda tumbuh.',
    icon: 'fas fa-chart-line',
    image: solutionScale,
  },
]

const productCategories = [
  {
    icon: 'fas fa-drumstick-bite',
    title: 'Abon & Protein',
    description: 'Olahan daging premium berkualitas tinggi',
    image: abonImage,
    badge: 'Best Seller',
    count: '5 varian',
    tag: 'Premium',
  },
  {
    icon: 'fas fa-snowflake',
    title: 'Frozen Fruit',
    description: 'Buah beku segar siap olah untuk industri',
    image: frozenImage,
    badge: 'Populer',
    count: '8 varian',
    tag: 'Segar',
  },
  {
    icon: 'fas fa-apple-alt',
    title: 'Savory Filling',
    description: 'Isian gurih premium untuk bakery & pastry',
    image: fillingImage,
    badge: 'Favorite',
    count: '6 varian',
    tag: 'Gurih',
  },
  {
    icon: 'fas fa-leaf',
    title: 'Natural Sweetener',
    description: 'Gula aren & kelapa asli tanpa pemanis buatan',
    image: sweetenerImage,
    badge: 'Organik',
    count: '4 varian',
    tag: 'Natural',
  },
  {
    icon: 'fas fa-seedling',
    title: 'Roasted Peanut',
    description: 'Kacang sangrai pilihan dengan cita rasa premium',
    image: peanutImage,
    badge: 'Crispy',
    count: '3 varian',
    tag: 'Renyah',
  },
  {
    icon: 'fas fa-cube',
    title: 'Gula Aren Semut',
    description: 'Gula aren kristal alami untuk minuman & masakan',
    image: gulaArenSemut,
    badge: 'Natural',
    count: '2 ukuran',
    tag: 'Kristal',
  },
  {
    icon: 'fas fa-tint',
    title: 'Gula Aren Cair',
    description: 'Gula aren cair premium untuk minuman & saus',
    image: gulaArenCair,
    badge: 'Liquid Gold',
    count: '3 ukuran',
    tag: 'Cair',
  },
  {
    icon: 'fas fa-cube',
    title: 'Gula Aren Cetak',
    description: 'Gula aren cetak tradisional untuk kebutuhan rumah tangga',
    image: gulaArenCetak,
    badge: 'Tradisional',
    count: '2 ukuran',
    tag: 'Cetak',
  },
  {
    icon: 'fas fa-tint',
    title: 'Gula Kelapa Cair',
    description: 'Gula kelapa cair murni untuk aneka olahan',
    image: gulaKelapaCair,
    badge: 'Murni',
    count: '3 ukuran',
    tag: 'Cair',
  },
  {
    icon: 'fas fa-cube',
    title: 'Gula Kelapa Cetak',
    description: 'Gula kelapa cetak berkualitas untuk kebutuhan sehari-hari',
    image: gulaKelapaCetak,
    badge: 'Asli',
    count: '2 ukuran',
    tag: 'Cetak',
  },
  {
    icon: 'fas fa-powder',
    title: 'Gula Kelapa Powder',
    description: 'Gula kelapa bubuk instan untuk minuman & baking',
    image: gulaKelapaPowder,
    badge: 'Instan',
    count: '2 ukuran',
    tag: 'Bubuk',
  },
]

const stats = [
  { number: '1+', label: 'Ton/hari' },
  { number: '12', label: 'Bulan shelf life' },
  { number: '4', label: 'Sertifikasi' },
  { number: '100+', label: 'Brand dipercaya' },
]

const testimonials = [
  {
    initials: 'R',
    name: 'Rina Kusuma',
    position: 'Owner',
    brand: 'Bakery Rina',
    brandLogo: null, // bisa diisi dengan path logo
    photo: null, // bisa diisi dengan path foto
    rating: 5,
    text: 'SJI membantu kami mengembangkan 3 varian filling baru yang langsung laris di pasaran. Proses R&D cepat, dan hasil produksi konsisten. Kami bahkan bisa menekan biaya produksi hingga 25%.',
    results: [
      { icon: 'fas fa-chart-line', value: '25%', label: 'efisiensi biaya' },
      { icon: 'fas fa-clock', value: '3x', label: 'lebih cepat' },
    ],
  },
  {
    initials: 'A',
    name: 'Andi Pratama',
    position: 'Founder',
    brand: 'SpiceBites',
    brandLogo: null,
    photo: null,
    rating: 4.9,
    text: 'Pendampingan perizinan dari SJI sangat luar biasa. Produk kami mendapatkan sertifikasi Halal dan BPOM MD dalam waktu 2 bulan, yang biasanya makan waktu 6 bulan lebih.',
    results: [
      { icon: 'fas fa-file-signature', value: '2 bulan', label: 'perizinan beres' },
      { icon: 'fas fa-rocket', value: '1 bulan', label: 'go to market' },
    ],
  },
  {
    initials: 'S',
    name: 'Sarah Wijaya',
    position: 'Brand Owner',
    brand: 'Surabaya Snack',
    brandLogo: null,
    photo: null,
    rating: 5,
    text: 'Kualitas produk SJI konsisten dari batch ke batch. Kami sudah 2 tahun bekerja sama dan tidak pernah kecewa. Tim mereka selalu responsif dan solutif.',
    results: [
      { icon: 'fas fa-calendar-check', value: '2+ tahun', label: 'kerjasama' },
      { icon: 'fas fa-boxes', value: '500+', label: 'produk terjual' },
    ],
  },
]

// ===== FACILITY IMAGES =====
const baseFacilityImages = [
  { src: facility1, alt: 'Fasilitas Produksi 1' },
  { src: facility2, alt: 'Fasilitas Produksi 2' },
  { src: facility3, alt: 'Fasilitas Produksi 3' },
  { src: facility4, alt: 'Fasilitas Produksi 4' },
  { src: facility5, alt: 'Fasilitas Produksi 5' },
  { src: facility6, alt: 'Fasilitas Produksi 6' },
  { src: facility7, alt: 'Fasilitas Produksi 7' },
]

const extendedFacilityImages = [
  ...baseFacilityImages,
  { src: facility1, alt: 'Fasilitas Produksi 1' },
  { src: facility3, alt: 'Fasilitas Produksi 3' },
  { src: facility5, alt: 'Fasilitas Produksi 5' },
  { src: facility2, alt: 'Fasilitas Produksi 2' },
]

// ===== MASONRY GRID HELPER =====
const getMasonrySize = (index) => {
  const patterns = ['large', 'tall', 'wide', 'small', 'tall', 'wide', 'large']
  return patterns[index % patterns.length]
}

// --- Fungsi Navigasi ---
const goToContact = () => router.push('/contact')
const goToServices = () => router.push('/services')
const goToProducts = () => router.push('/products')
const scrollDown = () => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })

const currentSlide = ref(0)
const totalSlides = testimonials.length
let slideInterval = null

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % totalSlides
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + totalSlides) % totalSlides
}

const goToSlide = (index) => {
  currentSlide.value = index
}

// Auto-slide
const startAutoSlide = () => {
  slideInterval = setInterval(nextSlide, 5000)
}

const pauseAutoSlide = () => {
  if (slideInterval) clearInterval(slideInterval)
}

const resumeAutoSlide = () => {
  if (slideInterval) clearInterval(slideInterval)
  startAutoSlide()
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  if (slideInterval) clearInterval(slideInterval)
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

@keyframes bounce-slow {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}
.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}

/* Animasi Marquee yang lebih smooth */
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 25s linear infinite;
  width: max-content;
  will-change: transform;
}

/* Hover pause dengan transisi halus */
.animate-marquee:hover {
  animation-play-state: paused;
  transition: animation-play-state 0.3s;
}

/* ===== MASONRY GRID STYLES ===== */
.masonry-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  grid-auto-rows: 220px;
  grid-auto-flow: dense;
}

.masonry-item {
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  background: #f3f4f6;
}

/* Ukuran bervariasi hanya untuk desktop */
.masonry-item.tall {
  grid-row: span 2;
  grid-column: span 1;
}
.masonry-item.wide {
  grid-row: span 1;
  grid-column: span 2;
}
.masonry-item.large {
  grid-row: span 2;
  grid-column: span 2;
}
.masonry-item.small {
  grid-row: span 1;
  grid-column: span 1;
}

/* ===== RESPONSIVE ===== */

/* Tablet: 3 kolom */
@media (max-width: 1024px) {
  .masonry-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    grid-auto-rows: 200px;
  }
  /* Tetap gunakan variasi ukuran di tablet */
  .masonry-item.tall {
    grid-row: span 2;
    grid-column: span 1;
  }
  .masonry-item.wide {
    grid-row: span 1;
    grid-column: span 2;
  }
  .masonry-item.large {
    grid-row: span 2;
    grid-column: span 2;
  }
  .masonry-item.small {
    grid-row: span 1;
    grid-column: span 1;
  }
}

/* Mobile: 2 kolom, semua seragam */
@media (max-width: 640px) {
  .masonry-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    grid-auto-rows: 140px;
    grid-auto-flow: row; /* matikan dense agar urutan rapi */
  }

  .masonry-item {
    border-radius: 8px;
  }

  /* Reset semua variasi ukuran di mobile - semua menjadi span 1 */
  .masonry-item.tall,
  .masonry-item.wide,
  .masonry-item.large,
  .masonry-item.small {
    grid-row: span 1;
    grid-column: span 1;
  }
}

/* Mobile sangat kecil (≤ 375px) */
@media (max-width: 375px) {
  .masonry-grid {
    gap: 6px;
    grid-auto-rows: 120px;
  }
}
</style>
