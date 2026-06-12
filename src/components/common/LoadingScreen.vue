<template>
  <div v-if="loading" class="fixed inset-0 bg-white z-[9999] flex items-center justify-center">
    <div class="text-center">
      <i class="fas fa-industry text-4xl text-primary mb-2"></i>
      <p class="text-sm text-gray-500">Loading...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(true)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 500)
})
</script>
