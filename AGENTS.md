# AGENTS.md —《消滅都市｜深夜運輸屋》（`xmds-courier`）工程規範

本檔案為所有 AI Agents 在本專案（`D:\Project\Xmds`）作業的最高指令。
- 產品規格書：`SPEC.md`（v1.2）
- 品牌與視覺設計定案：`BRAND.md`（**凡涉及 UI 與版面開發的新對話，皆須先讀取 `BRAND.md`**；所有對外站名、文案、雙世界主題 Design Tokens 與 UI 分工規約以本檔為準）
- 工具鏈背景：`AGENTS_TOOLCHAIN.md`
- 當前開發進度：`TASKS.md`

---

## 1. 專案定位與成本底線

- **專案代號**：`xmds-courier`（`package.json#name` 與 Cloudflare Pages `project-name` 一致）。
- **雙軌目標**：
  1. **官方日文離線版（Offline Baseline）**：不可變基準資料層。
  2. **兔兔版社區私服（Tutu Private Server Overlay）**：以差分覆寫層記錄與原版相異的欄位與改動。
- **純靜態零月費架構（$0 / 月）**：Astro 採 `output: 'static'` 輸出純靜態站點，透過 GitHub Actions 部署至 **Cloudflare Pages**；使用者偏好與進度存於 `localStorage` 與 URL Query。
- **明確禁止技術**：嚴禁引入 Next.js 規則（RSC、Server Actions、`next/image`）、付費後端資料庫、會員帳號系統、站內即時聊天室或不必要的 SSR adapter。

---

## 2. 前端雙版型與技術規約

- **技術棧**：Astro（`output: 'static'`）+ React Islands（按需 `client:visible` / `client:idle`）+ Tailwind CSS v4（`@tailwindcss/vite`）+ `motion` + Zod。
- **雙版型並存**：
  1. `ShowcaseLayout`（全螢幕官網展演版型）：用於首頁大廳、`/characters`、劇情章節過場；移除傳統側邊欄。
  2. `UtilityLayout`（高密度實用工具版型）：用於 `/units/*`、`/guide/*`、`/tools/*`。
- **跨頁常駐殼層**：兩套版型皆載入 Astro `<ClientRouter />`，底部常駐槽掛載 `transition:persist`，確保 OST 電臺跨頁切換不斷線。
- **UI 與版面開工必讀**：**凡涉及 UI 與版面開發的新對話，皆須先讀取 `BRAND.md`**，嚴格遵守雙世界主題 Design Tokens（`src/styles/global.css`：首頁與回憶廊採白晝畫冊 `data-world="memorial"` 與 `color-scheme: only light`，私服環境與深夜工具採深夜模式 `data-world="nocturnal"`；不提供手動日夜切換且嚴禁讀取 `prefers-color-scheme`）、反 AI 紫藍漸層禁令與半開放分工（`UtilityLayout` 按需使用綁定主題變數的 `shadcn/ui` 與 `src/lib/cn.ts`；`ShowcaseLayout` 禁止套用公版 `shadcn/ui` 卡片排版）。
- **品牌文案紀律**：主導覽列按鈕維持直白功能名稱（角色舞台、劇情整理、雙語圖鑑、新手教學），「深夜運輸屋」主題僅用於副標與氛圍文案（參照 `BRAND.md`）。
- **查證最新語法**：涉及 Astro `<ClientRouter />`、Tailwind v4、`motion`、TanStack Table API 時，優先使用 **Context7 MCP** 查閱官方最新文件，避免寫入過時語法。

---

## 3. Windows 雙環境隔離規約

- **Node.js（M0 / M1 主力）**：
  - 專案根目錄 `.nvmrc` 鎖定 `24`，`package.json#engines` 鎖定 `>=24.0.0 <25.0.0`。
  - **嚴禁執行 `npm install -g` 全域安裝**；所有工具（含 Astro、tsx、M1 的 Playwright）一律安裝於專案本地 `node_modules`，透過 `npm run` 或 `npx` 呼叫。
- **Python（M2 解析 APK 才啟用）**：
  - `.venv/` 列入 `.gitignore`，M0/M1 不建立 `.venv`。
  - M2 一律以專案獨立虛擬環境（建議 `uv venv`）維護，且執行任何 Python 腳本時必須明確呼叫 **`.venv\Scripts\python.exe`** 或 **`uv run`**，不得依賴全域 Python 或更動系統 PowerShell 執行原則。

