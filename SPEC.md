# SPEC.md —《消滅都市》繁中數位紀念館與工具站產品規格書（v1.2）

## 1. 專案定位與背景

* **專案目標**：打造非官方、非商業的《消滅都市》繁體中文「數位紀念館 ＋ 離線版／私服實用工具站」，無痛取代受限於 Wix CMS 條目上限的舊站（`https://xmdstaiwan.wixsite.com/xmdstaiwan`）。
* **目標環境雙軌**：
  1. **官方日文離線版（Offline Baseline）**：數值已凍結，但全介面與技能為日文，台灣玩家存在明顯的語言與查表門檻。
  2. **兔兔版社區私服（Tutu Private Server Overlay）**：社區企圖恢復多人合作與連線遊玩的私服版本，未來可能包含專屬數值平衡、合作副本或系統改動。
* **基礎設施成本目標**：**$0 / 月**（純靜態架構，僅自訂網域年費）。
* **維運編制**：前期採 **「1 名站長 ＋ AI Agents」Agent-Native Repo 模式**；預留結構化資料與 Git-based 工作流，未來若有非工程師社群成員加入，可無痛掛載 Sveltia CMS 網頁後台。

---

## 2. 核心技術與架構規約（Architecture & Constraints）

* **前端與雙版型架構**：Astro（`output: 'static'`）＋ React Islands（按需 Hydration：`client:visible` / `client:idle`）＋ Tailwind CSS ＋ `Motion`（原 Framer Motion），透過 GitHub Actions 建置並部署至 **Cloudflare Pages**。同一個 Astro 專案內依頁面目的採「雙版型並存」：
  1. **全螢幕官網展演版型（Showcase Layout）**：用於首頁大廳、主線核心角色舞台、劇情章節過場。拿掉傳統側邊欄，支援破框去背立繪、斜切幾何遮罩、毛玻璃資訊卡、背景巨幅英文／片假名字體與 `<ClientRouter/>` 平滑轉場。
  2. **高密度實用工具版型（Utility Layout）**：用於千筆雙語角色圖鑑、技能速查、新手教學與未來計算機，確保快速檢索與流暢捲動。
* **佔位先行與無縫替換圖資契約（Placeholder-First Asset Contract）**：
  * 所有 UI 元件嚴禁寫死圖片路徑，一律透過統一的 `<GameAsset id="..." />` 元件查詢 `src/data/assets-manifest.json`。
  * `assets-manifest.json` 每筆資源皆標註 `status: "placeholder" | "ready"`、`slot`、`width`、`height` 與 `focalPoint`。
  * **Phase 1（M0/M1）四種標準尺寸 SVG 佔位圖槽位**：
    1. `showcase_full`（`1024 × 1440`，直式去背）：`/characters` 主線核心角色舞台立繪框。
    2. `dialog_avatar`（`256 × 256`，1:1 正方）：`/story/*` 仿遊戲對話卡片角色頭像框。
    3. `unit_icon`（`128 × 128`，1:1 正方）：`/units/*` 圖鑑篩選網格與底部輪播頭像框。
    4. `story_banner`（`1600 × 900`，16:9 寬屏）：首頁大廳與 `/story/*` 章節過場主視覺。
  * **Phase 2（M2）**：APK 高解析圖資解包轉 WebP 上傳至 Cloudflare R2 後，僅需由 ETL 腳本更新 `assets-manifest.json` 並將狀態轉為 `ready`，**零修改 UI 程式碼即可全站無縫替換為真實高解析圖資**。
* **圖資託管（M2 開通）**：從離線版 APK 透過確定性 Python ETL 腳本提取約 1,000 張圖資與主線核心高解析去背立繪，批次轉為 WebP 上傳至 **Cloudflare R2**（免費 10 GB、零出站費），綁定自訂子網域並設定：
  * `Cache-Control: public, max-age=31536000, immutable`
  * Cloudflare WAF Referer 防盜鏈。
* **雙軌檢索**：
  * **長文攻略／劇情檢索**：Pagefind（建置期靜態分片索引，支援 `data-pagefind-meta` 注入中日文別名與玩家黑話）。
  * **角色圖鑑／技能篩選**：預壓縮 JSON ＋ MiniSearch（模糊比對）＋ TanStack Table ＋ `@tanstack/react-virtual`（千筆資料 60 FPS 捲動）。
