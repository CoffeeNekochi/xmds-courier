# TASKS.md —《消滅都市｜深夜運輸屋》（`xmds-courier`）進度看板

> 作業規範請見 `AGENTS.md`；品牌文案請見 `BRAND.md`；產品規格請見 `SPEC.md`。

## M0｜專案底座與 Agent 規範確立（首次 Commit 邊界）

- [x] **M0-1 安全隔離先行**：建立 `.gitignore` 隔離 `local_workspace/`、`.venv/` 與原始遊戲資產，並定案 `BRAND.md`。
- [x] **M0-2 規範與專案初始化**：建立 `AGENTS.md`、`TASKS.md`、`.nvmrc`（Node `24`）、`package.json`（`xmds-courier`）、`tsconfig.json`、`astro.config.mjs`，本地安裝 Astro + React + Tailwind v4 + Motion + Zod。
- [x] **M0-3 圖資契約與自動化防線**（依賴 M0-2）：
  - 建立 `src/schemas/asset-manifest.ts`（Zod SSOT）與 `src/data/glossary.json`（v1.0.0）。
  - 建立 `scripts/generate_placeholders.mjs`，產生四種標準尺寸 SVG 佔位圖與 `src/data/assets-manifest.json`。
  - 建立 `scripts/verify_assets.mjs`，檢核 manifest 型別、實體佔位檔存在與尺寸一致，並掃描禁止直接寫死圖片路徑。
- [x] **M0-4 雙版型與 `<GameAsset />` 骨架**（依賴 M0-3）：
  - 建立 `GameAsset.astro` 與 `GameAsset.tsx`。
  - 建立 `ShowcaseLayout.astro`、`UtilityLayout.astro` 與 `PersistentBarStub.tsx`（`<ClientRouter />` + `transition:persist`）。
  - 建立空白驗收頁 `/`（Showcase）與 `/units`（Utility），覆蓋四種佔位槽位與最小 `Motion` React Island。
- [x] **M0-5 CI/CD 流水線**（可與 M0-4 平行）：建立 `.github/workflows/deploy.yml`（PR 跑 `npm run verify`，push `main` 自動部署純靜態 `dist/` 至 Cloudflare Pages `xmds-courier`）。
- [x] **M0-6 M0 實證驗收**（依賴 M0-4, M0-5）：
  - 錯例測試：驗證 `verify_assets.mjs` 確實會攔截錯誤尺寸與寫死圖片路徑（驗證後還原）。
  - 執行 `npm run verify`（`verify:assets` + `astro check` + `astro build`）零錯誤通過。
  - 驗證建置靜態產物 `dist/` 包含 `<ClientRouter />`、`data-astro-transition-persist="xmds-ost-shell"` 與四種標準佔位槽位（註：本機 Chrome 未開啟遠端偵錯，375px 互動視窗實測可由站長於本機 `npm run preview` 打開確認，或於 M1 本地 Playwright 納入自動化檢核）。
- [x] **M0-7 首次版控提交**：確認 `git status` 乾淨且絕不含 `local_workspace/` 檔案，完成第一次 `git commit`。

---

## M1｜數位紀念館 MVP 上線（佔位圖先行，下一階段對話開始）

> **前置準備**：`frontend-design` Skill 已安裝於 `.agents/skills/frontend-design/SKILL.md`；M1 開工時於本地安裝 `playwright` 至 `devDependencies`。
> **執行批次（已拍板）**：採 3 批小步交付並逐批實證驗收：
> - **Wave 1**：`M1-1`（舊 Wix 6 頁爬蟲搶救）＋ `M1-2`（雙世界正式 Layout、`#171717` 展開式 Spotify 常駐 OST 電臺、防機器人聯絡設定檔）
> - **Wave 2**：`M1-3`（白晝畫冊首頁大廳）＋ `M1-4`（`/characters` 主線核心角色舞台）
> - **Wave 3**：`M1-5`（`/story/*` 互動劇情＋`/story/animation` 動畫與總監信）＋ `M1-6`（`/guide/*` 新手／技能／神器／魂體攻略與小抄）＋ `M1-7`（`verify-site` Skill）
> - **導覽歸位規則**：維持 `BRAND.md` 4 鍵直白導覽列；攻略 4 頁全數收進 `/guide/*`（`nocturnal`），動畫化與製作總監的信收進 `/story/animation`（`memorial`）；日後可視需求補設 OST 導聽與正版購買資訊專頁。

- [x] **M1-1 [軌道 A] 舊站資料搶救（Wix → 結構化 MDX）**：建立 `scripts/scrape_wix_story.mjs`，以本地 Playwright 批次抓取舊 Wix 以下分頁並轉為結構化內容（實際搶救 20/20 頁，含 12 篇《動畫の信 vol.1～12》、`/sidestory` 與 `/chapter4`，輸出至 `src/content/rescued/` 與 `src/data/rescued-index.json`）：
  - 主線劇情：`https://xmdstaiwan.wixsite.com/xmdstaiwan/story`
  - 新手教學：`https://xmdstaiwan.wixsite.com/xmdstaiwan/blank`
  - 技能系統介紹：`https://xmdstaiwan.wixsite.com/xmdstaiwan/blank-4`
  - 神器聖物：`https://xmdstaiwan.wixsite.com/xmdstaiwan/af`
  - 魂體攻略秘籍：`https://xmdstaiwan.wixsite.com/xmdstaiwan/blank-2`
  - 遊戲動畫化（含介紹與每集製作總監寫的信）：`https://xmdstaiwan.wixsite.com/xmdstaiwan/animation`
