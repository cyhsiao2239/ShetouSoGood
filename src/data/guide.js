const directions = (destination) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`

const mapSearch = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const foodStops = [
  {
    name: '施大腸麵線',
    category: '早餐',
    description: '沒有招牌的在地早餐麵線，認紅布條就找得到。',
    address: '彰化縣社頭鄉忠孝三路 25 號',
    note: '約清晨 5 點開賣，常在 9 點前售完。',
  },
  {
    name: '社頭陳記蘿蔔糕',
    category: '早餐',
    description: '蘿蔔糕和蚵仔麵線是招牌，可內用或外帶。',
    address: '彰化縣社頭鄉社斗路一段',
    note: '約 6:00–11:00；電話 0958-720-159。',
  },
  {
    name: '楊筒仔米糕',
    category: '早餐',
    description: '社頭市場一帶的老店，以筒仔蒸出古早味米糕。',
    address: '彰化縣社頭鄉社斗路一段 211 號',
    note: '約 6:00–13:00、16:00–19:30；電話 04-872-5169。',
  },
  {
    name: '味香鍋貼',
    category: '午晚餐',
    description: '老字號鍋貼，外皮煎得金黃酥脆。',
    address: '彰化縣社頭鄉員集路二段 286 號',
    note: '電話 04-872-1526。',
  },
  {
    name: '社頭蒜頭麵',
    category: '午晚餐',
    description: '主食有切仔麵與米苔目，蒜頭可自行添加。',
    address: '彰化縣社頭鄉員集路二段 568 號',
    note: '營業資訊請出發前確認。',
  },
  {
    name: '福井食堂',
    category: '午晚餐',
    description: '鐵道主題餐廳，在鐵道文物館裡吃鐵路便當。',
    address: '彰化縣社頭鄉社斗路一段 336 號',
    note: '週日公休；電話 04-871-0350。營業時間請先確認。',
  },
  {
    name: '阿圳滷味',
    category: '午晚餐',
    description: '晚餐、宵夜都適合的滷味，也有滷肉飯。',
    address: '彰化縣社頭鄉員集路二段 506 號',
    note: '週一至週六約 17:00–23:00，週日休；電話 04-873-6566。',
  },
  {
    name: '翁仔義桶仔雞',
    category: '午晚餐',
    description: '現烤桶仔雞，也供應紅燒羊肉爐；建議先預約。',
    address: '彰化縣社頭鄉山腳路二段 606 號',
    note: '桶仔雞約需等 1 小時，營業時間請先詢問店家。',
  },
  {
    name: '山岩關東煮',
    category: '宵夜',
    description: '清水岩一帶的夜間關東煮選擇，適合走完步道或參拜後補充熱食。',
    address: '511 彰化縣社頭鄉清水村山腳路一段 485 號',
    note: '營業時間請先查詢店家資訊。',
    mapQuery: '山岩關東煮 511彰化縣社頭鄉清水村山腳路一段485號',
    mapActionLabel: '在 Google 地圖搜尋',
  },
  {
    name: '豪珈琲',
    category: '咖啡甜點',
    description: '自家烘焙咖啡，從老宅搬到街邊的在地咖啡店。',
    address: '彰化縣社頭鄉社斗路一段 355 號',
    note: '食記資訊約 14:00–22:00；電話 04-873-7970。',
  },
  {
    name: '四季花園',
    category: '咖啡甜點',
    description: '被花草包圍的庭園咖啡館，植物景色隨季節變化。',
    address: '彰化縣社頭鄉育英街 69 號',
    note: '約 10:30–18:00、週二公休；假日建議訂位。',
  },
  {
    name: '幸福覓境咖啡甜點',
    category: '咖啡甜點',
    description: '半山腰的咖啡甜點店，可遠望高鐵與夕陽。',
    address: '彰化縣社頭鄉仁和村石坑一巷 19-18 號',
    note: '約 10:00–18:00；公休日與電話請先查詢確認。',
  },
].map((place) => ({
  ...place,
  mapUrl: place.mapQuery ? mapSearch(place.mapQuery) : directions(place.address),
}))

export const fruitFarms = [
  {
    name: '芭哥樂妹農場',
    description: '果園採自然草生栽培，樹下也種有水薄荷。',
    address: '彰化縣社頭鄉清水岩路 70 號旁',
    note: '約 9:00–16:30，採果需預約；電話 0912-973-328。',
  },
  {
    name: '好瀚農場',
    description: '可以購買社頭芭樂，也能預約入園採果。',
    address: '彰化縣社頭鄉忠勇街 130 號',
    note: '約 8:00–17:00，採果與購買請先預約；電話 0963-291-603。',
  },
].map((place) => ({
  ...place,
  mapUrl: directions(place.address),
}))

export const diyExperiences = [
  {
    name: '新和春醬油漬物工廠｜傳統鳳梨醬 DIY',
    category: '手作體驗',
    description: '百年古法釀造醬油老店，現場手作體驗以傳統鳳梨醬為主，並非現做醬油 DIY。',
    address: '彰化縣社頭鄉廣興村社斗路一段 592 號',
    note: '約 30 分鐘。官網頁面標價 NT$250，體驗說明另載每人 NT$150、10 人以上成團；價格與預約方式請先向店家確認。',
    mapUrl: directions('新和春醬油漬物工廠 彰化縣社頭鄉社斗路一段592號'),
    websiteUrl: 'https://www.shinhochun.com.tw/product/%e3%80%8e%e5%82%b3%e7%b5%b1%e9%b3%b3%e6%a2%a8%e9%86%ac%e3%80%8f%e6%89%8b%e4%bd%9c%e9%ab%94%e9%a9%97/',
    websiteLabel: '體驗與預約資訊',
  },
]

export const sockFactories = [
  {
    name: '樂活襪之鄉博物館',
    description: '全台第一座織襪觀光工廠，彩虹色建築就在高鐵東側。',
    address: '彰化縣社頭鄉社石路 559 號',
    note: '週二至週日約 9:00–18:00，週一公休；電話 04-872-0522。',
  },
  {
    name: '襪仔王觀光工廠',
    description: '免費參觀，可看古董織襪機，也有襪子娃娃 DIY。',
    address: '彰化縣田中鎮員集路三段 440 巷 16 弄 1 號',
    note: '約 9:00–18:00，團體參觀請先預約。',
  },
].map((place) => ({ ...place, mapUrl: directions(place.address) }))

export const localFinds = [
  {
    name: '社頭鄉農會農特產品精品館',
    description: '可找龍眼乾、桂圓麵、芭樂心葉茶、龍眼蜜與濁水米。',
    address: '彰化縣社頭鄉清水村清水岩路 12-2 號',
    note: '營業時間請先確認。',
  },
  {
    name: '湳底社區發展協會',
    description: '社區手作「湳得豆腐乳」，販售收入支持長者送餐。',
    address: '彰化縣社頭鄉湳底村湳底一巷 475 號',
    note: '電話 04-873-7907；產品與價格請先電話確認。',
  },
  {
    name: '正福堂食品廠',
    description: '在地古早味餅店，香港桃酥與乳酪奶酥都有人推薦。',
    address: '彰化縣社頭鄉員集路一段 694 號',
    note: '電話 04-873-2775；營業時間請先確認。',
  },
  {
    name: '昇田食品',
    description: '社頭在地麥芽餅與鳳梨酥，麥芽餅口感不黏牙。',
    address: '511 彰化縣社頭鄉廣興村中山路一段 767 號（星巴克旁）',
    note: '電話 04-872-4869；營業資訊請先確認。',
  },
  {
    name: '蕭家金蜂園',
    description: '社頭在地蜂蜜品牌，有方便攜帶的小瓶裝。',
    address: '511 彰化縣社頭鄉東興村社石路 717 號',
    note: '電話 04-872-2373；購買資訊請先向店家確認。',
  },
  {
    name: '山腳傳奇鳳梨酥',
    description: '社頭在地鳳梨酥伴手禮。',
    address: '511 彰化縣社頭鄉朝興村山腳路二段 479 巷 20 號',
    note: '電話 04-873-4027；販售品項與營業資訊請先確認。',
    mapUrl: 'https://share.google/88wPqHdDJkdFQGw5h',
    mapActionLabel: '查看店家地圖',
  },
].map((place) => ({ ...place, mapUrl: place.mapUrl ?? directions(place.address) }))

export const attractions = [
  {
    name: '社頭杜鵑花大道',
    description: '忠義路上約兩公里的杜鵑花道，花季約在 3 月；2026 織襪芭樂觀光節期間有波斯菊、向日葵花海與稻草裝置藝術，也設有近 50 攤農產與文創市集。',
    address: '彰化縣社頭鄉忠義路',
  },
  {
    name: '清水岩生態展示中心',
    description: '展示在地生態與昆蟲標本，鄰近清水岩寺。',
    address: '彰化縣社頭鄉清水岩路 1 之 1 號',
  },
  {
    name: '社頭月眉池',
    description: '適合散步拍照，也是環鄉接駁的停靠點。',
    address: '彰化縣社頭鄉山腳路三段',
  },
  {
    name: '月眉池劉宅古厝',
    description: '八卦山腳下的傳統聚落古厝群，沿途可感受社頭山腳的老屋與生活風景。',
    address: '彰化縣社頭鄉山腳路三段 632 巷 10 弄 1 號',
    note: '請尊重住戶與私人空間；可參觀範圍及開放狀況請先確認。',
  },
  {
    name: '里樂公園',
    description: '社頭的大型共融式親子公園，適合帶孩子走走。',
    address: '彰化縣社頭鄉里仁段 755 地號',
  },
].map((place) => ({ ...place, mapUrl: directions(place.address) }))

export const slowStops = [
  {
    name: '清水岩寺',
    category: '寺廟參拜',
    description: '清雍正年間創建的縣定古蹟，春節前後可賞茶花。',
    address: '彰化縣社頭鄉清水岩路 1 號',
    note: '約 6:00–18:00；電話 04-873-2306。',
  },
  {
    name: '泰安岩',
    category: '寺廟參拜',
    description: '創建於清道光年間的觀音信仰寺廟，登錄為彰化縣歷史建築。',
    address: '彰化縣社頭鄉廣興村廣興巷 13 號',
  },
  {
    name: '清聖宮',
    category: '寺廟參拜',
    description: '清水村的玄天上帝信仰中心，位於清水岩遊憩區與山徑周邊。',
    address: '彰化縣社頭鄉清水村清興路 50 巷 71 號',
    note: '前往山區前請留意路況與現場開放資訊。',
  },
  {
    name: '協天宮',
    category: '寺廟參拜',
    description: '主祀關聖帝君，位於社頭市區，適合搭配老街與市場散步。',
    address: '彰化縣社頭鄉社頭村員集路二段 213 號',
  },
  {
    name: '斗山祠',
    category: '古蹟參訪',
    description: '蕭氏家族宗祠，為社頭的縣定古蹟，保留傳統宗祠建築。',
    address: '彰化縣社頭鄉埤斗村清興路 19 號',
    note: '古蹟參觀範圍與開放時間請先確認，勿擅自進入私人空間。',
  },
  {
    name: '枋橋頭天門宮',
    category: '寺廟參拜',
    description: '約 1755 年創建的媽祖廟，社頭重要的地方信仰中心。',
    address: '彰化縣社頭鄉橋頭村媽祖廟街 43 號',
  },
  {
    name: '十八彎古道',
    category: '上山步道',
    description: '昔日挑鹽古道，環狀步行約 1 小時；可依體力銜接周邊步道。',
    address: '彰化縣社頭鄉清水岩停車場',
    note: '山徑狀況與難度請依現場公告評估。',
  },
].map((place) => ({ ...place, mapUrl: directions(place.address) }))

export const mapPlaces = [
  { id: 'train', n: 1, name: '社頭火車站', category: '交通與會場', address: '彰化縣社頭鄉', description: '台鐵社頭站，站前可租 MOOVO 電動輔助自行車；節慶接駁車也從此出發。', latitude: 23.895673, longitude: 120.580711, query: '社頭火車站' },
  { id: 'market', n: 2, name: '果菜市場（芭樂節主會場）', category: '交通與會場', address: '彰化縣社頭鄉員集路三段 750 號', description: '織襪芭樂觀光節主會場，活動與接駁資訊請以主辦公告為準。', latitude: 23.923024, longitude: 120.581618, query: '社頭鄉果菜市場 彰化縣社頭鄉員集路三段750號' },
  { id: 'hsr', n: 3, name: '高鐵彰化站', category: '交通與會場', address: '彰化縣田中鎮', description: '搭高鐵的旅客可在此轉乘；節慶藍線接駁資訊請查最新公告。', latitude: 23.874104, longitude: 120.575007, query: '高鐵彰化站' },
  { id: 'shi', n: 4, name: '施大腸麵線', category: '吃喝', address: '彰化縣社頭鄉忠孝三路 25 號', description: '沒有招牌的早餐麵線，約 5 點開賣，9 點前常賣完。', latitude: 23.898613, longitude: 120.589606, query: '施大腸麵線 彰化縣社頭鄉忠孝三路25號' },
  { id: 'chen', n: 5, name: '社頭陳記蘿蔔糕', category: '吃喝', address: '彰化縣社頭鄉社斗路一段', description: '蘿蔔糕與蚵仔麵線，每天約 6:00–11:00，只收現金。', latitude: 23.8976, longitude: 120.5874, query: '社頭陳記蘿蔔糕 彰化縣社頭鄉社斗路一段' },
  { id: 'ajun', n: 6, name: '阿圳滷味', category: '吃喝', address: '彰化縣社頭鄉員集路二段 506 號', description: '晚餐宵夜滷味，推薦香腸、米血、豆干；週日休。', latitude: 23.903204, longitude: 120.585306, query: '阿圳滷味 彰化縣社頭鄉員集路二段506號' },
  { id: 'yang', n: 7, name: '楊筒仔米糕', category: '吃喝', address: '彰化縣社頭鄉社斗路一段 211 號', description: '市場一帶的老字號筒仔米糕，尖峰時間常排隊。', latitude: 23.89745, longitude: 120.587624, query: '楊筒仔米糕 彰化縣社頭鄉社斗路一段211號' },
  { id: 'weixiang', n: 8, name: '味香鍋貼', category: '吃喝', address: '彰化縣社頭鄉員集路二段 286 號', description: '老字號鍋貼，皮酥脆，也有湯包、蒸餃和湯麵。', latitude: 23.899887, longitude: 120.587384, query: '味香鍋貼 彰化縣社頭鄉員集路二段286號' },
  { id: 'hao', n: 9, name: '豪珈琲（豪咖啡）', category: '吃喝', address: '彰化縣社頭鄉社斗路一段 355 號', description: '自家烘焙咖啡與甜點；營業時間請出發前確認。', latitude: 23.89661, longitude: 120.584836, query: '豪珈琲 彰化縣社頭鄉社斗路一段355號' },
  { id: 'garden', n: 10, name: '四季花園', category: '吃喝', address: '彰化縣社頭鄉育英街 69 號', description: '庭園咖啡館，週二公休，假日建議訂位。', latitude: 23.901049, longitude: 120.584004, query: '四季花園 彰化縣社頭鄉育英街69號' },
  { id: 'azalea', n: 11, name: '杜鵑花大道', category: '景點', address: '彰化縣社頭鄉忠義路', description: '約兩公里長的杜鵑花道，花季約在 3 月；2026 織襪芭樂觀光節期間有波斯菊、向日葵花海與稻草裝置藝術，也設有近 50 攤農產與文創市集。', latitude: 23.895971, longitude: 120.598634, query: '社頭杜鵑花大道 彰化縣社頭鄉忠義路' },
  { id: 'eco', n: 12, name: '清水岩生態展示中心', category: '景點', address: '彰化縣社頭鄉清水岩路 1 之 1 號', description: '展示昆蟲標本，旁邊是縣定古蹟清水岩寺。', latitude: 23.885792, longitude: 120.613639, query: '清水岩生態展示中心 彰化縣社頭鄉清水岩路1之1號' },
  { id: 'lake', n: 13, name: '月眉池', category: '景點', address: '彰化縣社頭鄉山腳路三段一帶', description: '適合散步拍照的池畔景點，也是環鄉接駁停靠點。', latitude: 23.919595, longitude: 120.604363, query: '社頭月眉池 彰化縣社頭鄉山腳路三段' },
  { id: 'park', n: 14, name: '里樂公園', category: '景點', address: '彰化縣社頭鄉里仁段 755 地號', description: '共融式親子公園，有襪子與芭樂造型遊具。', latitude: 23.897, longitude: 120.586, query: '社頭里樂公園 彰化縣社頭鄉里仁段755地號' },
  { id: 'baguo', n: 15, name: '芭哥樂妹農場', category: '採果與農特產', address: '彰化縣社頭鄉清水岩路 70 號旁', description: '草生栽培芭樂園，有採果導覽；採果需預約。', latitude: 23.89523, longitude: 120.601147, query: '芭哥樂妹農場 彰化縣社頭鄉清水岩路70號' },
  { id: 'haohan', n: 16, name: '好瀚農場', category: '採果與農特產', address: '彰化縣社頭鄉忠勇街 130 號', description: '買芭樂與採果都需預約，出發前請先聯絡農場。', latitude: 23.900804, longitude: 120.597993, query: '好瀚農場 彰化縣社頭鄉忠勇街130號' },
  { id: 'nandi', n: 17, name: '湳底社區發展協會', category: '採果與農特產', address: '彰化縣社頭鄉湳底一巷 475 號', description: '販售湳得豆腐乳等社區手作，去之前請確認有貨。', latitude: 23.915958, longitude: 120.58024, query: '湳底社區發展協會 彰化縣社頭鄉湳底一巷475號' },
  { id: 'coop', n: 18, name: '社頭鄉農會農特產品精品館', category: '採果與農特產', address: '彰化縣社頭鄉清水岩路 12-2 號', description: '可選購芭樂心葉茶、龍眼乾、桂圓麵等農會伴手禮。', latitude: 23.889511, longitude: 120.609209, query: '社頭鄉農會農特產品精品館 彰化縣社頭鄉清水岩路12-2號' },
  { id: 'zheng', n: 22, name: '正福堂食品廠', category: '採果與農特產', address: '彰化縣社頭鄉員集路一段 694 號', description: '古早味餅店，香港桃酥酥鬆；營業資訊請先確認。', latitude: 23.889998, longitude: 120.587539, query: '正福堂食品廠 彰化縣社頭鄉員集路一段694號' },
  { id: 'temple', n: 23, name: '清水岩寺', category: '文化參拜與上山', address: '彰化縣社頭鄉清水岩路 1 號', description: '清雍正年間創建的縣定古蹟，春節前後茶花盛開。', latitude: 23.88674, longitude: 120.61378, query: '清水岩寺 彰化縣社頭鄉清水岩路1號' },
  { id: 'trail', n: 24, name: '十八彎古道', category: '文化參拜與上山', address: '清水岩停車場，彰化縣社頭鄉清水岩路', description: '昔日挑鹽古道，環狀約 1 小時；步道狀況請先確認。', latitude: 23.8811, longitude: 120.6232, query: '清水岩停車場 彰化縣社頭鄉清水岩路' },
  { id: 'tianmen', n: 25, name: '枋橋頭天門宮', category: '文化參拜與上山', address: '彰化縣社頭鄉橋頭村媽祖廟街 43 號', description: '約 1755 年創建的媽祖廟，前往前請確認開放資訊。', latitude: 23.916692, longitude: 120.582241, query: '枋橋頭天門宮 彰化縣社頭鄉橋頭村媽祖廟街43號' },
  { id: 'lohas', n: 19, name: '樂活襪之鄉博物館', category: 'DIY體驗', address: '彰化縣社頭鄉社石路 559 號', description: '全台第一座織襪觀光工廠，有導覽與襪子娃娃 DIY。', latitude: 23.903197, longitude: 120.602111, query: '樂活襪之鄉博物館 彰化縣社頭鄉社石路559號' },
  { id: 'wangzi', n: 20, name: '襪仔王 勝鴻觀光工廠', category: 'DIY體驗', address: '彰化縣田中鎮員集路三段 440 巷 16 弄 1 號', description: '免費參觀，有古董織襪機與襪子娃娃 DIY。', latitude: 23.874598, longitude: 120.587755, query: '襪仔王觀光工廠 彰化縣田中鎮員集路三段440巷16弄1號' },
  { id: 'fujing', n: 21, name: '福井食堂', category: '吃喝', address: '彰化縣社頭鄉社斗路一段 336 號', description: '鐵道文物館裡的火車主題餐廳，營業時間請先確認。', latitude: 23.896927, longitude: 120.585212, query: '福井食堂 彰化縣社頭鄉社斗路一段336號' },
  { id: 'weng', n: 26, name: '翁仔義桶仔雞', category: '吃喝', address: '彰化縣社頭鄉山腳路二段 606 號', description: '現烤桶仔雞，約需等 1 小時，建議先預約。', latitude: 23.908867, longitude: 120.608947, query: '翁仔義紅燒羊肉爐桶仔雞 彰化縣社頭鄉山腳路二段606號' },
  { id: 'xingfu', n: 27, name: '幸福覓境咖啡甜點', category: '吃喝', address: '彰化縣社頭鄉仁和村石坑一巷 19-18 號', description: '半山腰的甜點咖啡，可看高鐵與夕陽；營業資訊請確認。', latitude: 23.910353, longitude: 120.620993, query: '幸福覓境咖啡甜點 彰化縣社頭鄉仁和村石坑一巷19-18號' },
  { id: 'garlic-noodles', n: 28, name: '社頭蒜頭麵', category: '吃喝', address: '彰化縣社頭鄉員集路二段 568 號', description: '主食有切仔麵與米苔目，蒜頭可自行添加。', latitude: 23.9042, longitude: 120.5845, query: '社頭蒜頭麵 彰化縣社頭鄉員集路二段568號' },
  { id: 'guava-stalls', n: 29, name: '冠軍芭樂攤一條街（翁仔義附近）', category: '採果與農特產', address: '山腳路二段，翁仔義周邊（區域概略位置）', description: '沿路有不少芭樂攤，有些沒有店名；標記代表翁仔義附近的攤位聚集區，不是單一店家。', latitude: 23.908867, longitude: 120.608947, query: '社頭鄉山腳路二段 翁仔義附近芭樂攤', mapUrl: mapSearch('社頭鄉山腳路二段 翁仔義附近芭樂攤'), mapActionLabel: '在 Google 地圖搜尋區域' },
  { id: 'shinhochun-diy', n: 35, name: '新和春醬油漬物工廠（傳統鳳梨醬 DIY）', category: 'DIY體驗', address: '彰化縣社頭鄉廣興村社斗路一段 592 號', description: '傳統鳳梨醬手作約 30 分鐘；價格、預約與成團條件請先向店家確認。', latitude: 23.896991, longitude: 120.581321, query: '新和春醬油漬物工廠 彰化縣社頭鄉社斗路一段592號', websiteUrl: 'https://www.shinhochun.com.tw/product/%e3%80%8e%e5%82%b3%e7%b5%b1%e9%b3%b3%e6%a2%a8%e9%86%ac%e3%80%8f%e6%89%8b%e4%bd%9c%e9%ab%94%e9%a9%97/', websiteLabel: '體驗與預約資訊' },
  { id: 'ashin-stay', n: 36, name: '阿信的家（社頭民宿）', category: '住宿', address: '彰化縣社頭鄉龍井村水井巷 2-7 號', description: '社頭在地合法登記民宿，位於山腳果園一帶；房況與房價請直接洽詢。附近田中、員林住宿可透過訂房平台查詢。', latitude: 23.91973, longitude: 120.61271, query: '阿信的家 彰化縣社頭鄉水井巷2-7號', websiteUrl: 'https://tourism.chcg.gov.tw/AcmdContent.aspx?id=75&chk=18dcb8a2-d5ee-4994-af0e-cb564ae6cf36&l=TW', websiteLabel: '彰化旅宿資訊', availabilityUrl: 'https://www.booking.com/landmark/tw/she-tou-che-chan.zh-tw.html', availabilityLabel: '查詢附近房況' },
  { id: 'ai-zai-jia-stay', n: 37, name: '艾在家背包客棧（艾在家手作皂工坊）', category: '住宿', address: '彰化縣社頭鄉山湖村山腳路一段 659 號', description: '山湖村的背包客棧，提供多人合住房型與共用衛浴；房況、價格及入住資訊請以 Airbnb 頁面為準。', mapUrl: 'https://share.google/2sn8kifVQCzT80Ad6', mapActionLabel: '查看 Google 地圖位置', websiteUrl: 'https://www.airbnb.com.tw/rooms/992432062725578559', websiteLabel: 'Airbnb 訂房資訊' },
  { id: 'tai-an-rock', n: 30, name: '泰安岩', category: '文化參拜與上山', address: '彰化縣社頭鄉廣興村廣興巷 13 號', description: '清道光年間創建的觀音信仰寺廟，登錄為彰化縣歷史建築。', latitude: 23.90105, longitude: 120.58161, query: '社頭泰安岩 彰化縣社頭鄉廣興巷13號' },
  { id: 'qing-sheng-temple', n: 31, name: '清聖宮', category: '文化參拜與上山', address: '彰化縣社頭鄉清水村清興路 50 巷 71 號', description: '清水村的玄天上帝信仰中心，位於清水岩遊憩區與山徑周邊。', latitude: 23.888885, longitude: 120.605951, query: '社頭清聖宮 彰化縣社頭鄉清興路50巷71號' },
  { id: 'xie-tian-temple', n: 32, name: '協天宮', category: '文化參拜與上山', address: '彰化縣社頭鄉社頭村員集路二段 213 號', description: '主祀關聖帝君，位於社頭市區。', latitude: 23.89843, longitude: 120.587601, query: '社頭協天宮 彰化縣社頭鄉員集路二段213號' },
  { id: 'dou-shan-shrine', n: 33, name: '斗山祠', category: '文化參拜與上山', address: '彰化縣社頭鄉埤斗村清興路 19 號', description: '蕭氏家族宗祠，社頭的縣定古蹟；參觀開放資訊請先確認。', latitude: 23.882953, longitude: 120.604925, query: '社頭斗山祠 彰化縣社頭鄉清興路19號' },
  { id: 'liu-residence', n: 34, name: '月眉池劉宅古厝', category: '景點', address: '彰化縣社頭鄉山腳路三段 632 巷 10 弄 1 號', description: '八卦山腳下的傳統聚落古厝群，請尊重住戶與私人空間。', latitude: 23.92521, longitude: 120.60359, query: '月眉池劉宅古厝 彰化縣社頭鄉山腳路三段632巷10弄1號' },
].map((place) => ({
  ...place,
  mapUrl: place.mapUrl ?? directions(place.query ?? place.address),
  color: {
    吃喝: '#FFC83D',
    景點: '#8FD66B',
    '採果與農特產': '#7FD0D0',
    DIY體驗: '#FF8A7A',
    織襪: '#FF8A7A',
    '文化參拜與上山': '#B5382B',
    住宿: '#6A76B7',
    '交通與會場': '#1F6F4A',
  }[place.category],
}))

export const festivalDays = [
  { date: '12/11（五）', label: '12 月 11 日 週五', theme: '台語新潮流', hours: '9:00–21:30', stage: '向蕙玲、陳孟賢、杜忻恬、郭忠祐', shuttle: '09:00–22:00；每 20 分鐘一班，人滿即發車' },
  { date: '12/12（六）', label: '12 月 12 日 週六', theme: '金曲大世代', hours: '9:00–21:30', stage: '19:30 晚會：彭佳慧、梁文音、張文綺、蘇侯宇', shuttle: '09:00–22:00；每 20 分鐘一班，人滿即發車' },
  { date: '12/13（日）', label: '12 月 13 日 週日', theme: '全民愛嘻哈', hours: '9:00–17:30', stage: '玖壹壹、潤少、C.Holly、DJ 妖嬌（演出時段請看公所公告）', shuttle: '09:00–19:00；每 20 分鐘一班，人滿即發車' },
]

export const transitLines = [
  { name: '紅線', color: '#E5574A', route: '社頭火車站 ⇄ 活動會場', time: '12/11–12/12 09:00–22:00；12/13 09:00–19:00。免費，每 20 分鐘一班，人滿即發車。' },
  { name: '藍線', color: '#4C6EF5', route: '彰化高鐵站、高鐵車站停車場 ⇄ 活動會場', time: '12/11–12/12 09:00–22:00；12/13 09:00–19:00。免費，每 20 分鐘一班，人滿即發車。', boarding: '從高鐵 1 號出口出站後左轉，走到站區路二段再右轉；沿路直行，經過紅綠燈到站區路一段，接駁車乘車處在左手邊。' },
  { name: '黃線', color: '#FFC83D', route: '社頭火車站 → 忠義路花海與市集 → 清水岩生態展示中心', time: '12/11–12/13 09:00–17:00。免費環鄉接駁。' },
]

export const transitOptions = [
  {
    title: '搭台鐵',
    description: '在社頭站下車，站前可租 MOOVO 電動輔助自行車，前往市區景點。',
  },
  {
    title: '搭高鐵',
    description: '在高鐵彰化站下車，搭乘藍線免費接駁車往返高鐵站與活動會場。',
  },
  {
    title: '自行開車',
    description: '前往清水岩一帶可走台 76 線林厝交流道，再接山腳路（137 縣道）。',
  },
  {
    title: '搭客運與騎車',
    description: '可查詢彰化客運 6915 路線；MOOVO 站點設於社頭站與清水岩一帶。',
  },
]