* **資料單一來源與差分架構（SSOT + Base/Overlay）**：
  * `data/base/`：官方日文離線版基準數值（不可變基準層）＋ 繁中翻譯對照。
  * `data/overlays/tutu-ps/`：**兔兔版私服差分覆寫層**（僅記錄與離線原版相異的欄位、合作副本標記與改動備註）。架構保留 `data/overlays/<server_id>/` 擴充彈性。
  * `src/data/assets-manifest.json`：由腳本生成與更新，嚴禁手改，作為全站圖片防幻覺斷圖驗證基準。
  * `src/data/glossary.json`：繁中固定術語表，供 AI Agents 批次翻譯時強制鎖定專有名詞。
* **合規與安全紅線（寫入 `AGENTS.md`）**：
  * 嚴禁提交原始 APK、反編譯碼、未加工原始解包資產至公開 Git Repo（一律鎖在 `.gitignore` 的 `local_workspace/`）。
  * 嚴禁於 R2 託管或串流遊戲原始音訊檔（含 BGM 與 CV 語音）；OST 電臺與角色代表曲一律透過 **YouTube IFrame API** 實作歌單外殼。
  * 全站頁尾標示非官方非營利社群聲明與版權歸屬。

---

## 3. 資訊架構與核心功能規格

### 3.1 全站常駐介面（Global Shell）
* **OST 電臺迷你播放器**：置於畫面底部，使用 Astro `<ClientRouter/>` ＋ `transition:persist` 確保**跨頁切換音樂不中斷**。支援主題歌單（主線燃曲、深夜抒情、Boss 戰、隨機電臺），並支援劇情頁與角色展演頁一鍵觸發對應 BGM。
* **全域指令列（`⌘K` / `Ctrl+K`）**：整合全文檢索、角色速查（繁中／日文原名／俗稱）與快速導覽。
* **版本環境切換器**：支援切換 `離線原版` 與 `兔兔私服`，狀態同步至 URL Query（`?env=offline` / `?env=tutu_ps`）。
* **無登入勘誤回報與社群入口**：每個條目頁尾附「回報錯誤／補充資料」連結（外連免費無登入表單如 Tally / Google Form），並於導覽列與首頁放置現有 **LINE 群導流卡**。

### 3.2 頁面模組清單