- [x] **M1-2 [軌道 B] 全站常駐殼層（Global Shell）**：
  - **多來源合法 OST 電臺**（`#171717` 錨點 + `transition:persist` 跨頁不斷音，副標依 `BRAND.md`）：考量官方 YT 曲目多未公開，改採 `provider: 'spotify' | 'youtube' | 'external'` 彈性設定（優先嵌入 Spotify 官方專輯 Embed，並附各平台正版導聽連結；**嚴禁連結非授權 MP3 下載站**）：
    - 消滅都市 OST 1（Spotify）：`https://open.spotify.com/album/1GIqIa6wwu2AnuEUpamRPA`
    - 消滅都市 OST 2（Apple Music）：`https://music.apple.com/jp/album/%E6%B6%88%E6%BB%85%E9%83%BD%E5%B8%82-original-soundtrack-2/1385906059?l=en-US`
    - TV 動畫 OST 2019（Spotify）：`https://open.spotify.com/album/55y4z6CgNz5FO9d8nJ9qij`
    - AFTERLOST OST 2020（LINE MUSIC）：`https://music.line.me/webapp/album/mb0000000001c3d349`
    - LAST ALBUM 2020（Bilibili）：`https://www.bilibili.com/video/BV1H3411N7zX/`
  - **防機器人社群入口＋無登入勘誤表單**：**嚴禁**在公開頁面或 Git 放置 LINE 群組直接邀請連結（防廣告機器人）；M1 改設計無登入勘誤與入群申請表單或審批中轉流程。
  - **全域導覽與非營利頁尾**（含 `原・消滅都市小粉絲` 與 `<meta name="darkreader-lock" />`）。
- [x] **M1-3 [軌道 C1] 首頁大廳（`/`）**：白晝畫冊紀念館（`data-world="memorial"`、`ShowcaseLayout` 滿版構圖）、右側機械齒輪浮水印、斜切暗色過場＋跨縫直書玫瑰薰衣草絲帶、右側 `45°` 菱形導覽點、五大入口分流（含 `/coop` 協力回歸）、最新補完日誌與防機器人社群聯絡入口。
- [x] **M1-4 [軌道 C2] 主線核心角色舞台（`/characters`）**：16 位核心劇情角色檔案、等比例佔位剪影破框立繪、`Motion` `AnimatePresence` 切換動效、經典台詞反白條、鍵盤 `←`/`→` 與手機左右滑動輪播、一鍵連動常駐 OST 電臺。
- [x] **M1-5 [軌道 C3] 互動式劇情整理（`/story/*`）**（依賴 M1-1, M1-2）：互動章節時間軸、仿遊戲視覺對話卡片、專有名詞速查卡、防雷進度濾鏡（Spoiler Guard、`localStorage`）、章節 BGM 連動，以及 `/story/animation` 完整呈現下田製作總監 12 篇《動畫の信》。
- [x] **M1-6 [軌道 C4] 新手與回鍋教學（`/guide/*`）**：消滅都市0. 離線重溫與協力回歸雙路線分流、可搜尋日文介面翻譯小抄、4 大核心機制圖卡、`localStorage` 開荒 Checklist，以及完整整合舊站搶救的 4 篇核心攻略（新手／技能／神器／魂體）。
- [x] **M1-7 [匯流驗收] 建立 `verify-site` Skill 與實證測試**：已建立 `.agents/skills/verify-site/SKILL.md` 並透過 `scripts/verify_site.mjs` 完成全 7 頁 375px 手機版零橫向捲軸、跨 4 頁 OST 不斷線、`verify_assets.mjs` 與 Zod 全綠實測。
- [ ] **M1-8 [上線導流] Cloudflare Pages 正式發布**：設定 GitHub Secrets 觸發正式部署至 `xmds-courier`，於舊 Wix 站掛上頂部搬遷公告橫幅。

---

## M2｜離線版 APK 解析、R2 無縫換圖與雙語圖鑑（預留）

- [ ] 開通 Cloudflare R2（免費 10 GB + 不可變快取標頭 + WAF Referer 防盜鏈）並以 `uv` 建立專案獨立 Python `.venv`。
- [ ] 撰寫確定性 Python ETL（以 `.venv\Scripts\python.exe` 執行）提取高解析去背立繪與 ~1,000 張念靈圖資轉 WebP 上傳 R2，更新 `assets-manifest.json` 狀態為 `ready`（零修改 UI 無縫換圖）。
- [ ] 解析離線版日文數值寫入 `data/base/`（Zod 校驗），補齊 `glossary.json` 並建立 `xmds-jp-translator` Skill 產出繁中翻譯與技能標籤。
- [ ] 實作 `/units/*` 視覺反查網格（MiniSearch + TanStack Table + `@tanstack/react-virtual`）、三語系切換與 Pagefind 全文檢索。

---

## M3｜兔兔私服 Overlay 與深度計算工具（預留）

- [ ] 建立 `data/overlays/tutu-ps/` 差分覆寫層與 `resolveDataset` 合併引擎（含 Zod 回歸測試），於圖鑑與詳情頁高亮私服差異。
- [ ] 實作隊伍模擬器與傷害／倍率計算機（純函式核心 + Vitest 實機誤差為 0 測試 + `lz-string` 版本化 URL 分享 + 手機版底部常駐結果列）。
- [ ] 視社群回饋擴充人物關係互動節點圖。
