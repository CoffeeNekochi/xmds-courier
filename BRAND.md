# BRAND.md —《消滅都市｜深夜運輸屋》（`xmds-courier`）品牌與視覺語言規範

> **最高檢索原則**：凡涉及 UI、版面設計、元件樣式與對外文案的新對話，皆須先讀取本檔。本檔為《消滅都市｜深夜運輸屋》的文案與**雙世界主題（白晝畫冊紀念館 `memorial` × 深夜私服／工具 `nocturnal`）** Design Tokens 單一真實來源（SSOT）；所有變數同步落地於 `src/styles/global.css`。

---

## 1. 品牌識別與核心文案定案

- **對外中文站名**：`消滅都市｜深夜運輸屋`
- **專案代號**：`xmds-courier`（與 `package.json#name` 及 Cloudflare Pages `project-name` 一致）
- **舊站承接副標**：`原・消滅都市小粉絲`（固定放置於頁尾與關於本站）

### 1.1 首頁 Hero 標語
- **主標（明朝體）**：`夜色未盡，都市仍在奔馳。`
- **英文氛圍副標**：`MIDNIGHT COURIER ARCHIVE // SHOUMETSU TOSHI`
- **說明副句**：`替還在深夜打開消滅都市0.與關注協力回歸的你，把失落的故事、旋律與念靈譯本送到手上。`

### 1.2 SEO 與社群分享簡介
> 《消滅都市》非官方繁中數位紀念館與工具站（原・消滅都市小粉絲）。收錄互動劇情整理、日文離線版雙語念靈圖鑑、新手教學與協力回歸資訊，以及跨頁不斷線的深夜 OST 電臺。

### 1.3 關於本站引言
> 即使營運畫下句點，只要還有人打開離線版、在深夜聽見熟悉的旋律，這座都市就沒有真正消滅。這裡承接自舊站「消滅都市小粉絲」，化身為夜色裡仍在奔馳的運輸屋——為老玩家留住曾經熱淚盈眶的故事，也替重返都市的繁中玩家，把日文技能翻譯與攻略一一送到手上。

### 1.4 導覽列與微文案紀律
- **主導覽列按鈕嚴格維持直白功能名稱**，不為玩梗犧牲查表與導航效率：
  - `角色舞台`（`/characters`）
  - `劇情整理`（`/story`）
  - `雙語圖鑑`（`/units`）
  - `新手教學`（`/guide`）
  - 右側專區導向鍵：`協力回歸`（`/coop`，對外文案統一去敏感化，不直呼私服）
- **「深夜運輸屋」主題僅用於副標與氛圍文案**：
  - **底部 OST 電臺副標**：`深夜車載頻率｜跨頁不斷線`
  - **`/characters` 副標**：`同乘者檔案｜在都市夜色中相遇的那些人`
  - **`/story` 副標**：`行車航線紀錄｜從失落的世界再次出發`
  - **`/units` 副標**：`念靈即時譯本｜日文離線版 × 繁中技能對照`
  - **`/guide` 副標**：`入城乘車指南｜離線版介面小抄與進階攻略彙整`
  - **`/coop` 副標**：`協力回歸專區｜社群多人連線資訊與版本差異紀錄`
- **頁尾非營利與著作權聲明**：
  > 本站為非官方、非營利之玩家社群紀念與資料整理站點；遊戲相關名稱、圖像與著作權均歸原權利人所有。

---

## 2. 雙世界主題分工與官方視覺萃取依據

本站依功能與世界觀語境採**雙世界主題映射**（**非**一般網站的日夜暗黑開關），於 `<html>` 透過 `data-world="memorial" | "nocturnal"` 無痛切換同一組 CSS 語意變數：

