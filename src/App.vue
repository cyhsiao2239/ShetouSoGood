<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import DestinationMap from './components/DestinationMap.vue'
import GuavaPickingStory from './components/GuavaPickingStory.vue'
import GuideSection from './components/GuideSection.vue'
import PlaceCard from './components/PlaceCard.vue'
import SiteHeader from './components/SiteHeader.vue'
import festivalParkingMap from './assets/festival-parking-map.jpg'
import {
  attractions,
  diyExperiences,
  festivalDays,
  foodStops,
  fruitFarms,
  localFinds,
  mapPlaces,
  slowStops,
  sockFactories,
  transitLines,
  transitOptions,
} from './data/guide.js'

const selectedFestivalDay = ref(festivalDays[0])
const pointer = ref({ x: 0, y: 0, visible: false })
const activeSection = ref('')
const scrollProgress = ref(0)
const navigationSectionIds = [
  'eat',
  'guava',
  'sock',
  'market',
  'sights',
  'festival',
  'dock',
  'map',
]
let scrollFrame = 0
const fruitVarieties = [
  { name: '珍珠拔', detail: '台灣的主力品種，肉質清脆、酸甜適中。' },
  { name: '水晶拔', detail: '表皮粗糙不規則，果肉厚實。' },
  { name: '帝王拔', detail: '果皮凹凸明顯，甜中帶一點酸。' },
  { name: '彩虹拔', detail: '成熟時綠皮紅肉，中間夾著一層白色果肉。' },
  { name: '珍翠', detail: '肉厚細緻，夏天品質也穩定，是較新的品種。' },
]
const selectedFruit = ref(fruitVarieties[0])

const highlights = [
  { number: '芭樂多', detail: '彰化縣芭樂種植面積約 1,374 公頃，僅次於高雄與台南。' },
  { number: '襪子多', detail: '全台織襪產量約七成到八成來自社頭。' },
  { number: '董事長多', detail: '社頭不產棉紗，家家戶戶分工接單，織出在地產業。' },
]

const dayPlan = [
  { time: '清晨 5:00–10:00', title: '先吃早餐', detail: '麵線、米糕等在地小吃，熱門店家建議早點到。' },
  { time: '白天 9:00–17:00', title: '慢遊山腳', detail: '逛織襪工廠、預約採芭樂，或走步道、參拜古寺。' },
  { time: '午後到傍晚', title: '帶點伴手禮', detail: '找間咖啡店休息，再買芭樂、桃酥或在地織襪回家。' },
]

const guavaTips = [
  { title: '掂重量', detail: '拿起來有份量，通常代表水分足、果肉紮實。' },
  { title: '看表面', detail: '表皮略有凹凸，常是口感清脆的特徵。' },
  { title: '看顏色', detail: '淡綠到金黃都可以，選顏色均勻的果實。' },
]

const updatePointer = (event) => {
  pointer.value = { x: event.clientX, y: event.clientY, visible: true }
}

const hidePointer = () => {
  pointer.value.visible = false
}

const updateScrollState = () => {
  if (scrollFrame) return

  scrollFrame = window.requestAnimationFrame(() => {
    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0
    let currentSection = ''

    for (const id of navigationSectionIds) {
      const section = document.getElementById(id)
      if (section && section.getBoundingClientRect().top <= headerBottom + 48) {
        currentSection = id
      }
    }

    activeSection.value = currentSection
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
    scrollProgress.value = scrollableHeight > 0
      ? Math.min(100, (window.scrollY / scrollableHeight) * 100)
      : 0
    scrollFrame = 0
  })
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollState, { passive: true })
  window.addEventListener('resize', updateScrollState)
  updateScrollState()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
  window.removeEventListener('resize', updateScrollState)
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame)
})
</script>