---

## 4. 佔位先行 `<GameAsset />` 與資料單一來源契約（SSOT）

- **統一圖資元件契約**：
  - 全站 `.astro` 與 `.tsx` 元件**嚴禁寫死 `<img>` 路徑或直接引用 `/placeholders/`、R2 URL**；所有遊戲相關圖資一律經由 `<GameAsset id="..." />` 查詢 `src/data/assets-manifest.json`。
  - `src/data/assets-manifest.json` 僅由腳本生成與更新，**嚴禁人工手改**。
  - 四種標準尺寸槽位嚴格鎖定：
    - `showcase_full`：`1024 × 1440`（直式去背立繪框）
    - `dialog_avatar`：`256 × 256`（1:1 對話頭像框）
    - `unit_icon`：`128 × 128`（1:1 圖鑑網格與底部輪播頭像框）
    - `story_banner`：`1600 × 900`（16:9 寬屏主視覺）
  - 所有修改必須通過 `npm run verify:assets`（Zod Schema 校驗 + 實體佔位圖檢查 + 禁用寫死路徑掃描）。
- **Base + Overlay 差分架構**：
  - `data/base/` 為離線版基準層，不得被私服資料污染。
  - `data/overlays/tutu-ps/` 僅存放與離線原版相異之欄位與改動備註。
- **翻譯一致性**：
  - AI 翻譯腳本與 Agent 必須讀取 `src/data/glossary.json` 鎖定專有名詞；未收錄名詞保留日文原文並標註 `ai_draft`。

---

## 5. 合規與安全紅線（零容忍）

- **嚴禁提交原始遊戲資產**：APK、反編譯碼、未加工原始解包資產一律鎖在 `.gitignore` 隔離的 `local_workspace/`，嚴禁追蹤或提交至 Git。
- **嚴禁託管或串流原始音訊檔**：Git 與未來的 Cloudflare R2 均不可存放遊戲 BGM 或 CV 語音檔；OST 電臺與角色代表曲一律透過 **YouTube IFrame API** 實作歌單外殼。
- **非營利與承接聲明**：全站頁尾須保留非官方、非營利社群聲明、原著作權歸屬與舊站承接副標（`原・消滅都市小粉絲`）。

---

## 6. AI Agent 工程紀律（改編自 `pstack` 核心原則）

1. **倒金字塔防錯優先序**：
   當同一個錯誤發生第二次時，不要只在本檔案補一句文字提醒；必須優先用「型別定義（TypeScript / Zod）→ 自動化驗證腳本（如 `verify_assets.mjs`）→ Lint」把它徹底擋死，並用錯例驗證確實會報錯。
2. **設計先行檢查點（Architect with Checkpoint）**：
   涉及核心契約（如 `<GameAsset />`、`assets-manifest.json`、Base + Overlay `tutu-ps` 資料合併、傷害計算引擎）時，動手寫實作前必須先輸出型別介面與檔案變更清單，等站長確認後才開始寫碼。
3. **唯讀架構導覽模式（Read-Only Walkthrough）**：
   當站長詢問某個功能「怎麼運作」或「資料流如何傳遞」（例如 Astro `transition:persist` 或 React Islands）時，只准讀取檔案並畫出流程說明，**嚴禁順手修改任何程式碼**。
4. **提出真實證據才准結案（Prove It Works）**：
   不承認單純的 `npm run build` 通過當作完成。UI 與互動任務結案前，必須以本機預覽或自動化腳本驗證可觀察結果（含 375px 手機版無橫向捲軸、跨頁常駐不斷線、零斷圖檢查輸出）。
5. **最小改動原則（Keep）**：
   每次任務僅修改與當前 `TASKS.md` 條目直接相關的檔案，嚴禁順手重構無關模組或引入未經同意的新依賴。

---

## 7. 階段工具鏈邊界與派工格式

- **M0**：不預先建立多餘 Skill 或額外 MCP（僅用 Context7 MCP）；不裝 Playwright、不建 `.venv`、不開 Cloudflare R2。
- **M1**：開工前導入 `frontend-design` Skill；於本地安裝 `playwright` 並建立 `verify-site` Skill。
- **M2**：開通 Cloudflare R2、建立 Python `.venv` 與 `xmds-jp-translator` Skill。
- **日常三段式派工**：每次開新對話請以 `AGENTS.md` + `TASKS.md` + `Done means` + `Keep` 界定任務邊界。
