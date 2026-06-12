import { onMounted, onUnmounted } from 'vue'

export function useMeta(options) {
  // Simpan title asli untuk restore
  const originalTitle = document.title
  
  onMounted(() => {
    // Set title
    if (options.title) {
      document.title = options.title
    }
    
    // Set meta tags
    if (options.meta && Array.isArray(options.meta)) {
      options.meta.forEach(meta => {
        let existingMeta = null
        
        if (meta.name) {
          existingMeta = document.querySelector(`meta[name="${meta.name}"]`)
        } else if (meta.property) {
          existingMeta = document.querySelector(`meta[property="${meta.property}"]`)
        }
        
        if (existingMeta) {
          existingMeta.setAttribute('content', meta.content)
        } else {
          const newMeta = document.createElement('meta')
          if (meta.name) newMeta.setAttribute('name', meta.name)
          if (meta.property) newMeta.setAttribute('property', meta.property)
          newMeta.setAttribute('content', meta.content)
          document.head.appendChild(newMeta)
        }
      })
    }
  })
  
  onUnmounted(() => {
    // Restore original title
    document.title = originalTitle
  })
}
