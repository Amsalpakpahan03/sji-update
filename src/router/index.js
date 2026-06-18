import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Beranda - SJI Food Manufacture' },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'Tentang Kami - SJI Food Manufacture' },
    },
    {
      path: '/services',
      name: 'services',
      component: () => import('../views/ServicesPage.vue'),
      meta: { title: 'Layanan - SJI Food Manufacture' },
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('../views/ProductsPage.vue'),
      meta: { title: 'Produk - SJI Food Manufacture' },
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactPage.vue'),
      meta: { title: 'Kontak - SJI Food Manufacture' },
    },
  ],
  // Ini yang penting: scroll ke atas setiap ganti halaman
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  },
})

// Update document title based on route
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'SJI Food Manufacture'
  next()
})

export default router
