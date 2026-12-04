<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import GuideMascot from './GuideMascot.vue'

const content = ref(null)
const isVisible = ref(false)
let observer

defineProps({
  id: { type: String, required: true },
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  tone: { type: String, default: 'plain' },
  mascotText: { type: String, default: '我是芭襪，這一站也陪你慢慢逛。' },
  wave: { type: Boolean, default: true },
})

onMounted(() => {
  if (!('IntersectionObserver' in window)) {
    isVisible.value = true
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        isVisible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.05, rootMargin: '0px 0px -8% 0px' },
  )

  if (content.value) observer.observe(content.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section :id="id" class="guide-section" :class="`guide-section--${tone}`">
    <div
      ref="content"
      class="container guide-section__content py-5 py-lg-6"
      :class="{ 'is-visible': isVisible }"
    >
      <div class="mascot-greeting">
        <GuideMascot />
        <p class="mascot-bubble mb-0">{{ mascotText }}</p>
      </div>
      <header class="section-heading mb-4 mb-lg-5">
        <p v-if="eyebrow" class="section-eyebrow mb-2">{{ eyebrow }}</p>
        <h2 class="display-6 fw-bold mb-3">{{ title }}</h2>
        <p v-if="description" class="section-description mb-0">{{ description }}</p>
      </header>
      <slot />
    </div>
    <div v-if="wave" class="section-wave" aria-hidden="true">
      <svg class="wave-layer wave-layer--back" viewBox="0 0 1600 80" preserveAspectRatio="none">
        <path d="M0 30 Q100 8 200 30 T400 30 T600 30 T800 30 T1000 30 T1200 30 T1400 30 T1600 30 V80 H0Z" />
      </svg>
      <svg class="wave-layer wave-layer--middle" viewBox="0 0 1600 80" preserveAspectRatio="none">
        <path d="M0 44 Q100 22 200 44 T400 44 T600 44 T800 44 T1000 44 T1200 44 T1400 44 T1600 44 V80 H0Z" />
      </svg>
      <svg class="wave-layer wave-layer--front" viewBox="0 0 1600 80" preserveAspectRatio="none">
        <path d="M0 58 Q100 40 200 58 T400 58 T600 58 T800 58 T1000 58 T1200 58 T1400 58 T1600 58 V80 H0Z" />
      </svg>
    </div>
  </section>
</template>
