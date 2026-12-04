<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  places: { type: Array, required: true },
})

const categories = ['全部', ...new Set(props.places.map((place) => place.category))]
const activeCategory = ref('全部')
const selectedPlace = ref(props.places.find((place) => place.id === 'weixiang') ?? props.places[0] ?? null)
const zoom = ref(1)
const mapBounds = {
  west: 120.572,
  east: 120.626,
  south: 23.871,
  north: 23.926,
}

const getMapPosition = (place) => ({
  x: ((place.longitude - mapBounds.west) / (mapBounds.east - mapBounds.west)) * 100,
  y: ((mapBounds.north - place.latitude) / (mapBounds.north - mapBounds.south)) * 100,
})

const getPinStyle = (place) => {
  const position = getMapPosition(place)
  return { left: `${position.x}%`, top: `${position.y}%` }
}

const filteredPlaces = computed(() => {
  if (activeCategory.value === '全部') return props.places
  return props.places.filter((place) => place.category === activeCategory.value)
})

const pinGroups = computed(() => {
  const pending = filteredPlaces.value.filter(
    (place) => Number.isFinite(place.latitude) && Number.isFinite(place.longitude),
  )
  const groups = []
  const distanceLimit = 5.8 / zoom.value

  while (pending.length) {
    const places = [pending.shift()]
    let expanded = true

    while (expanded) {
      expanded = false
      for (let index = pending.length - 1; index >= 0; index -= 1) {
        const candidatePosition = getMapPosition(pending[index])
        const nearGroup = places.some((place) => {
          const position = getMapPosition(place)
          return Math.hypot(
            candidatePosition.x - position.x,
            (candidatePosition.y - position.y) * 0.75,
          ) < distanceLimit
        })

        if (nearGroup) {
          places.push(pending.splice(index, 1)[0])
          expanded = true
        }
      }
    }

    groups.push(places)
  }

  return groups.map((places) => ({
    key: places.map((place) => place.id).sort().join('-'),
    places,
    longitude: places.reduce((sum, place) => sum + place.longitude, 0) / places.length,
    latitude: places.reduce((sum, place) => sum + place.latitude, 0) / places.length,
  }))
})

const setCategory = (category) => {
  activeCategory.value = category
  if (!filteredPlaces.value.some((place) => place.id === selectedPlace.value?.id)) {
    selectedPlace.value = filteredPlaces.value[0] ?? null
  }
}

const selectPinGroup = (group) => {
  selectedPlace.value = group.places.find((place) => place.id === selectedPlace.value?.id)
    ?? group.places[0]
  if (group.places.length > 1) changeZoom(0.5)
}

const changeZoom = (amount) => {
  zoom.value = Math.min(2, Math.max(1, Math.round((zoom.value + amount) * 100) / 100))
}
</script>

