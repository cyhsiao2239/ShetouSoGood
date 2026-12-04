<script setup>
import { ref } from 'vue'

defineProps({
  activeSection: { type: String, default: '' },
  scrollProgress: { type: Number, default: 0 },
})

const menuOpen = ref(false)

const navigation = [
  { id: 'eat', label: '吃喝採果', sections: ['eat', 'guava'] },
  { id: 'sock', label: '織襪與物產', sections: ['sock', 'market'] },
  { id: 'sights', label: '慢活景點', sections: ['sights'] },
  { id: 'festival', label: '節慶交通', sections: ['festival', 'dock'] },
]

const closeMenu = () => {
  menuOpen.value = false
}
</script>

<template>
  <header class="site-header">
      <nav class="navbar navbar-expand-md navbar-dark container py-2" aria-label="主要導覽">
      <a class="navbar-brand d-flex align-items-center gap-2 fw-black" href="#top" @click="closeMenu">
        <span class="brand-mark" aria-hidden="true">芭</span>
        <span>社頭島</span>
      </a>
      <button
        class="navbar-toggler"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="site-menu"
        aria-label="切換導覽選單"
        @click="menuOpen = !menuOpen"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="site-menu" class="collapse navbar-collapse" :class="{ show: menuOpen }">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          <li v-for="item in navigation" :key="item.id" class="nav-item">
            <a
              class="nav-link"
              :class="{ 'nav-link--active': item.sections.includes(activeSection) }"
              :href="`#${item.id}`"
              :aria-current="item.sections.includes(activeSection) ? 'location' : undefined"
              @click="closeMenu"
            >
              {{ item.label }}
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link nav-link--magazine" href="./magazine.html" @click="closeMenu">社頭雜誌</a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link nav-link--highlight"
              :class="{ 'nav-link--active': activeSection === 'map' }"
              href="#map"
              :aria-current="activeSection === 'map' ? 'location' : undefined"
              @click="closeMenu"
            >
              迷你地圖
            </a>
          </li>
        </ul>
      </div>
    </nav>
    <div class="site-header__progress" aria-hidden="true">
      <span :style="{ width: `${scrollProgress}%` }"></span>
    </div>
  </header>
</template>
