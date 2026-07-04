import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollAnimation(options = {}) {
  const isVisible = ref(false)
  const elementRef = ref(null)
  
  const defaultOptions = {
    threshold: 0.2,
    rootMargin: '0px',
    once: true,
    ...options
  }
  
  let observer = null
  
  onMounted(() => {
    if (!elementRef.value) return
    
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        if (defaultOptions.once && observer && elementRef.value) {
          observer.unobserve(elementRef.value)
        }
      } else if (!defaultOptions.once) {
        isVisible.value = false
      }
    }, {
      threshold: defaultOptions.threshold,
      rootMargin: defaultOptions.rootMargin
    })
    
    observer.observe(elementRef.value)
  })
  
  onUnmounted(() => {
    if (observer && elementRef.value) {
      observer.unobserve(elementRef.value)
      observer.disconnect()
    }
  })
  
  return { isVisible, elementRef }
}
