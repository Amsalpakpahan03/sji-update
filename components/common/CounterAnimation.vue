<template>
  <div class="text-center group cursor-pointer" @click="$emit('click')">
    <div
      class="text-4xl font-bold mb-2 group-hover:scale-110 transition-all inline-block"
      :class="numberClass"
    >
      {{ animatedValue }}
    </div>
    <div class="text-white/80 text-sm">{{ label }}</div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'

const props = defineProps({
  targetValue: {
    type: [Number, String],
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  suffix: {
    type: String,
    default: '',
  },
  isInView: {
    type: Boolean,
    default: false,
  },
  numberClass: {
    type: String,
    default: 'text-white',
  },
})

const emit = defineEmits(['click'])

const animatedValue = ref(0)
const hasAnimated = ref(false)

// Parse target value (handle "100+" menjadi 100)
const getNumericValue = () => {
  const value = props.targetValue.toString()
  const match = value.match(/\d+/)
  return match ? parseInt(match[0]) : 0
}

const animateValue = () => {
  if (hasAnimated.value) return

  const target = getNumericValue()
  if (target === 0) return

  hasAnimated.value = true
  const duration = 2000 // 2 detik
  const stepTime = 20 // update setiap 20ms
  const steps = duration / stepTime
  const increment = target / steps
  let current = 0

  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      current = target
      clearInterval(timer)
    }

    // Format dengan suffix
    const value = Math.floor(current)
    const suffix = props.targetValue.toString().replace(/\d+/g, '')
    animatedValue.value = value + suffix
  }, stepTime)
}

// Watch isInView untuk memulai animasi
watch(
  () => props.isInView,
  (newValue) => {
    if (newValue && !hasAnimated.value) {
      animateValue()
    }
  },
)

// Jika component sudah terlihat saat mount
onMounted(() => {
  if (typeof window !== 'undefined' && props.isInView && !hasAnimated.value) {
    animateValue()
  }
})
</script>
