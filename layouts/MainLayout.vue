<template>
  <div class="app">
    <AppHeader />
    <main class="main-content">
      <slot />
    </main>
    <AppFooter />
    <BackToTop />
    <WhatsAppFloat />
  </div>
</template>

<script setup>
import BackToTop from '@/components/common/BackToTop.vue'
import WhatsAppFloat from '@/components/common/WhatsAppFloat.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.main-content {
  flex: 1;
}
</style>
