<template>
  <section
    class="relative min-h-screen flex items-center bg-gradient-to-br from-primary to-primary-dark"
  >
    <div class="absolute inset-0 bg-black opacity-20"></div>
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="max-w-4xl mx-auto text-center text-white">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up">
          {{ title }}
        </h1>
        <p
          class="text-lg sm:text-xl mb-8 opacity-90 animate-fade-in-up"
          style="animation-delay: 0.1s"
        >
          {{ subtitle }}
        </p>
        <div
          class="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style="animation-delay: 0.2s"
        >
          <button
            @click="$emit('primaryClick')"
            class="btn btn-primary bg-white text-primary hover:bg-gray-100"
          >
            {{ primaryText }}
          </button>
          <button
            @click="$emit('secondaryClick')"
            class="btn btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-primary"
          >
            {{ secondaryText }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String,
  primaryText: String,
  secondaryText: String,
})

defineEmits(['primaryClick', 'secondaryClick'])
</script>