| 主題世界 | 屬性標記 | 適用頁面與情境 | 官方視覺參考來源 |
| :--- | :--- | :--- | :--- |
| **白晝畫冊紀念館（Memorial）** | `data-world="memorial"` | **首頁大廳（`/`）與回憶廊**（`/characters` 角色舞台、`/story/*` 劇情回憶廊、離線版回憶閱讀） | `project-shoumetsu.wrightflyer.net/updates/`（637 條官方 CSS）＋ `local_workspace/references/light-design/` 5 張截圖 |
| **深夜運輸屋・私服與工具（Nocturnal）** | `data-world="nocturnal"` | **兔兔私服專區／環境（`?env=tutu_ps`）與高密度查表工具**（`/units/*`、`/guide/*`、`/tools/*`） | 官方主站暗色電影版截圖（`local_workspace/references/` 3 張）＋ `/updates/` 深色玻璃與頁尾層 |

### 2.1 白晝畫冊紀念館（Light Mode）萃取特徵
1. **純白畫冊紙面＋機械齒輪浮水印**：以純白 `#FFFFFF` 與大量留白為基底，右側背景襯入極低對比的淡紫灰機械齒輪圖騰（`#ECEAF2`），建立精品紀念冊與展間質感。
2. **純白與暗景間的「斜切過場」**：以銳利斜切面（`skewY` / `clip-path`）配 `1px–2px solid #FFFFFF` 細白邊線切開全幅深色劇照／角色過場，並在斜切縫上跨界疊加**直書黃昏玫瑰→霧薰衣草絲帶**（`linear-gradient(30deg, #D99EAE 1%, #AB8BC4 100%)`）配粗明朝白字。
3. **極致銳角與極簡線條編輯**：全站嚴格 `border-radius: 0px`；深墨炭黑實心全寬 CTA（`#1C1C1C`）、無外框僅留 `1px solid #1C1C1C` 底線的 2 欄規格表、右側 `45deg` 粉紫菱形進度導覽點、深炭黑 `#171717` 頁尾收束與 `#F28FA9` 音訊點綴。

### 2.2 深夜運輸屋・私服與工具（Dark Mode）萃取特徵
1. **霧面都市炭黑底層**：以霧面柏油／炭黑（`#111317` / `#181B20` / `#22262D` / `#141414`）為底，適合深夜長時間查表與私服資訊辨識，立繪下緣漸隱融入暗底。
2. **白底黑字「反白台詞條」**：純白 `0px` 矩形紙條襯托深黑明朝體字（直書或橫式堆疊），作為私服／暗色劇情焦點與經典台詞標記。
3. **雨夜冷青 × 一道地平線餘暉**：雨後路面冷青（`#6CC4E0`）擔綱主互動與篩選強調；暖琥珀地平線光斑（`#E5987B`）僅作細光絲；原站音訊粉（`#F28FA9`）專用於 OST 電臺與兔兔私服差分上修徽章。

### 2.3 雙世界零額外成本與防誤改四原則（防呆與維護紀律）
1. **共用同一套 WFS 建築骨架，只切 CSS 變數（`data-world`）**：嚴禁為白晝與深夜各自撰寫兩份版型或重複元件。`0px` 直角、斜切玻璃、`1px` 細線、明朝體標題、`45°` 菱形導覽點與直書排版全數共用，僅於 `src/styles/global.css` 透過 `:root[data-world="memorial"]` 與 `:root[data-world="nocturnal"]` 切換同一組語意變數，並以 `@custom-variant dark` 橋接 Tailwind v4 / `shadcn/ui`。
2. **底部常駐 OST 電臺永遠鎖死在炭黑 `#171717` 作為視覺錨點**：由於底部 OST 電臺掛載 Astro `transition:persist` 跨頁不斷音，固定採用不隨世界變動的 `--ost-shell-*` 變數（背景 `#171717`、進度條 `#F28FA9`），避免在白晝回憶廊與深夜私服間切換時產生整條重繪閃爍，同時與原站 `#171717` 頁尾完全協調。
3. **視覺即 `?env=tutu_ps` 環境防呆警示**：當使用者將版本環境切換至**兔兔私服（`?env=tutu_ps`）**時，頁面自動套用 `data-world="nocturnal"` 深夜模式並點亮冷青與玫瑰粉差分徽章，讓玩家一眼直覺辨識目前檢視的是私服改動層，絕不與官方離線原版數值混淆。
4. **不提供手動日夜切換，並防範瀏覽器強制暗黑反轉**：全站嚴禁讀取 `prefers-color-scheme` 或新增太陽／月亮日夜切換鈕；`memorial` 世界宣告 `color-scheme: only light`（`nocturnal` 宣告 `color-scheme: dark`），且兩套 Layout `<head>` 皆掛載 `<meta name="darkreader-lock" />`，避免瀏覽器強制暗黑模式或外掛錯誤反白破壞視覺設計。

