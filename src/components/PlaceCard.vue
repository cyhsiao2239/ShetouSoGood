<script setup>
defineProps({
  place: { type: Object, required: true },
})
</script>

<template>
  <article class="card place-card h-100">
    <div class="card-body d-flex flex-column p-4">
      <p v-if="place.category" class="place-category mb-2">{{ place.category }}</p>
      <h3 class="h5 card-title fw-bold">{{ place.name }}</h3>
      <p class="card-text">{{ place.description }}</p>
      <p v-if="place.address" class="place-address mb-2">
        <span class="fw-bold">地址</span>｜{{ place.address }}
      </p>
      <p v-if="place.note" class="place-note small mb-4">{{ place.note }}</p>
      <div class="d-flex flex-wrap gap-2 mt-auto">
        <a
          v-if="place.websiteUrl"
          class="btn btn-success btn-sm"
          :href="place.websiteUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ place.websiteLabel ?? '官方資訊' }}
          <span class="visually-hidden">：{{ place.name }}</span>
        </a>
        <a
          v-if="place.mapUrl"
          class="btn btn-outline-success btn-sm"
          :href="place.mapUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ place.mapActionLabel ?? '查看地圖路線' }}
          <span class="visually-hidden">：{{ place.name }}</span>
        </a>
      </div>
    </div>
  </article>
</template>
