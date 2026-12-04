# 社頭島遊客指南

以 Vue 3、Vite 和 Bootstrap 5 建置的響應式旅遊指南與地方雜誌，保留原始稿的手繪插畫、動畫波浪、芭襪角色與暖色版面。

## 開始使用

```sh
npm install
npm run dev
```

## 建置與預覽

```sh
npm run build
npm run preview
```

正式網站輸出在 `dist/`，可部署至支援靜態網站的主機。`shetou.html` 會導向主要入口 `index.html`。

## 部署到 GitHub Pages

將 repository 的預設分支設為 `main`，並在 GitHub 的 **Settings > Pages** 將部署來源設為 **GitHub Actions**。推送到 `main` 後，`.github/workflows/deploy.yml` 會自動建置並部署指南與雜誌兩個頁面。

GitHub Actions 會使用相對資源路徑，因此可部署在 repository Pages 子路徑；本機開發與預覽則維持根路徑。

## 專案結構

- `src/App.vue`：頁面區塊與內容組合。
- `src/MagazinePage.vue`：2026 冬季號雜誌頁內容。
- `src/components/`：導覽列、通用內容區塊、芭襪角色、地點卡片、互動地圖與芭樂挑選橫向導覽。
- `src/data/guide.js`：店家、景點、交通與地圖地點資料。
- `src/assets/main.css`：網站自訂樣式；Bootstrap 樣式由 `src/main.js` 匯入。
- `index.html`、`magazine.html`：指南與雜誌的網站入口。

指南使用固定導覽列、目前章節提示與捲動進場動畫；主導覽將吃喝採果、織襪物產、慢活景點、節慶交通分組。迷你地圖可縮放，地點標記依 `guide.js` 中的經緯度換算；新增有明確位置的地點時請一併提供座標，地址尚未確認的店家應使用地圖搜尋連結而不要填入推測座標。必要時調整 `DestinationMap.vue` 的地圖範圍。底圖仍為示意圖，實際路線請使用 Google 地圖；店家與活動資訊出發前請再次確認。正式建置會將兩個入口一併輸出至 `dist/`。