---

## 3. Design Tokens（雙主題統一語意系統）

> 兩套主題共用同一組 CSS 變數名稱，定義於 `src/styles/global.css` 並透過 Tailwind CSS v4 `@theme inline` 橋接，同時完整對應 `shadcn/ui` 語意變數。

### 3.1 白晝畫冊紀念館（`data-world="memorial"`，首頁與回憶廊）
| 語意名稱 | CSS 變數 | 色值 | 用途與萃取來源 |
| :--- | :--- | :--- | :--- |
| 純白畫冊紙面 | `--bg-canvas` / `--background` | `#FFFFFF` | 主背景（原站 `body` 實測值） |
| 淡灰展示面 | `--bg-surface` / `--card` | `#F7F7F9` | 卡片底、資訊條、次級區塊（呼應 `#F5F5F5` / `#EDEDED`） |
| 輕浮層與輸入底 | `--bg-elevated` / `--popover` | `#EFEFF3` | 懸停列、輸入底、次要按鈕底 |
| 炭黑實心塊／頁尾 | `--bg-ink-block` | `#171717` | 底部 OST 殼層、頁尾、深色全寬 CTA 按鈕（`#1C1C1C` / `#171717`） |
| 齒輪浮水印色 | `--bg-watermark` | `#EAE8F2` | 背景極淡機械齒輪線稿浮水印 |
| 深墨主字 | `--text-primary` / `--foreground` | `#1C1C1C` | 標題、主要按鈕、重點數據（對 `#FFFFFF` **17.1:1**） |
| 編輯正文墨灰 | `--text-secondary` | `#333333` | 劇情回憶正文與簡介（原站實測 `#333333`，對 `#FFFFFF` **12.6:1**） |
| 輔助／Meta | `--text-muted` / `--muted-foreground` | `#6E6C76` | 日期、編號、次要說明（對 `#FFFFFF` **5.2:1**） |
| 主互動炭黑 | `--accent-primary` / `--primary` | `#1C1C1C` | 全寬銳角 CTA、主要互動鍵（Hover `#303038`，配純白字 `#FFFFFF`） |
| 原站絲帶漸層 | `--accent-ribbon-from` → `--accent-ribbon-to` | `#D99EAE` → `#AB8BC4` | **僅限白晝紀念館**：直書絲帶、菱形導覽點（`30deg` 原站實測色值） |
| 原站音訊粉 | `--accent-heritage` | `#F28FA9` | OST 播放器播放鍵與進度條（原站音訊元件實測色） |
| Hero 對比遮罩 | `--hero-scrim` | `linear-gradient(180deg, rgba(17,20,28,0.18), rgba(17,20,28,0.56))` | **Hero 淺色漸層上方的文字必加微暗漸層遮罩保底對比度** |
| 常駐 OST 錨點 | `--ost-shell-bg` / `text` / `accent` | `#171717` / `#F0F2F5` / `#F28FA9` | 跨主題不變的底部常駐電臺色票（防 `transition:persist` 閃爍） |
| 結構細線 | `--border-subtle` / `--border` | `#D8D8DE` | 商品／檔案卡邊框（呼應原站 `#CCCCCC`） |
| 編輯規格黑線 | `--border-strong` / `--input` | `#1C1C1C` | 極簡 2 欄規格表底線、表單焦點線（原站 `.rpg-mix-border`） |
| 斜切白細線 | `--border-hairline` | `rgba(255, 255, 255, 0.85)` | 斜切暗色劇照過場上的 `1px–2px` 銳利白線 |

