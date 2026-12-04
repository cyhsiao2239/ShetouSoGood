<script setup>
import GuideMascot from './components/GuideMascot.vue'

const directions = (destination) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`

const statistics = [
  { value: '7–8 成', label: '全台織襪產量來自社頭' },
  { value: '約 200 家', label: '火車站 3 公里內的織襪廠商' },
  { value: '1,374 公頃', label: '彰化縣芭樂面積，社頭排第二' },
  { value: '1755 年', label: '枋橋頭天門宮創建' },
]

const stories = [
  {
    id: 'a1',
    number: '01',
    category: '織襪',
    title: '一雙襪子，從一台搬來的機器開始',
    intro: '社頭不產棉紗，卻織出了全台大半的襪子。',
    paragraphs: [
      '故事要從日治末期說起。二戰空襲逼近，有業者帶著手搖織襪機，從新竹搬到社頭。後來大廠陸續收掉，家庭工廠一間間冒出來，社頭慢慢成了台灣的襪子故鄉。',
      '這裡沒有棉紗產地，產業靠的是分工：家家戶戶各接一段工序，長出一整條織襪產業鏈，自己當老闆的人也就特別多。以社頭火車站為中心，3 公里內就有約 200 家織襪相關廠商，全台七成到八成的襪子出自這裡。',
      '女襪是社頭的強項，款式多、價格比市區划算，不少人專程來買。想看襪子怎麼誕生，可以到全台第一座織襪觀光工廠「樂活襪之鄉博物館」，彩虹色的建築在高鐵東側就看得見。',
      '館內免費參觀，展示 70 多年前的古董手搖織襪機，還有巨型彩虹襪可以拍照。襪子娃娃 DIY 分簡易（80 元）、進階（150 元）、專業（350 元）三種，自己縫一隻帶回家。隔壁的台灣手套博物館 2018 年開幕，三樓觀景台看得到高鐵經過。',
    ],
    links: [
      { label: '樂活襪之鄉博物館', query: '樂活襪之鄉博物館 彰化縣社頭鄉社石路559號' },
      { label: '襪仔王觀光工廠', query: '襪仔王觀光工廠 彰化縣田中鎮員集路三段440巷16弄1號' },
    ],
  },
  {
    id: 'a2',
    number: '02',
    category: '芭樂',
    title: '冬天最脆，山腳下的芭樂園',
    intro: '彰化縣最大的芭樂產地是溪州，社頭緊跟在後。',
    paragraphs: [
      '社頭芭樂全年都有產，但冬天的口感最好。水晶芭樂和珍珠芭樂是這裡的代表，也有外銷到荷蘭、法國等地。社頭鄉農會每年還辦芭樂評鑑，讓農友互相交流栽培方法。',
      '台灣的主力品種是珍珠拔，占產量 95% 以上，肉質清脆、酸甜適中。水晶拔表皮粗糙、果肉厚；帝王拔皮凹凸明顯，甜中帶一點酸；彩虹拔成熟時綠皮紅肉；較新的珍翠肉厚細緻，夏天品質也穩定。',
      '挑芭樂有三招：拿起來要沉，代表水分足；表皮凹凸不平的，口感通常更脆；顏色從淡綠到金黃都可以，均勻的最適中。',
      '想親手採，可以預約芭哥樂妹農場。果園採自然草生栽培，不用除草劑，樹下還種了水薄荷，有採果導覽，小朋友可以做甘梅芭樂。好瀚農場買芭樂、採果也都需要預約。',
    ],
    links: [
      { label: '芭哥樂妹農場', query: '芭哥樂妹農場 彰化縣社頭鄉清水岩路70號' },
      { label: '好瀚農場', query: '好瀚農場 彰化縣社頭鄉忠勇街130號' },
    ],
  },
  {
    id: 'a3',
    number: '03',
    category: '山與廟',
    title: '走一段挑鹽古道，拜兩座老廟',
    intro: '社頭靠著八卦山，有山、有水，也有幾百年的信仰。',
    paragraphs: [
      '清水岩的十八彎古道，原是社頭通往南投名間的交通要道。公路還沒通的年代，鹿港、溪湖的商人雇挑夫翻山運鹽，山路彎彎曲曲，所以叫「十八彎仔」。',
      '如今這是一條好走的步道：鵝卵石鋪面、林蔭山徑，環狀約 1 小時，海拔 120 到 320 公尺，前段平緩，後段有約 200 多公尺的石階。終點的山頂土地公廟，晴天可以遠眺名間台地與中央山脈。想接中央嶺步道要爬一段陡峭木階，怕高的人建議原路折返。',
      '下山就是清水岩寺。這座縣定古蹟創建於清雍正年間，主祀釋迦如來、觀世音與普賢菩薩，合稱三寶佛，也供奉註生娘娘。寺前兩株兩百多年的茶花，春節前後盛開，吸引大批人潮。旁邊的生態展示中心收藏數百種昆蟲標本，每年還有甲蟲藝術節。',
      '另一座值得拜的是橋頭村的枋橋頭天門宮。約 1755 年，一位鹿港商人在這裡蓋了小廟，從鹿港天后宮分靈媽祖，後來由七十二庄共同擴建，1890 年改名天門宮，2012 年列為縣定古蹟。七十二庄的信眾會徒步到鹿港天后宮進香，連去三年、停七年，再重來。',
    ],
    note: '半日小行程　清水岩停車場出發 → 十八彎古道（約 1 小時）→ 山頂土地公廟 → 清水岩寺參拜 → 午餐 → 枋橋頭天門宮。時間以各單位公告為準，天門宮地址請在地圖上確認。',
    links: [
      { label: '清水岩停車場', query: '清水岩停車場 彰化縣社頭鄉清水岩路' },
      { label: '清水岩寺', query: '清水岩寺 彰化縣社頭鄉清水岩路1號' },
      { label: '枋橋頭天門宮', query: '枋橋頭天門宮 彰化縣社頭鄉橋頭村媽祖廟街43號' },
    ],
  },
  {
    id: 'a4',
    number: '04',
    category: '早晨',
    title: '天亮就開賣，中午前賣完',
    intro: '社頭人的早餐，簡單、平價、不等人。',
    paragraphs: [
      '想吃在地味，得早點起床。施大腸麵線沒有招牌，只掛一塊紅布條，約 5 點開賣，9 點前常賣完。湯頭帶柴魚香，麵線偏粗，大腸、蚵仔、綜合多半約 40 元。',
      '社頭陳記蘿蔔糕每天 6:00 到 11:00，賣蘿蔔糕和蚵仔麵線，只收現金。社頭市場一帶的楊筒仔米糕，用筒仔蒸出來，尖峰時間常排隊。',
      '中午想吃得有趣，可以到福井食堂。想吃肉的話，翁仔義的桶仔雞現烤，約要等 1 小時，記得先預約；晚上則有阿圳滷味，香腸、米血、豆干是初次造訪的好選擇。在鐵道文物館裡，坐在車廂風格的座位上吃鐵路便當，平價又有特色。下午想坐一下，幸福覓境在半山腰，一邊吃甜點一邊看高鐵和夕陽；豪珈琲是自家烘焙的老宅咖啡店，四季花園則有紅磚牆、黃色歐風小屋和被花草包圍的庭園，蛋糕多在 100 元內。',
    ],
    links: [
      { label: '施大腸麵線', query: '施大腸麵線 彰化縣社頭鄉忠孝三路25號' },
      { label: '福井食堂', query: '福井食堂 彰化縣社頭鄉社斗路一段336號' },
      { label: '四季花園', query: '四季花園 彰化縣社頭鄉育英街69號' },
    ],
  },
  {
    id: 'a5',
    number: '欄外',
    category: '伴手禮',
    title: '把社頭帶回家',
    intro: '買社區的東西，收益會回到社區裡。',
    paragraphs: [
      '社頭的三大農產是龍眼、芭樂和芭樂心葉茶，農會把它們做成禮盒，連續獲選台灣農漁會百大精品。龍眼乾用龍眼柴長時間烘焙，桂圓麵是農會的新產品，鐵罐裝的芭樂心葉茶入選彰化縣十大伴手禮。',
      '湳底社區的「湳得豆腐乳」在 2017 年拿到農村好物獎，豆腐用烤箱烘製，產品不加防腐劑。販售收入用在社區長者送餐，2015 年起已送出超過 6 萬份愛心便當。去之前建議先打電話（04-8737907）確認有貨。',
      '在地人也推薦正福堂的桃酥。這家古早味餅店的香港桃酥口感酥鬆，咬下去碎成細粒，蛋香為主、甜度偏低；乳酪奶酥帶一點微鹹。昇田食品的麥芽餅不黏牙，蕭家金蜂園的蜂蜜也有小瓶裝，方便帶著走。',
    ],
    links: [
      { label: '正福堂食品廠', query: '正福堂食品廠 彰化縣社頭鄉員集路一段694號' },
      { label: '湳底社區發展協會', query: '湳底社區發展協會 彰化縣社頭鄉湳底一巷475號' },
    ],
  },
]

const pageSections = [
  { id: 'a1', label: '襪子' },
  { id: 'a2', label: '芭樂' },
  { id: 'a3', label: '山與廟' },
  { id: 'a4', label: '早晨' },
  { id: 'a5', label: '伴手禮' },
]
</script>

<template>
  <div class="magazine-page">
    <header class="magazine-nav">
      <div class="magazine-wrap magazine-nav__inner">
        <a class="magazine-back" href="./index.html">← 回社頭島旅遊指南</a>
        <nav aria-label="雜誌目錄">
          <a v-for="section in pageSections" :key="section.id" :href="`#${section.id}`">
            {{ section.label }}
          </a>
        </nav>
      </div>
    </header>

    <main>
      <section class="magazine-cover">
        <div class="magazine-wrap magazine-cover__inner">
          <div class="magazine-cover__copy">
            <p class="magazine-issue">SHETOU　2026 冬季號</p>
            <h1 class="magazine-serif">社頭</h1>
            <p class="magazine-cover__title magazine-serif">襪子、芭樂，還有一座會說故事的山</p>
            <p>彰化縣南邊的小鎮，一本寫給外地朋友的社頭小雜誌。</p>
          </div>
          <div class="magazine-cover__mascot">
            <GuideMascot />
          </div>
        </div>
      </section>

      <section class="magazine-statistics" aria-label="數字社頭">
        <div class="magazine-wrap magazine-statistics__grid">
          <article v-for="stat in statistics" :key="stat.value">
            <strong class="magazine-serif">{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </article>
        </div>
      </section>

      <section
        v-for="(story, index) in stories"
        :id="story.id"
        :key="story.id"
        class="magazine-story"
        :class="{ 'magazine-story--green': index === 1, 'magazine-story--peach': index === 3 }"
      >
        <div class="magazine-wrap magazine-story__inner">
          <header class="magazine-story__heading">
            <p class="magazine-story__eyebrow">專題 {{ story.number }}　{{ story.category }}</p>
            <h2 class="magazine-serif">{{ story.title }}</h2>
            <p class="magazine-serif magazine-story__intro">{{ story.intro }}</p>
          </header>
          <div class="magazine-columns magazine-drop-cap">
            <p v-for="paragraph in story.paragraphs" :key="paragraph">{{ paragraph }}</p>
          </div>
          <aside v-if="story.note" class="magazine-note">{{ story.note }}</aside>
          <div class="magazine-story__links">
            <a
              v-for="link in story.links"
              :key="link.label"
              :href="directions(link.query)"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ link.label }}　地圖 →
            </a>
          </div>
        </div>
      </section>

      <footer class="magazine-ending">
        <div class="magazine-wrap magazine-ending__inner">
          <h2 class="magazine-serif">12 月 11 日到 13 日，織襪芭樂節見</h2>
          <p>
            主會場在社頭鄉果菜市場，活動與接駁資訊請看旅遊指南。店家與農場的營業時間、價格可能調整，出發前請先確認。
          </p>
          <a class="magazine-ending__button" href="./index.html#festival">看旅遊指南與迷你地圖</a>
          <small>資料整理自公開報導、食記與政府網站，出處列在旅遊指南頁尾。</small>
        </div>
      </footer>
    </main>
  </div>
</template>
