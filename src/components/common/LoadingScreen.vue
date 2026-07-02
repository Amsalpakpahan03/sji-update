<template>
  <div v-if="loading" class="fixed inset-0 bg-white z-[9999] flex items-center justify-center">
    <div class="text-center">
      <img src="/logo.svg" alt="Logo" class="h-20 w-20 object-contain mb-2" />
      <p class="text-sm text-gray-500">Loading...</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const loading = ref(true)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 500)
})
</script>
