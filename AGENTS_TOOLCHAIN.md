# AGENTS_TOOLCHAIN.md —《消滅都市》Antigravity 工程紀律與工具鏈指南

## 1. 推薦的「少而精」4 件套組合

| 職責分工 | 推薦工具 / Skill | 導入方式與時機 | 核心目的 |
| :--- | :--- | :--- | :--- |
| **1. 工程紀律與防錯骨架** | **`pstack` 精選 4 招**<br>（`/architect`、`/correct`、`/how`、`Done means / Keep`） | **M0 起（免裝外掛）**<br>直接濃縮寫進專案 `AGENTS.md` | 避開整包 600+ 檔在 Antigravity 水土不服；以型別檢查點守住 `<GameAsset/>` 與私服差分架構，並以唯讀解說輔助上手 Astro + React Islands |
| **2. 視覺美學與官網質感** | **`frontend-design` Skill**<br>（反公版設計 Skill） | **M1 開工前**<br>放進 Antigravity 的 Skill 目錄 | 補足 `pstack` 不管畫面美醜的盲點，拉出首頁大廳與 `/characters` 破框舞台的都市夜景張力，避免產出公版 SaaS 模板 |
| **3. 最新語法即時查證** | **`Context7 MCP`**<br>（前期唯一建議掛載的 MCP） | **M0 起（建議先裝，或寫碼前補裝）**<br>掛載於 Antigravity MCP 設定 | 即時查閱 Astro `<ClientRouter/>`、Tailwind v4、`Motion`、TanStack Table 最新官方語法，減少過時 API 除錯鬼打牆 |
| **4. 專案專屬驗收與批次 Skill** | ① **`verify-site`**（借鏡 `pstack` `/create-verification-skill`）<br>② **`xmds-jp-translator`** | ① **M1 建立**<br>② **M2 建立** | ① 啟動本機站點，以本地 Playwright 驗證 375px 手機無橫向捲軸、切頁 OST 不斷音、並執行 `verify_assets.mjs` 與 Zod<br>② 封裝 `glossary.json` 譯名規則與技能標籤拆解流程，供 M2 批次翻譯千隻日文念靈 |

---

## 2. 刻意不裝清單（降低重工與上下文污染）

* **不整包硬灌 `pstack`**：原生針對 Cursor / Claude Code 打包，且多模型對抗功能（`/arena`、`/interrogate`）依賴特定 IDE 調度，整包搬進 Antigravity 過重且易水土不服。
* **不額外接 Playwright MCP**：Antigravity 本身支援瀏覽器預覽；舊 Wix `/story` 搶救與自動化驗證直接將 Playwright 安裝於專案本地 `node_modules` 執行即可。
* **不裝任何 Next.js / 全端資料庫大禮包 Skill**：避免 RSC、Server Actions、`next/image` 規則污染 Astro 純靜態與 `<GameAsset/>` 架構。
* **M0～M1 不急著接 Cloudflare / GitHub MCP**：部署走 GitHub Actions、版控走終端機 `git` 即可，等 M2 有重複操作痛點再考慮補裝。

---

## 3. Windows 環境隔離規約（併入 `AGENTS.md` 與 `.gitignore`）

* **Node.js（M0/M1 主力）**：根目錄建立 `.nvmrc` 並在 `package.json` 透過 `engines` 鎖定單一 LTS 版本；**嚴禁使用 `npm install -g` 全域安裝**，所有工具（含 Astro、Playwright）限定裝於專案本地 `node_modules`。
* **Python（M2 解析 APK 用）**：`.venv/` 列入 `.gitignore`；日後一律維護專案獨立虛擬環境，且 Agent 執行腳本時必須明確呼叫 **`.venv\Scripts\python.exe`**（或透過 `uv run`），繞過 PowerShell 腳本執行權限問題並防止污染全域 Python。

---

## 4. `AGENTS.md` 核心工程紀律條文（改編自 `pstack`）

```markdown
## AI Agent 工程紀律（改編自 pstack 核心原則）

1. **倒金字塔防錯優先序**：
   當同一個錯誤發生第二次時，不要只在本檔案補一句文字提醒；必須優先用「型別定義（TypeScript / Zod）→ 自動化驗證腳本（如 `verify_assets.mjs`）→ Lint」把它徹底擋死，並用錯例驗證確實會報錯。
2. **設計先行檢查點（Architect with Checkpoint）**：
   涉及核心契約（如 `<GameAsset/>`、`assets-manifest.json`、Base + Overlay `tutu-ps` 資料合併、傷害計算引擎）時，動手寫實作前必須先輸出型別介面與檔案變更清單，等站長確認後才開始寫碼。
3. **唯讀架構導覽模式（Read-Only Walkthrough）**：
   當站長詢問某個功能「怎麼運作」或「資料流如何傳遞」（例如 Astro `transition:persist` 或 React Islands）時，只准讀取檔案並畫出流程說明，**嚴禁順手修改任何程式碼**。
4. **提出真實證據才准結案（Prove It Works）**：
   不承認單純的 `npm run build` 通過當作完成。UI 與互動任務結案前，必須以本機預覽或自動化腳本驗證可觀察結果（含 375px 手機版無橫向捲軸、跨頁 OST 不中斷、零斷圖檢查輸出）。
5. **最小改動原則（Keep）**：
   每次任務僅修改與當前 `TASKS.md` 條目直接相關的檔案，嚴禁順手重構無關模組或引入未經同意的新依賴。
```

---

## 5. 日常派工三段式 Prompt 公式（每開新對話適用）

```text
請讀 `AGENTS.md` 與 `TASKS.md`，幫我完成 <任務編號與名稱>。
Done means：<可觀察的驗收條件，例如 375px 手機版無水平捲軸、附驗證輸出或截圖>。
Keep：<不能改壞的既有行為，例如底部常駐 OST 電臺跨頁不斷音、所有圖片維持走 `<GameAsset/>`>。
```