<template>
  <div class="row g-4 align-items-stretch">
    <div class="col-lg-7">
      <div class="map-panel h-100">
        <div class="map-caption">
          <span class="badge rounded-pill text-bg-light">地點依地址座標排列・底圖為示意</span>
        </div>
        <div class="map-zoom-controls" aria-label="地圖縮放">
          <button type="button" aria-label="放大地圖" :disabled="zoom >= 2" @click="changeZoom(0.25)">+</button>
          <button type="button" aria-label="縮小地圖" :disabled="zoom <= 1" @click="changeZoom(-0.25)">−</button>
        </div>
        <div class="map-artboard" :style="{ width: `${zoom * 100}%` }">
          <svg
            class="map-artboard__drawing"
            viewBox="0 0 800 600"
            role="img"
            aria-label="社頭鄉示意圖：西側是高鐵與織襪園區，中間是台鐵社頭站，東側是八卦山脈、清水岩與月眉池"
          >
            <rect width="800" height="600" fill="#EAF6DF" />
            <path d="M560 0H800V600H640Q590 480 620 400Q570 300 590 200Q540 100 560 0Z" fill="#CDE8B4" />
            <path d="M650 40L690 0L730 40ZM720 150L770 96L800 150ZM690 260L740 206L790 260ZM720 380L770 326L800 380ZM660 500L710 446L760 500Z" fill="#A9D68A" stroke="#1D3A33" stroke-width="2.5" stroke-linejoin="round" />
            <ellipse cx="656" cy="360" rx="30" ry="18" fill="#8ED3E0" stroke="#1D3A33" stroke-width="3" />
            <path d="M32 0V600" stroke="#6F8F87" stroke-width="5" stroke-dasharray="14 10" />
            <path d="M128 0V600" stroke="#1D3A33" stroke-width="5" />
            <path d="M128 0V600" stroke="#FFF" stroke-width="2" stroke-dasharray="8 12" />
            <path d="M0 180H560M0 330H590M0 470H630" stroke="#D2AA70" stroke-width="7" />
            <path d="M0 180H560M0 330H590M0 470H630" stroke="#FFF" stroke-width="2" stroke-dasharray="8 10" />
            <path d="M370 100Q470 170 390 260T480 420" fill="none" stroke="#7FC8D0" stroke-width="8" />
            <text x="34" y="34" fill="#1D3A33" font-size="18" font-weight="700">北 ↑</text>
            <text x="146" y="300" fill="#1D3A33" font-size="18" font-weight="700">社頭市區</text>
            <text x="635" y="560" fill="#1D3A33" font-size="18" font-weight="700">八卦山脈</text>
            <text x="112" y="354" fill="#1D3A33" font-size="16" font-weight="700">台鐵社頭站</text>
            <text x="80" y="535" fill="#1D3A33" font-size="15" font-weight="700">高鐵彰化站</text>
          </svg>
          <button
            v-for="group in pinGroups"
            :key="group.key"
            class="map-pin"
            :class="{
              'map-pin--active': group.places.some((place) => selectedPlace?.id === place.id),
              'map-pin--cluster': group.places.length > 1,
            }"
            :style="{
              ...getPinStyle(group),
              '--pin-color': group.places[0].color,
            }"
            type="button"
            :aria-label="group.places.length > 1
              ? `${group.places.length} 個鄰近地點，點擊放大`
              : `${group.places[0].n}，${group.places[0].name}`"
            :aria-pressed="group.places.some((place) => selectedPlace?.id === place.id)"
            @click="selectPinGroup(group)"
          >
            {{ group.places.length > 1 ? `${group.places.length}+` : group.places[0].n }}
          </button>
        </div>
      </div>
    </div>

    <div class="col-lg-5">
      <div class="map-category-buttons d-flex flex-wrap gap-2 mb-3" aria-label="篩選地圖地點">
        <button
          v-for="category in categories"
          :key="category"
          class="btn btn-sm"
          :class="activeCategory === category ? 'btn-success' : 'btn-outline-success'"
          type="button"
          :aria-pressed="activeCategory === category"
          @click="setCategory(category)"
        >
          {{ category }}
        </button>
      </div>

      <article v-if="selectedPlace" class="map-detail card border-0 shadow-sm mb-3">
        <div class="card-body p-4">
          <p class="place-category mb-2">{{ selectedPlace.category }}</p>
          <h3 class="h4 fw-bold">{{ selectedPlace.name }}</h3>
          <p>{{ selectedPlace.description }}</p>
          <p class="small text-secondary mb-3">{{ selectedPlace.address }}</p>
          <div class="d-flex flex-wrap gap-2">
            <a
              class="btn btn-success"
              :href="selectedPlace.mapUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ selectedPlace.mapActionLabel ?? '用 Google 地圖導航' }}
            </a>
            <a
              v-if="selectedPlace.websiteUrl"
              class="btn btn-outline-success"
              :href="selectedPlace.websiteUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ selectedPlace.websiteLabel ?? '官方資訊' }}
            </a>
            <a
              v-if="selectedPlace.availabilityUrl"
              class="btn btn-outline-success"
              :href="selectedPlace.availabilityUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ selectedPlace.availabilityLabel ?? '查詢房況' }}
            </a>
          </div>
        </div>
      </article>

      <div class="map-place-list list-group" aria-label="地圖地點清單">
        <button
          v-for="place in filteredPlaces"
          :key="place.id"
          class="list-group-item list-group-item-action d-flex align-items-center gap-3"
          :class="{ active: selectedPlace?.id === place.id }"
          type="button"
          @click="selectedPlace = place"
        >
          <span class="map-list-number">{{ place.n }}</span>
          <span class="text-start">
            <span class="d-block fw-bold">{{ place.name }}</span>
            <span class="small">{{ place.category }}</span>
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
