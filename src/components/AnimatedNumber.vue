<template>
  <span>{{ displayed }}</span>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const props = defineProps({ to: { type: Number, default: 0 } })
const displayed = ref(0)

function animate(target) {
  const start = displayed.value
  const diff = target - start
  const duration = 800
  const startTime = performance.now()
  function step(now) {
    const t = Math.min((now - startTime) / duration, 1)
    const ease = 1 - Math.pow(1 - t, 3)
    displayed.value = Math.round(start + diff * ease)
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

onMounted(() => animate(props.to))
watch(() => props.to, (v) => animate(v))
</script>
