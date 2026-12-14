# Taiwan Quest – Mission Control v0.2.1

## GitHub Pages 部署

1. 解壓縮 ZIP，將全部檔案上傳到原 Mission Control Repository 的根目錄，取代舊版。`index.html`、`missions.json`、`app.js`、`sw.js` 必須在同一目錄。保留 `.nojekyll`。
2. Settings → Pages → Deploy from a branch → main / (root) → Save。
3. 開啟 GitHub Pages 網址。首次開啟會自動載入 `missions.json`，不需額外匯入或密碼。舊版可能需重新整理一次，讓新版 Service Worker 接管。
4. 在最終使用的手機瀏覽器或主畫面 App 確認資料已顯示，並完成首次連網載入後，測試飛航模式。

## 資料

- 內建 10 個任務、4 張文字備援卡、14 張原始紙本圖及兩段 MP3。
- 既有 v0.2 本機資料優先保留，不因重新部署而覆蓋。新裝置使用網站內建資料。網站資料變更不會自動合併既有本機資料；可用匯入／還原功能手動替換，請先匯出備份。
- 進度、筆記、答案修改與替換附件儲存在 IndexedDB，不同步到 GitHub。完整 JSON 匯出／匯入仍可使用。
- 不含行動紀錄、PIN 或加密。部署內容可由具有網站存取權的人讀取，僅知道網址不構成存取控制。
- 音檔仍待人工聽校；備援卡為文字重建版，非正式印刷原稿。
- 不需要 npm、伺服器或 API key。請以 HTTPS 網站使用，不建議直接雙擊 index.html（file:// 的 fetch 與 Service Worker 受到瀏覽器限制）。
