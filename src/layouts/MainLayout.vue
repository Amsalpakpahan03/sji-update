<template>
  <div class="app">
    <LoadingScreen />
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
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import BackToTop from '@/components/common/BackToTop.vue'
import LoadingScreen from '@/components/common/LoadingScreen.vue'
import WhatsAppFloat from '@/components/common/WhatsAppFloat.vue'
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