<template>
  <div class="guide-page" @mousemove="updatePointer" @mouseleave="hidePointer">
    <div
      class="cursor-orbit"
      :style="{ left: `${pointer.x}px`, top: `${pointer.y}px`, opacity: pointer.visible ? 1 : 0 }"
      aria-hidden="true"
    >
      <i><svg viewBox="0 0 40 40"><path d="M4 36 Q6 10 34 4 Q36 30 4 36Z" fill="#5DBB63" stroke="#1D3A33" stroke-width="3" /></svg></i>
      <i><svg viewBox="0 0 40 40"><path d="M4 36 Q6 10 34 4 Q36 30 4 36Z" fill="#8FD66B" stroke="#1D3A33" stroke-width="3" /></svg></i>
      <i><svg viewBox="0 0 40 40"><path d="M4 36 Q6 10 34 4 Q36 30 4 36Z" fill="#F2C14E" stroke="#1D3A33" stroke-width="3" /></svg></i>
    </div>

    <SiteHeader :active-section="activeSection" :scroll-progress="scrollProgress" />

    <main>
    <section id="top" class="hero-section">
      <div class="container hero-content">
        <div class="row align-items-center g-5">
          <div class="col-lg-7">
            <p class="hero-kicker">彰化縣南邊的小鎮</p>
            <h1 class="display-1 fw-bold hero-title">
              登上<span>社頭島</span>
            </h1>
            <p class="hero-lead">
              你知道嗎？臺灣近八成的襪子都來自社頭！這裡不只有織襪產業的驕傲，還有山腳下的芭樂園、蜿蜒的古道，以及悠閒自在的小鎮風光，等著你來探索。
            </p>
            <div class="d-flex flex-wrap gap-3">
              <a class="btn btn-success btn-lg" href="#eat">看好味道</a>
              <a class="btn btn-outline-dark btn-lg" href="#map">開啟迷你地圖</a>
              <a class="btn btn-coral btn-lg" href="./magazine.html">翻社頭雜誌</a>
            </div>
            <a class="hero-note mt-4 mb-0 d-block text-decoration-none" href="#festival">
              <span aria-hidden="true">🍈</span>
              <strong>12/11（五）至 12/13（日）</strong>　織襪芭樂觀光節・查看活動資訊 →
            </a>
          </div>
          <div class="col-lg-5">
            <svg
              class="hero-illustration bob"
              viewBox="0 0 520 440"
              role="img"
              aria-label="畫著芭樂、襪子、山丘與小廟的社頭小島插圖"
            >
              <circle cx="430" cy="70" r="38" fill="#FFC83D" stroke="#1D3A33" stroke-width="4" />
              <path d="M70 90 Q70 60 100 62 Q112 38 142 50 Q170 40 180 68 Q206 72 200 96Z" fill="#FFF" stroke="#1D3A33" stroke-width="4" stroke-linejoin="round" />
              <ellipse cx="260" cy="392" rx="244" ry="34" fill="#7FD0D0" stroke="#1D3A33" stroke-width="4" />
              <path class="flowline" d="M60 372 Q90 358 120 372 T180 372 M320 384 Q350 370 380 384 T440 384" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round" />
              <ellipse class="rip" cx="120" cy="388" rx="40" ry="8" fill="none" stroke="#FFF" stroke-width="4" />
              <ellipse class="rip rip--delay" cx="400" cy="394" rx="34" ry="7" fill="none" stroke="#FFF" stroke-width="4" />
              <path d="M52 350 Q120 210 226 276 Q300 150 404 262 Q452 296 470 350 Q260 392 52 350Z" fill="#B9E49B" stroke="#1D3A33" stroke-width="4" stroke-linejoin="round" />
              <path d="M318 214 L346 188 L374 214Z" fill="#E5574A" stroke="#1D3A33" stroke-width="4" stroke-linejoin="round" />
              <rect x="328" y="214" width="36" height="24" fill="#FFF3D6" stroke="#1D3A33" stroke-width="4" />
              <circle cx="168" cy="252" r="72" fill="#7FCB5A" stroke="#1D3A33" stroke-width="4" />
              <ellipse cx="140" cy="226" rx="20" ry="12" fill="#BFEA9C" transform="rotate(-30 140 226)" />
              <circle cx="150" cy="268" r="3.5" fill="#1D3A33" />
              <circle cx="184" cy="282" r="3.5" fill="#1D3A33" />
              <circle cx="196" cy="246" r="3.5" fill="#1D3A33" />
              <circle cx="170" cy="240" r="3.5" fill="#1D3A33" />
              <circle cx="212" cy="276" r="3.5" fill="#1D3A33" />
              <path d="M168 180 Q170 164 176 156" fill="none" stroke="#1D3A33" stroke-width="5" stroke-linecap="round" />
              <path d="M176 160 Q214 128 236 150 Q214 176 176 160Z" fill="#2E8B57" stroke="#1D3A33" stroke-width="4" stroke-linejoin="round" />
              <circle cx="296" cy="318" r="46" fill="#7FCB5A" stroke="#1D3A33" stroke-width="4" />
              <circle cx="296" cy="318" r="35" fill="#F7FBE3" stroke="#1D3A33" stroke-width="3" />
              <circle cx="296" cy="318" r="14" fill="#F9D9C9" />
              <circle cx="290" cy="314" r="2.4" fill="#1D3A33" />
              <circle cx="302" cy="320" r="2.4" fill="#1D3A33" />
              <circle cx="294" cy="324" r="2.4" fill="#1D3A33" />
              <circle cx="300" cy="311" r="2.4" fill="#1D3A33" />
              <path d="M388 130 L438 130 L438 232 Q438 262 470 272 Q498 284 484 312 Q458 336 420 322 Q388 308 388 268Z" fill="#FF8A7A" stroke="#1D3A33" stroke-width="4" stroke-linejoin="round" />
              <rect x="384" y="112" width="58" height="26" rx="6" fill="#FFC83D" stroke="#1D3A33" stroke-width="4" />
              <path d="M388 176 L438 176 M388 196 L438 196" stroke="#FFF" stroke-width="6" />
            </svg>
          </div>
        </div>
      </div>
      <div class="hero-wave" aria-hidden="true"></div>
    </section>

    <GuideSection
      id="triple"
      eyebrow="第 1 站・認識社頭"
      title="社頭有三多"
      description="芭樂多、襪子多，是社頭人介紹家鄉時常提起的特色。"
      tone="paper"
      mascot-text="歡迎來到社頭！我是芭襪，這趟就由我帶你慢慢逛。"
    >
      <div class="row g-3 mb-5">
        <div v-for="highlight in highlights" :key="highlight.number" class="col-md-4">
          <article class="highlight-card h-100">
            <p class="highlight-number">{{ highlight.number }}</p>
            <p class="mb-0">{{ highlight.detail }}</p>
          </article>
        </div>
      </div>
      <h3 class="h4 fw-bold mb-3">一天怎麼逛</h3>
      <div class="row g-3">
        <div v-for="item in dayPlan" :key="item.title" class="col-md-4">
          <article class="itinerary-card h-100">
            <p class="itinerary-time mb-2">{{ item.time }}</p>
            <h4 class="h5 fw-bold">{{ item.title }}</h4>
            <p class="mb-0">{{ item.detail }}</p>
          </article>
        </div>
      </div>
    </GuideSection>

    <GuideSection
      id="eat"
      eyebrow="第 2 站・好味道街"
      title="社頭人平常吃什麼"
      description="從清晨市場小吃到午後咖啡，店家營業資訊可能變動，出發前請先確認。"
      tone="plain"
      mascot-text="先填飽肚子。麵線、米糕都要趁早，中午前常常就賣完囉！"
    >
      <div class="row g-3">
        <div v-for="place in foodStops" :key="place.name" class="col-md-6 col-xl-4">
          <PlaceCard :place="place" />
        </div>
      </div>
      <p class="alert-note mt-4 mb-0">
        小提醒：麵線、米糕等早餐常提早售完；營業時間與電話以店家最新公告為準。
      </p>
    </GuideSection>

    <GuideSection
      id="guava"
      eyebrow="第 3 站・芭樂、採果與手作"
      title="社頭芭樂與手作體驗"
      description="芭樂全年都有產，還能預約採果與傳統鳳梨醬 DIY；場次、價格和預約方式請先確認。"
      tone="green"
      mascot-text="可以預約採果，也能親手做傳統鳳梨醬，出發前記得先確認場次。"
    >
      <div class="fruit-varieties mb-4">
        <p class="section-eyebrow">認識社頭芭樂</p>
        <div class="d-flex flex-wrap gap-2 mb-3" aria-label="選擇芭樂品種">
          <button
            v-for="variety in fruitVarieties"
            :key="variety.name"
            class="btn"
            :class="{ 'is-selected': selectedFruit.name === variety.name }"
            type="button"
            :aria-pressed="selectedFruit.name === variety.name"
            @click="selectedFruit = variety"
          >
            {{ variety.name }}
          </button>
        </div>
        <p class="mb-0"><strong>{{ selectedFruit.name }}</strong>｜{{ selectedFruit.detail }}</p>
      </div>
      <GuavaPickingStory :tips="guavaTips" class="mb-5" />
      <h3 class="h4 fw-bold mb-3">在地手作體驗</h3>
      <div class="row g-3 mb-4">
        <div v-for="place in diyExperiences" :key="place.name" class="col-md-6">
          <PlaceCard :place="place" />
        </div>
      </div>
      <p class="small text-secondary mb-4">
        新和春的現場 DIY 是傳統鳳梨醬；醬油仍需長時間釀造與曝曬，並非現做現帶走的醬油體驗。
      </p>
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-3">
        <div>
          <p class="section-eyebrow mb-2">走進果園</p>
          <h3 class="h4 fw-bold mb-0">採果要先預約</h3>
        </div>
        <p class="fruit-storage mb-4">
          芭樂買回家用塑膠袋裝好放冷藏，可保持新鮮；每 100 公克約含 80 毫克維生素 C。
        </p>
        <p class="small text-secondary mb-0">採果日期、費用及開放狀況，請直接向農場確認。</p>
      </div>
      <div class="row g-3">
        <div v-for="place in fruitFarms" :key="place.name" class="col-md-6">
          <PlaceCard :place="place" />
        </div>
      </div>
      <article class="plan-card mt-4">
        <p class="section-eyebrow">山腳路・翁仔義附近</p>
        <h3 class="h5 fw-bold">冠軍芭樂攤一條街</h3>
        <p class="mb-2">
          這一帶有不少沿路販售芭樂的攤位，有些沒有店名或固定門牌；可以慢慢挑選當季果物，也歡迎向攤主詢問產地與品種。
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&amp;query=%E7%A4%BE%E9%A0%AD%E9%84%89%E5%B1%B1%E8%85%B3%E8%B7%AF%E4%BA%8C%E6%AE%B5%E7%BF%81%E4%BB%94%E7%BE%A9%E9%99%84%E8%BF%91%E8%8A%AD%E6%A8%82%E6%94%A4"
          target="_blank"
          rel="noopener noreferrer"
        >
          在 Google 地圖搜尋附近攤位
        </a>
        <p class="small text-secondary mt-2 mb-0">攤位位置、品項與營業時間依季節和店家狀況而異。</p>
      </article>
    </GuideSection>

    <GuideSection
      id="sock"
      eyebrow="第 4、5 站・在地產業與伴手禮"
      title="一雙襪子怎麼來的"
      description="社頭以織襪產業聞名，也有芭樂、龍眼與社區手作可以帶回家。"
      tone="peach"
      mascot-text="這裡的襪子占了全台大半，來看看一雙襪子是怎麼織出來的。"
    >
      <div class="row g-3 mb-5">
        <div v-for="place in sockFactories" :key="place.name" class="col-md-6">
          <PlaceCard :place="place" />
        </div>
      </div>
      <p class="industry-note mb-4">
        日治末期，有業者為躲避戰火，帶著手搖織襪機從新竹搬到社頭，逐步發展出今日的織襪產業。
      </p>
      <div class="industry-note mb-5">
        <h3 class="h5 fw-bold">買襪子的小提醒</h3>
        <p class="mb-0">
          女襪是社頭織襪的特色之一，款式選擇多；可到觀光工廠認識製程，再依需求挑選。
        </p>
      </div>
      <h3 id="market" class="h4 fw-bold mb-3">把社頭帶回家</h3>
      <p class="mb-4">龍眼乾、桂圓麵、芭樂心葉茶、湳得豆腐乳和古早味桃酥，都是在地伴手禮選擇。</p>
      <div class="row g-3">
        <div v-for="place in localFinds" :key="place.name" class="col-md-6 col-xl-4">
          <PlaceCard :place="place" />
        </div>
      </div>
    </GuideSection>

    <GuideSection
      id="sights"
      eyebrow="第 6 站・慢活景點"
      title="走進社頭的日常風景"
      description="從古厝、池畔與鐵道記憶，到寺廟參拜和八卦山步道，依自己的步調安排。"
      tone="green"
      mascot-text="不趕行程，走進老街、山腳和小鎮的人情風景。"
    >
      <div class="row g-3">
        <div v-for="place in attractions" :key="place.name" class="col-md-6 col-xl-4">
          <PlaceCard :place="place" />
        </div>
      </div>
      <h3 class="h4 fw-bold mt-5 mb-3">參拜、古蹟與上山</h3>
      <p class="mb-4">把寺廟、歷史祠堂與步道放在同一區，想走古道或參拜都能彈性安排。</p>
      <div class="row g-3">
        <div v-for="place in slowStops" :key="place.name" class="col-md-6 col-xl-4">
          <PlaceCard :place="place" />
        </div>
      </div>
      <div class="row g-4 mt-4">
        <div class="col-lg-6">
          <article class="plan-card h-100">
            <p class="section-eyebrow">參拜與步道・約半天</p>
            <h3 class="h5 fw-bold">清水岩山腳路線</h3>
            <ol class="mb-0">
              <li>從清水岩停車場出發。</li>
              <li>走十八彎古道，環狀步行約 1 小時，再依體力選擇是否接其他步道。</li>
              <li>下山到清水岩寺參拜，或前往清水岩周邊的清聖宮。</li>
            </ol>
            <p class="small text-secondary mt-3 mb-0">
              接中央嶺步道有較陡的木梯；步道狀況與難度請依現場公告評估。
            </p>
          </article>
        </div>
        <div class="col-lg-6">
          <article class="plan-card h-100">
            <p class="section-eyebrow">小鎮參拜・約半天</p>
            <h3 class="h5 fw-bold">市區與山腳廟宇</h3>
            <ol class="mb-0">
              <li>在市區走訪協天宮，順遊社頭老街與在地小吃。</li>
              <li>到泰安岩或斗山祠，欣賞地方信仰與歷史建築。</li>
              <li>時間充裕再前往清水岩寺、清聖宮或枋橋頭天門宮。</li>
            </ol>
            <p class="small text-secondary mt-3 mb-0">參拜禮儀、開放時間與古蹟可入內範圍，請依現場公告為準。</p>
          </article>
        </div>
      </div>
      <article class="plan-card mt-4">
        <p class="section-eyebrow">參考《浩克慢遊》・慢慢走一天</p>
        <h3 class="h5 fw-bold">市場、古厝與鐵道記憶</h3>
        <ol class="mb-0">
          <li>早上逛社頭市場，找豆腐角、韭菜條等在地小吃。</li>
          <li>沿山腳路一帶走訪月眉池劉宅古厝，感受聚落與老屋風景。</li>
          <li>龍眼季節留意山腳路的龍眼與焙灶故事；焙灶多在民宅內，請勿擅自進入。</li>
          <li>回到市區走訪福井食堂與鐵道文物館，參觀和用餐資訊請先確認。</li>
        </ol>
        <p class="small text-secondary mt-3 mb-0">景點間距較遠，建議預留交通時間；依店家營業狀況調整順序。</p>
      </article>
    </GuideSection>

    <GuideSection
      id="festival"
      eyebrow="第 8 站・12 月限定"
      title="2026 織襪芭樂觀光節"
      description="活動預計於 12 月 11 日至 13 日在社頭鄉果菜市場舉行。"
      tone="yellow"
      mascot-text="12 月 11 日到 13 日是織襪芭樂節，我也會在現場喔！"
    >
      <div class="row align-items-center g-4">
        <div class="col-lg-5">
          <div class="festival-date-card">
            <p class="festival-date-label">活動日期</p>
            <p class="festival-date">12.11 — 12.13</p>
            <p class="mb-0">主會場：社頭鄉果菜市場</p>
            <p class="small mb-0">彰化縣社頭鄉員集路三段 750 號</p>
          </div>
        </div>
        <div class="col-lg-7">
          <div class="d-flex flex-wrap gap-2 mb-3" aria-label="選擇活動日期">
            <button
              v-for="day in festivalDays"
              :key="day.date"
              class="btn"
              :class="selectedFestivalDay.date === day.date ? 'btn-dark' : 'btn-outline-dark'"
              type="button"
              :aria-pressed="selectedFestivalDay.date === day.date"
              @click="selectedFestivalDay = day"
            >
              {{ day.date }}
            </button>
          </div>
          <h3 class="h4 fw-bold">{{ selectedFestivalDay.label }}・{{ selectedFestivalDay.theme }}</h3>
          <dl class="festival-schedule">
            <div>
              <dt>市集與展售</dt>
              <dd>{{ selectedFestivalDay.hours }}</dd>
            </div>
            <div>
              <dt>舞台</dt>
              <dd>{{ selectedFestivalDay.stage }}</dd>
            </div>
            <div>
              <dt>接駁車</dt>
              <dd>{{ selectedFestivalDay.shuttle }}</dd>
            </div>
          </dl>
          <ul class="mb-0">
            <li>活動 3 天配合社頭鄉農會辦理社頭農遊季。</li>
            <li>杜鵑花大道設有近 50 攤農產與文創市集，並有波斯菊、向日葵花海及稻草裝置藝術。</li>
          </ul>
          <p class="small mt-3 mb-0">
            演出與現場活動內容可能調整，請以主辦單位最新公告為準。
          </p>
        </div>
      </div>
    </GuideSection>

    <GuideSection
      id="dock"
      eyebrow="第 9 站・交通建議"
      title="怎麼去社頭"
      description="店家與景點分散在市區和山腳，開車、騎車或搭配大眾運輸都可以安排。"
      tone="paper"
      mascot-text="怎麼來、怎麼逛？我整理好了，節慶期間還有接駁資訊。"
    >
      <div class="row g-3">
        <div v-for="option in transitOptions" :key="option.title" class="col-md-6">
          <article class="transit-card h-100">
            <span class="transit-icon" aria-hidden="true">→</span>
            <h3 class="h5 fw-bold">{{ option.title }}</h3>
            <p class="mb-0">{{ option.description }}</p>
          </article>
        </div>
      </div>
      <p class="alert-note mt-4 mb-0">
        活動會場周邊人潮眾多，建議搭乘台鐵或高鐵前來，或將車輛停放在高鐵車站停車場，再轉乘免費接駁車前往會場。接駁車每 20 分鐘一班，人滿即發車；台鐵及客運班次請出發前查詢。
      </p>
      <h3 class="h5 fw-bold mt-4 mb-3">活動停車場</h3>
      <div class="row g-3">
        <div class="col-md-4">
          <article class="transit-card transit-card--festival h-100 border rounded-4">
            <h4 class="h6 fw-bold">新雅路停車場</h4>
            <p class="small mb-0">會場旁</p>
          </article>
        </div>
        <div class="col-md-4">
          <article class="transit-card transit-card--festival h-100 border rounded-4">
            <h4 class="h6 fw-bold">員集路停車場</h4>
            <p class="small mb-0">枋橋頭天門宮</p>
          </article>
        </div>
        <div class="col-md-4">
          <article class="transit-card transit-card--festival h-100 border rounded-4">
            <h4 class="h6 fw-bold">高鐵車站停車場</h4>
            <p class="small mb-0">站區路與高鐵北三路</p>
          </article>
        </div>
      </div>
      <figure class="mt-4">
        <img
          class="img-fluid w-100 rounded-4 border border-3 border-dark"
          :src="festivalParkingMap"
          alt="2026 彰化社頭織襪芭樂觀光節停車場位置示意圖"
        />
        <figcaption class="small text-secondary mt-2">活動停車場位置示意圖</figcaption>
      </figure>
      <h3 class="h5 fw-bold mt-4 mb-3">免費接駁車路線與時間</h3>
      <div class="row g-3">
        <div v-for="line in transitLines" :key="line.name" class="col-lg-4">
          <article class="transit-card transit-card--festival h-100">
            <span class="transit-line" :style="{ backgroundColor: line.color }">{{ line.name }}</span>
            <h4 class="h6 fw-bold">{{ line.route }}</h4>
            <p class="small mb-0">{{ line.time }}</p>
            <p v-if="line.boarding" class="small mt-2 mb-0">
              <strong>高鐵站上車位置：</strong>{{ line.boarding }}
            </p>
          </article>
        </div>
      </div>
    </GuideSection>

    <GuideSection
      id="map"
      eyebrow="第 10 站・迷你地圖"
      title="社頭小島一眼看"
      description="標記依地址座標排列，底圖為示意；選擇地點查看簡介，再用 Google 地圖規劃路線。"
      tone="plain"
    >
      <DestinationMap :places="mapPlaces" />
    </GuideSection>
    </main>

    <footer class="site-footer">
    <div class="container py-5">
      <div class="row g-4 align-items-start">
        <div class="col-lg-7">
          <a class="footer-brand" href="#top">社頭島，歡迎再來。</a>
          <p class="footer-copy mt-3 mb-0">
            這份遊客指南整理自公開報導、食記與政府網站。店家營業時間、價格與景點開放狀況可能調整，出發前請再次確認。
          </p>
        </div>
        <div class="col-lg-5">
          <p class="fw-bold mb-2">延伸資訊</p>
          <div class="d-flex flex-wrap gap-3">
            <a href="https://visit.chc.edu.tw/" target="_blank" rel="noopener noreferrer">彰化旅遊資訊網</a>
            <a href="https://www.trimt-nsa.gov.tw/zh-tw/trail/50/" target="_blank" rel="noopener noreferrer">參山國家風景區步道資訊</a>
          </div>
        </div>
        <div class="col-12">
          <details class="source-list">
            <summary>資料來源與延伸閱讀</summary>
            <div class="d-flex flex-wrap gap-3 pt-3">
              <a href="https://nanai.tw/shetou-noodles/" target="_blank" rel="noopener noreferrer">施大腸麵線</a>
              <a href="https://www.trimt-nsa.gov.tw/zh-tw/trail/50/" target="_blank" rel="noopener noreferrer">參山：清水岩步道群</a>
              <a href="https://smiletaiwan.cw.com.tw/article/7949" target="_blank" rel="noopener noreferrer">微笑台灣：浩克慢遊彰化田中、社頭</a>
              <a href="https://www.trimt-nsa.gov.tw/zh-tw/attraction/140/" target="_blank" rel="noopener noreferrer">參山：月眉池劉宅古厝</a>
              <a href="https://taiwangods.moi.gov.tw/" target="_blank" rel="noopener noreferrer">內政部：臺灣宗教文化地圖</a>
              <a href="https://www.shinhochun.com.tw/product/%e3%80%8e%e5%82%b3%e7%b5%b1%e9%b3%b3%e6%a2%a8%e9%86%ac%e3%80%8f%e6%89%8b%e4%bd%9c%e9%ab%94%e9%a9%97/" target="_blank" rel="noopener noreferrer">新和春：傳統鳳梨醬手作體驗</a>
              <a href="https://tourism.chcg.gov.tw/AttractionsContent.aspx?id=360&amp;chk=3eb440d1-5781-4dec-b92f-3f3d14ce657b&amp;l=TW" target="_blank" rel="noopener noreferrer">彰化旅遊資訊網：新和春醬油漬物工廠</a>
              <a href="https://www.rueichun.com.tw/blogs/introduction_2/46032" target="_blank" rel="noopener noreferrer">瑞春：傳統醬油釀造介紹</a>
              <a href="https://www.gvm.com.tw/article/67469" target="_blank" rel="noopener noreferrer">遠見：社頭織襪產業</a>
              <a href="https://fae.moa.gov.tw/theme_data.php?theme=field&amp;id=377" target="_blank" rel="noopener noreferrer">農業部：在地農產資訊</a>
              <a href="https://visit.chc.edu.tw/" target="_blank" rel="noopener noreferrer">彰化旅遊資訊網</a>
            </div>
          </details>
        </div>
      </div>
      <div class="footer-bottom mt-4 pt-3">
        <span>© 2026 社頭島遊客指南</span>
        <a href="#top">回到頁首 ↑</a>
      </div>
    </div>
    </footer>
  </div>
</template>
