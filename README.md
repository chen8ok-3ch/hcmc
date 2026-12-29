# 玄奘大學大眾傳播學系｜給高中生的系所介紹網站

五頁式響應式靜態網站，使用原生 HTML、CSS、JavaScript。不需安裝套件、執行建置或架設後端。內容及照片依上傳的《玄奘大傳_116_2版.pptx》整理。

## 網站架構

- `index.html`：首頁、116 招生時程、預約參觀、四大方向、系所特色、介紹影音、常見問題
- `film.html`：真的拍｜影像創作
- `live.html`：真的播｜直播與運動傳播
- `drone.html`：真的飛｜無人機攝影
- `technology.html`：玩科技｜AI 與新科技
- `assets/css/style.css`：全站版面、響應式樣式
- `assets/js/config.js`：五頁 YouTube 設定
- `assets/js/main.js`：手機選單、影片播放器
- `assets/images/`：網站全部圖片（含大傳系 Logo、招生時程表、預約 QR Code 與簡報照片）
- `.nojekyll`：GitHub Pages 靜態網站設定

## 上傳 GitHub Pages

1. 解壓縮 ZIP。直接雙擊 `index.html` 可先預覽。
2. 登入 GitHub，建立新 Repository（例如 `hcu-media`）。
3. 點選 **Add file → Upload files**，上傳解壓縮後的所有檔案與整個 `assets` 資料夾，確保 `index.html` 在 Repository 根目錄，不是放在另一層資料夾裡。提交（Commit）。
4. 進入 Repository 的 **Settings → Pages**，在 **Build and deployment** 選擇 **Deploy from a branch**，Branch 選擇 **main**，資料夾選擇 **/(root)**，按 Save。
5. 等待部署完成，再從 Pages 設定頁面打開網站。通常會是 `https://你的帳號.github.io/hcu-media/`。

## 替換 YouTube 影片

以文字編輯器開啟 `assets/js/config.js`，修改對應頁面的 `url`。例如：

```js
home: { url: "https://www.youtube.com/watch?v=你的影片ID", title: "系所介紹" },
```

注意：範例中的「你的影片ID」要改成真實的 11 碼 ID，或貼完整真實 YouTube 網址。也支援 youtu.be、Shorts、embed 網址。影片設定留空時顯示保留位置；設定有效網址後，會出現播放按鈕與 YouTube 外部連結。影片在使用者點擊播放後才載入。
影像創作頁已設定原簡報第 33 頁提供的 YouTube 連結；其他四頁待補充。請確認影片能公開播放並允許嵌入，若 YouTube 限制嵌入，可用外部連結觀看。

## 更換圖片

圖片均放在 `assets/images/`，檔名以頁面命名。最簡單的方法是用同名 JPG 取代現有圖片，或在 HTML 中改以下路徑、替代文字與說明。例：

```html
<img src="assets/images/home-studio.jpg" alt="學生在攝影棚操作攝影機">
```

首頁有主視覺、四張主題卡片、特色空間圖片；四個子頁均有主視覺、三張相片區及 YouTube 區塊。
上線前請確認所有照片與影片已取得網站公開展示的授權。內容與招生資訊也應以系所最新公告為準。

## 116 招生更新

- 首頁新增 #admissions（招生時程與管道）：依上傳的 116 年度日程表整理，提供可切換篩選及原始圖檔。學系開放管道以最新招生簡章為準。
- 首頁新增 #experience（預約參觀實作與體驗）：原簡報預約 QR Code 與 Google Calendar 連結。
- 入學費用亮點依招生簡報保留；實際收費、減免條件請依最新官方公告。
- refresh.css 為新版配色及響應式樣式，interactive.js 負責篩選、照片預覽與捲動動畫，並支援減少動態效果的系統設定。

## 最新版說明

- 本 ZIP 對應目前部署的網站第 3 版，包含最新大眾傳播學系 Logo。
- 所有網頁及資源採相對路徑，支援 GitHub Pages 專案網址。解壓縮後將檔案直接放到儲存庫根目錄，勿再包一層資料夾；保留 .nojekyll 與整個 assets 資料夾。
- 本包不含私人預覽的登入限制、任何憑證或 ChatGPT Sites 部署設定。GitHub Pages 上線後通常可公開瀏覽，公開前請確認簡報照片、影片及招生內容的授權及正確性。