| 路徑 | 模組名稱 | 版型 | 核心使用者體驗與互動規格 |
| :--- | :--- | :--- | :--- |
| `/` | **首頁（紀念館大廳）** | 官網展演版型 | 全螢幕都市夜景氛圍主視覺、五大入口分流（角色舞台、互動劇情、雙語圖鑑、新手入坑、兔兔私服資訊）、最新補完日誌、LINE 群社群導流卡。 |
| `/characters` | **主線核心角色舞台（Character Showcase）** | 官網展演版型 | 精選 15～20 位核心劇情角色（如拓也、小雪、極客、調查員、蒼真、太陽等），對標現代遊戲官網體驗：<br>1. 全螢幕場景背景＋破框立繪滑入動效（`Motion` `AnimatePresence`）。<br>2. 毛玻璃人物檔案卡＋經典台詞卡（取代 CV 語音檔）＋連動 OST 播放代表主題曲。<br>3. 底部角色頭像輪播列（支援鍵盤 `←`/`→` 與手機左右滑動無刷新切換）。<br>4. M1 先以等比例剪影佔位立繪完成所有互動與排版，M2 透過 Manifest 一鍵無縫替換高解析去背立繪。 |
| `/story/*` | **互動式劇情整理** | 混合（過場展演＋閱讀） | 1. **舊站搶救升級**：以 Playwright 批次抓取舊 Wix `/story` 文字並重構為結構化 MDX。<br>2. **互動時間軸**：依章節收合展開。<br>3. **仿遊戲視覺對話卡片**：角色頭像＋氛圍色塊＋關鍵台詞呈現，搭配專有名詞 Hover Card 預覽。<br>4. **防雷進度濾鏡（Spoiler Guard）**：選擇個人劇情進度後，超前劇透自動高斯模糊（點擊展開）。<br>5. **BGM 連動**：章節內一鍵切換 OST 電臺播放對應代表曲。 |
| `/units/*` | **雙語角色圖鑑＋技能速查** | 高密度工具版型 | 1. **視覺反查網格**：優先以「屬性 × 星數 × 系別 × 技能效果徽章」大圖示點選篩選，解決玩家打不出日文名的痛點。<br>2. **一鍵三語系切換**：支援 `雙語對照（預設）` / `純繁中` / `純日文`，偏好存於 `localStorage`。<br>3. **標準化技能徽章**：將冗長日文技能拆解為直覺標籤（砲擊倍率、倍化、吸珠/轉珠、減傷/無敵、延遲、連擊、回血、CD）。<br>4. **翻譯狀態標記**：每筆條目標註 `ai_draft`（AI 初譯）或 `verified`（人工校對）。<br>5. **兔兔私服差異高亮**：切至 `tutu_ps` 環境時，以徽章標示私服上修／改動數值與對照原值。 |
| `/guide/*` | **新手與回鍋教學** | 高密度工具版型 | 1. **雙路線分流**：「日文離線版重溫路線」與「兔兔私服連線準備路線」。<br>2. **日文介面翻譯小抄**：以標註圖卡對照主畫面、編隊、強化、覺醒等常用日文按鈕。<br>3. **核心機制圖解與本機 Checklist**：連鎖（Chain）、FEVER、珠子屬性圖卡與開荒進度勾選表（存於 `localStorage`）。 |
| `/tools/*` | **深度工具區（Phase 3）** | 高密度工具版型 | 隊伍模擬器、傷害／倍率計算機（純函式核心＋實機數值 Vitest 回歸測試＋`lz-string` URL 分享編解碼＋手機版底部常駐結果列）、人物關係互動節點圖。 |

---

## 4. 翻譯一致性框架（`src/data/glossary.json` 結構草案）

為避免 AI Agents 批次轉譯近千隻日文角色與技能時發生譯名分裂，所有翻譯腳本與 Agent Prompt 必須讀取並遵循以下固定術語表格式：

```json
{
  "meta": {
    "version": "1.0.0",
    "policy": "嚴格採用台灣繁體中文玩家習慣譯名；未收錄名詞保留日文原文並標記待校對；日後若取得戰谷代理版譯名資料可補入並升級為 verified"
  },
  "attributes": {
    "火": "火",
    "水": "水",
    "木": "木",
    "光": "光",
    "闇": "闇"
  },
  "types": {
    "超越系": "超越系",
    "アート系": "藝術系",
    "スポーツ系": "運動系",
    "癒し系": "治癒系",
    "バランス系": "平衡系",
    "アングラ系": "地下系",
    "体力系": "體力系",
    "攻撃系": "攻擊系",
    "回復系": "回復系"
  },
  "coreTerms": {
    "タマシイ": "念靈",
    "チェイン": "連鎖（Chain）",
    "フィーバー": "FEVER",
    "スフィア": "念珠",
    "ダイブ": "衝刺（Dive）",
    "砲台": "砲擊",
    "エンハンス": "攻擊倍化",
    "遅延": "延遲",
    "トラップ": "陷阱"
  },
  "aliases": {
    "說明": "供 Pagefind 與 MiniSearch 索引的玩家黑話與簡稱對照表，於 Phase 2 持續補完"
  }
}
```

---

## 5. 分階段里程碑與驗收標準（Milestones）

### M0｜專案底座與 Agent 規範確立
* **任務**：建立 GitHub Repo、設定 `.gitignore`（鎖死 `local_workspace/` 與 `.venv/`）、撰寫 `AGENTS.md`、初始化 Astro + React + Tailwind + `Motion` 雙版型骨架、建立 `<GameAsset />` 佔位映射元件與四種標準尺寸 SVG 佔位圖產生器（`showcase_full` / `dialog_avatar` / `unit_icon` / `story_banner`）、建立 `verify_assets.mjs`、開通 **Cloudflare Pages** 並建立 GitHub Actions 自動部署流水線（Cloudflare R2 留待 M2 開通）。
* **驗收標準**：空白雙版型站點透過 Push 自動部署至 Cloudflare Pages，且四種標準佔位圖解析與斷圖檢查腳本（`verify_assets.mjs`）正常執行。

