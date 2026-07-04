import { onMounted, onUnmounted, ref } from 'vue'

export function useIntersectionObserver(options = {}) {
  const isIntersecting = ref(false)
  const targetRef = ref(null)

  const defaultOptions = {
    threshold: 0.3,
    rootMargin: '0px',
    ...options
  }

  let observer = null

  onMounted(() => {
    if (typeof window === 'undefined' || !window.IntersectionObserver) return
    if (!targetRef.value) return

    observer = new IntersectionObserver(([entry]) => {
      isIntersecting.value = entry.isIntersecting
    }, defaultOptions)

    observer.observe(targetRef.value)
  })

  onUnmounted(() => {
    if (observer && targetRef.value) {
      observer.unobserve(targetRef.value)
      observer.disconnect()
    }
  })

  return { isIntersecting, targetRef }
}