### 3.2 深夜運輸屋・私服與工具（`data-world="nocturnal"`，私服環境與工具版型）
| 語意名稱 | CSS 變數 | 色值 | 用途與對比度 |
| :--- | :--- | :--- | :--- |
| 深夜柏油底層 | `--bg-canvas` / `--background` | `#111317` | 主底色（融合主站霧面炭黑與 `/updates/` `#11141C`） |
| 卡片與工具面板 | `--bg-surface` / `--card` | `#181B20` | 圖鑑列、篩選卡、工具區塊（對齊 `#1C1C1C`–`#202020`） |
| 浮層與互動底 | `--bg-elevated` / `--popover` | `#22262D` | 側欄、指令列、表格 hover、輸入框底 |
| 實心深炭黑塊 | `--bg-ink-block` | `#141414` | 底部 OST 殼層、頁尾、斜切實心暗塊 |
| 反白台詞紙條 | `--surface-quote` / `--text-on-quote` | `#F5F6F8` / `#141414` | 暗色模式經典台詞反白紙條（對比 **17.5:1**） |
| 文字三階層 | `--text-primary` / `secondary` / `muted` | `#F0F2F5` / `#B5BDC9` / `#828B98` | 對主底／面板達 **WCAG AA–AAA**（16.7:1 / 9.2:1 / 5.0:1） |
| 主互動冷青 | `--accent-primary` / `--primary` | `#6CC4E0` | 雨夜路面冷青反光；篩選按鈕、Focus Ring（Hover `#8AD4EC`，配 `#0E1318` 字 **9.8:1**） |
| 地平線光斑 | `--accent-flare` | `#E5987B` | 僅作極細水平分隔光絲與 `ai_draft` 狀態標記 |
| 私服／音訊粉 | `--accent-heritage` | `#F28FA9` | OST 進度條、兔兔私服差分上修徽章 |
| 邊線系統 | `--border-subtle` / `strong` / `hairline` | `rgba(255,255,255,0.10)` / `0.24` / `0.55` | 卡片隔線、輸入框邊線、展演斜切白線 |

### 3.3 跨主題共用規範（字體、五屬性與銳角）
- **明朝體 Serif（`--font-serif-stack`）**：`"Noto Serif TC", "Shippori Mincho", "Songti TC", "PMingLiU", serif`
  - 用於 Hero 主標、回憶廊章節標題、直書絲帶、反白台詞條、寬字距英文標（如 `ARCHIVE INFORMATION`）。
- **無襯線 Sans（`--font-sans-stack`）**：`"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, -apple-system, sans-serif`
  - 用於主導覽列、劇情正文、極簡規格表、雙語圖鑑與按鈕（正文行高 `1.65–1.8`，字距 `0.02em–0.05em`）。
- **等寬字體 Mono（`--font-mono-stack`）**：`"JetBrains Mono", "Cascadia Mono", ui-monospace, SFMono-Regular, monospace`
  - 搭配 `tabular-nums`，用於念靈編號、數值、技能 CD 與計算機倍率。
- **五屬性專用色**（兩主題共用，依底色調整背景透明度）：
  - 火 `#E85D5D`／水 `#4DA6E8`／木 `#52B788`／光 `#D9A726`（暗底 `#E9C46A`）／闇 `#906EE8`（暗底 `#A78BFA`）。
- **銳利圓角系統**：
  - `--radius: 0px`：全站展演層（白晝畫冊與暗色展演）嚴格鎖定 `0px`。
  - `--radius-control: 2px`：僅限高密度工具版型內的表單輸入框、徽章與微互動控制項。

---

## 4. 明確禁止事項（Anti-Slop Guardrails）