### M1（Phase 1）｜數位紀念館 MVP 上線（佔位圖先行）
* **任務**：
  1. 以本機 Playwright 腳本搶救舊 Wix `/story` 文字並轉換為結構化 MDX。
  2. 完成首頁大廳、`/characters` 主線核心角色舞台（以等比例佔位剪影立繪完成全套切換動效、毛玻璃卡片與鍵盤／手勢操作）。
  3. 完成互動式劇情框架（時間軸＋防雷開關＋前幾章示範頁）、全站常駐 OST 電臺（YouTube IFrame API）、新手教學＋日文介面翻譯小抄、LINE 群導流與無登入勘誤回報入口。
* **驗收標準**：
  * 全站純靜態零錯誤建置（$0 基礎設施費用）。
  * 切換頁面時底部 OST 電臺持續播放不中斷；`/characters` 角色切換轉場流暢且桌面／手機破框排版不跑版。
  * 舊 Wix 站點掛上頂部搬遷公告橫幅，正式開始導流。

### M2（Phase 2）｜離線版 APK 解析、無縫換圖與雙語角色圖鑑
* **任務**：
  1. 開通 **Cloudflare R2** 免費 Bucket（10 GB）與自訂子網域（設定不可變快取標頭與 WAF Referer 防盜鏈），並建立專案獨立 Python `.venv`。
  2. 探勘離線版 APK 引擎，撰寫確定性 Python ETL 腳本提取主線高解析去背立繪與 ~1,000 張念靈圖資轉 WebP，同步至 R2 並更新 `assets-manifest.json`（將對應條目由 `placeholder` 轉為 `ready`，無痛替換 M1 佔位圖）。
  3. 提取離線版角色／技能原始日文數值，通過 Zod Schema 驗證寫入 `data/base/`。
  4. 補齊 `glossary.json`，由 AI Agents 依術語表批次產出繁中翻譯與標準化技能標籤（標註 `ai_draft`）。
  5. 實作 `/units` 視覺篩選網格、三語系切換開關、中日文＋俗稱檢索與 `verify_assets.mjs` 斷圖防線。
* **驗收標準**：
  * 不需修改 `/characters` 或 `/story` 既有 UI 程式碼，全站佔位圖即自動升級為 R2 高解析去背立繪。
  * `verify_assets.mjs` 與 Zod 校驗全數通過（0 斷圖、0 型別錯誤）。
  * 抽檢 R2 圖片回傳 `cache-control: public, max-age=31536000, immutable` 與 `cf-cache-status: HIT`。
  * 桌面與手機端篩選近千筆圖鑑維持流暢，日文原名、繁中譯名與技能標籤皆可即時命中。

### M3（Phase 3）｜兔兔私服 Overlay 與深度計算工具
* **任務**：
  1. 實作 `data/overlays/tutu-ps/` 差分覆寫層與 `resolveDataset` 合併引擎（含 Zod 回歸測試），於圖鑑與詳情頁支援「離線原版 ↔ 兔兔私服」差異高亮。
  2. 實作隊伍模擬器與傷害／倍率計算機（純函式核心解耦、Vitest 實機數值驗證、`lz-string` 版本化 URL 分享編解碼、手機版底部常駐結果列）。
  3. 視社群回饋擴充人物關係互動節點圖。
* **驗收標準**：
  * 切換 `env=offline` 與 `env=tutu_ps` 數值準確隔離且不污染基準資料。
  * 計算機結果與實機測試誤差為 0，分享連結開啟可完整還原配置，舊版或損毀連結具備降級防崩潰機制。

---

## 6. 明確不做清單（Non-Goals）
1. **不自建站內即時聊天室**：即時互動維持導流至現有 LINE 群，避免後端成本、廣告機器人與單人版務壓力。
2. **不建置會員帳號與付費後端資料庫**：全站偏好與進度存於 `localStorage` 與 URL Query；若未來需要短網址配裝庫，再視規模評估升級 Cloudflare Workers Paid ($5/月) + D1。
3. **不在 R2 託管或散播原始音訊檔與 APK 檔案**：規避音訊版權與流量風險。