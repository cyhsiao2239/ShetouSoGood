<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import pearlGuavaPhoto from '../assets/pearl-guava-reference.jpg'

defineProps({
  tips: { type: Array, required: true },
})

const track = ref(null)
const activeIndex = ref(0)
const progress = ref(0)
const photoRotation = ref(0)
let scrollFrame = 0

const updateScrollState = () => {
  if (scrollFrame) return

  scrollFrame = window.requestAnimationFrame(() => {
    const element = track.value
    if (!element) {
      scrollFrame = 0
      return
    }

    const maxScroll = element.scrollWidth - element.clientWidth
    progress.value = maxScroll > 0 ? element.scrollLeft / maxScroll : 0
    photoRotation.value = progress.value * 360

    const cards = [...element.querySelectorAll('[data-guava-step]')]
    if (!cards.length) {
      activeIndex.value = 0
      scrollFrame = 0
      return
    }

    const viewportCenter = element.scrollLeft + element.clientWidth / 2
    activeIndex.value = cards.reduce((closestIndex, card, index) => {
      const closestCard = cards[closestIndex]
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - viewportCenter)
      const closestDistance = Math.abs(closestCard.offsetLeft + closestCard.offsetWidth / 2 - viewportCenter)
      return distance < closestDistance ? index : closestIndex
    }, 0)

    scrollFrame = 0
  })
}

const scrollToStep = (index) => {
  const element = track.value
  const card = element?.querySelectorAll('[data-guava-step]')[index]
  if (!element || !card) return

  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  element.scrollTo({ left: card.offsetLeft, behavior })
}

onMounted(() => {
  window.addEventListener('resize', updateScrollState)
  updateScrollState()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScrollState)
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame)
})
</script>

<template>
  <div class="guava-picker">
    <div class="guava-picker__story">
      <figure class="guava-picker__fruit-panel">
        <div class="guava-picker__fruit-frame">
          <img
            :src="pearlGuavaPhoto"
            :style="{ transform: `rotate(${photoRotation}deg)` }"
            alt="珍珠芭樂的整顆果實"
          />
        </div>
        <figcaption class="guava-picker__fruit-caption">
          <strong>珍珠芭樂</strong>
          <span>滑動技巧，看看不同挑選重點。</span>
        </figcaption>
      </figure>

      <div class="guava-picker__guide">
        <div class="guava-picker__heading">
          <p class="section-eyebrow mb-1">芭樂挑選小技巧</p>
          <p class="guava-picker__hint mb-0">左右滑動、按箭頭或使用鍵盤方向鍵。</p>
          <div class="guava-picker__progress" role="progressbar" aria-label="芭樂挑選技巧瀏覽進度" :aria-valuenow="Math.round(progress * 100)" aria-valuemin="0" aria-valuemax="100">
            <span :style="{ width: `${progress * 100}%` }"></span>
          </div>
        </div>

        <div
          ref="track"
          class="guava-picker__track"
          role="region"
          aria-label="芭樂挑選技巧，左右滑動瀏覽"
          tabindex="0"
          @scroll.passive="updateScrollState"
        >
          <article
            v-for="(tip, index) in tips"
            :key="tip.title"
            data-guava-step
            class="guava-picker__step"
            :class="{ 'guava-picker__step--active': activeIndex === index }"
            :aria-current="activeIndex === index ? 'step' : undefined"
          >
            <span class="guava-picker__number">0{{ index + 1 }}</span>
            <span class="tip-icon" aria-hidden="true">✦</span>
            <h3 class="h4 fw-bold">{{ tip.title }}</h3>
            <p class="mb-0">{{ tip.detail }}</p>
          </article>
        </div>

        <div class="guava-picker__footer">
          <span class="guava-picker__counter" aria-live="polite">{{ activeIndex + 1 }} / {{ tips.length }}</span>
          <div class="guava-picker__controls">
            <button
              class="guava-picker__control"
              type="button"
              aria-label="上一個挑選技巧"
              :disabled="activeIndex === 0"
              @click="scrollToStep(activeIndex - 1)"
            >
              ←
            </button>
            <button
              class="guava-picker__control"
              type="button"
              aria-label="下一個挑選技巧"
              :disabled="activeIndex === tips.length - 1"
              @click="scrollToStep(activeIndex + 1)"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