1. **嚴禁 AI 公版科技紫藍漸層**：禁止任何高飽和科技感靛藍→螢光紫漸層（如 `#6366F1 → #A855F7`、`from-indigo-500 to-purple-600`、`from-cyan-400 to-fuchsia-500`）。
   - *補充釐清*：白晝紀念館所採用的低飽和**黃昏玫瑰→霧薰衣草絲帶（`#D99EAE → #AB8BC4`）**係直接萃取自官方 4 週年特設頁，僅限用於白晝紀念館的直書絲帶與菱形指標，**不得**套用於暗色模式卡片背景或與冷青 `#6CC4E0` 混融成霓虹漸層。
2. **嚴禁廉價霓虹外發光**：禁止大面積模糊霓虹 `text-shadow` 或發光 `box-shadow` 邊框。
3. **嚴禁大圓角氣泡卡片**：禁止在頁面區塊、角色卡或工具面板使用 `rounded-xl` / `rounded-2xl` / `rounded-3xl`。

---

## 5. UI 半開放分工規約

### 5.1 高密度工具版型（`UtilityLayout`：`/units/*`、`/guide/*`、`/tools/*` 與全域互動控制項）
- **策略**：按需導入 `shadcn/ui`（指令列、彈窗、分頁、篩選勾選盒、開關、下拉選單），樣式全數綁定 `src/styles/global.css` 的雙主題 CSS 變數，維持 `0px`–`2px` 銳利輪廓。
- **當前階段（M0）邊界**：不預裝任何 `shadcn/ui` 元件或額外套件，僅備妥 `src/styles/global.css` 主題變數與零依賴 `src/lib/cn.ts`。

### 5.2 全螢幕官網展演版型（`ShowcaseLayout`：`/`、`/characters`、`/story` 章節過場）
- **策略**：**明確禁止套用公版 `shadcn/ui` 卡片排版**，保留給 M1 搭配 `frontend-design` Skill 以純 Tailwind CSS v4 ＋ `Motion` 實作。
- **滿版展演構圖原則（Full-Bleed Composition Rules）**：
  1. **移除外層盒狀限制**：`ShowcaseLayout` 的 `<main>` 必須為全寬滿版（`w-full`，不得包裹 `max-w-6xl px-4` 限制子區塊）；留白僅由各內部編輯區段自行控制。
  2. **Edge-to-Edge 主視覺與斜切過場**：Hero 主視覺（`min-h-[92svh]`～`100svh`）與斜切暗色過場須貫穿螢幕最左緣至最右緣（無左右邊框與留白縫隙），直書絲帶或角色立繪可刻意跨越白／暗斜切縫破框而出；**Hero 淺色漸層或亮部天空上方的文字必須疊加微暗漸層遮罩（`--hero-scrim`）以保底閱讀對比度**。
  3. **滿版底景 × 中央精準編輯欄**：純白畫冊區底色與背景機械齒輪浮水印（貼齊右側視窗邊緣破版露出）皆滿版延展；文字、橫幅與極簡 `1px solid #1C1C1C` 規格表收束於中央編輯欄（`max-w-[840px]`，對齊原站 `.l-container`），製造精品畫冊的留白氣勢。
  4. **滿版收束與浮動菱形導覽**：桌面端右側視窗邊緣固定 `45deg` 菱形進度點；頁尾與底部常駐 OST 電臺殼層全寬 `100%` 深炭黑（`#171717` / `#141414`）貫穿收束。
- **雙世界展演語彙**：
  - **白晝紀念館（預設）**：純白留白畫冊、淡灰紫機械齒輪浮水印、斜切暗色劇照過場＋跨縫直書玫瑰薰衣草絲帶、右側 `45deg` 菱形導覽點、`1px solid #1C1C1C` 規格表、深炭黑全寬按鈕與 `#171717` 頁尾。
  - **暗色私服／深夜過場**：斜切霧面炭黑、去框下緣漸隱立繪、白底黑字反白台詞條、雨夜冷青與地平線細光絲。
