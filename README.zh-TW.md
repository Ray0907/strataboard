# Strataboard

[English](README.md) | 繁體中文

零相依、本機優先的階層式設計語言工作台。Strataboard 用你自己的 Chrome 量測真實頁面，把結果整理成四個軸向，再匯出成通過 lint 的 `DESIGN.md`、CSS token 或 W3C DTCG JSON。資料不離開你的電腦。

四個軸向：

1. **Token 級聯。** 三層：Primitive -> Semantic -> Component。點任一 token 可追蹤引用路徑；改一個 primitive，三層同步更新。
2. **表面深度。** L0 到 L4 五層，圓角同心，可切換堆疊或拆解視圖。
3. **字級與對比。** 模組化字級，每一組文字配色即時顯示 WCAG 2.1 AA/AAA 結果。
4. **版面、動態、泛化。** 欄位比例、動態曲線，以及一個來源畫面沒有、用同一套 token 做出的新元件。

## 快速開始

### 瀏覽器（GitHub Pages）

開啟 `https://Ray0907.github.io/strataboard/`。頁面是純靜態的：7 個精選 preset、即時編輯與匯出都在瀏覽器內完成。要自己架一份，fork 後到 **Settings -> Pages -> Source** 選 **GitHub Actions**，`.github/workflows/pages.yml` 會部署 `web/`。

### 本機（`npx strataboard`）

需要 Node 18.3 以上；`measure` 另需本機的 Chrome、Edge 或 Brave。

```bash
# 量測真實頁面，產出三層 board
npx strataboard measure https://example.com board.json

# 開啟工作台並載入這份 board
npx strataboard serve board.json

# 匯出
npx strataboard export board.json --format designmd --out DESIGN.md
npx strataboard export board.json --format css --out tokens.css
npx strataboard export board.json --format dtcg --out tokens.json

# 檢查 DESIGN.md
npx -y @google/design.md lint DESIGN.md
```

套件上 npm 之前，可用 `npx github:Ray0907/strataboard <command>` 從 GitHub 執行，或 clone 後用 `node bin/strataboard.mjs <command>`。

### Agent skill（`npx skills add`）

```bash
npx skills add Ray0907/strataboard
```

安裝 `skills/strataboard/SKILL.md`，教 coding agent 這套流程：先量測、整理四個軸向、本機審查、匯出 `DESIGN.md`、lint 到零警告。

## CLI

| 指令 | 作用 |
| --- | --- |
| `strataboard measure <url> [output.json]` | 以本機 headless Chrome 透過 DevTools Protocol 載入網址，讀取實際渲染 DOM 的 computed style 與所有 `:root` 自訂屬性（含 `@layer` 內的），寫出 board JSON（預設 `measured-board.json`）。 |
| `strataboard serve [board.json] [--port 8791]` | 在 `127.0.0.1` 啟動工作台。帶 board 檔時，工作台開啟後從 `/__strataboard/board.json` 載入；每次重新整理都會重讀檔案。 |
| `strataboard export <board.json> --format css\|designmd\|dtcg [--out <file>]` | 驗證 board 後，印出或寫入指定格式。 |
| `strataboard --help` | 用法說明。 |

`measure` 量到的是底色、表面色、文字色、邊線色、圓角、字型與標題內文字級。色彩面積比例、陰影、版面欄位與動態曲線先給預設值，需要自行調整。原始量測資料保留在 board 的 `rawDigest`。

`CHROME_PATH` 指定瀏覽器執行檔。`STRATABOARD_CHROME_FLAGS` 可附加 Chrome 旗標，例如 CI 上的 `--no-sandbox`；這個旗標只用在你信任的頁面。

## 設計原則

- **實測而非盲猜。** 透過本機 Chrome DevTools Protocol 直接讀取真實渲染 DOM 的計算樣式與 `:root` 變數，原始證據完整保留於 `rawDigest`。
- **明確的階層結構。** 每份設計板強制區分 Primitive、Semantic、Component 三層 Token，建立 L0–L4 表面深度，並對每組文字配色即時進行 WCAG 2.1 AA/AAA 檢查。
- **本機優先與零相依。** 全部功能在瀏覽器與本機 Node 18.3+ 執行，不需帳號、不依賴外部雲端服務、零第三方 npm 套件。
- **跨工具標準交付。** 直接輸出通過 lint 的 `DESIGN.md`、三層 `@layer tokens` CSS 與 W3C DTCG JSON，任何開發者或 coding agent 皆可直接採用。

## 範圍

### v0.1 包含

- `web/` 內的四軸工作台：純 HTML、CSS 與 ES module，附 7 個精選 preset。
- 即時編輯 primitive 並顯示 v1/v2 差異；可匯入 board JSON，或在瀏覽器內從圖片取樣色票。
- `strataboard measure`、`serve`、`export`。
- 三種匯出：Google `DESIGN.md`、三層 `@layer tokens` CSS、W3C DTCG JSON。
- 本機審查：評論釘在 `data-sb-part` 錨點，存在 localStorage，可複製成 Markdown。
- `skills/strataboard/` 內的 agent skill。
- 無障礙：Lighthouse Accessibility 100，桌機與 390x844 皆無水平溢出。

### 不做

- 不做後端、帳號或雲端審查服務。
- 不用 bundler、框架或 build 步驟。
- 不加 npm 相依套件。
- 不做大量 preset 庫，只維持少量精選。
- 不做外部設計工具同步。
- 不做綁定特定前端框架的元件碼產生器。

## Board 格式

一份 board 是一個 JSON 檔。`strataboard export` 與工作台都會拒絕不合規則的 board，並指出問題。

- `tier1`：`colors[]`（`id`、`label`、hex `value`、`share`）、`radius`、`spacingUnit`、`motion`。
- `tier2[]`：語意 token，各以 `ref` 指向一個 `tier1` 色彩 id。必備九個角色：`bg-canvas`、`bg-recessed`、`bg-surface`、`fg-primary`、`fg-muted`、`border-subtle`、`accent-primary`、`accent-on`、`accent-soft`。
- `tier3[]`：元件 token，各以 `ref` 指向一個 `tier2` id。
- `elevation[]`：L0 到 L4，各以 `bgRef` 指向一個 `tier2` id。
- `typography`：`sans`、`mono`、`ratio`，以及 `scales[]`（`sizePx`、`lineHeight`、`weight`、`tracking`、`fgRef`、`bgRef`）。
- `layout`、`signature`、`rules`、`avoid`、`fontSwaps`：版面紅線、預覽內容與文字規則。

完整範例見 [`web/presets.js`](web/presets.js)。

## 開發

```bash
git clone https://github.com/Ray0907/strataboard && cd strataboard
node bin/strataboard.mjs serve      # http://127.0.0.1:8791/
npm test                            # preset、CLI，以及 headless Chrome 內的工作台
npm run lint:design                 # DESIGN.md：0 errors、0 warnings
```

`npm test` 執行 `scripts/check.mjs` 並寫出 `.strataboard-check/report.json`。它檢查每個 preset 的引用都能解析、每組文字配色達 WCAG AA，對每個 CLI 指令做 smoke test，量測自己啟動的工作台，並在 1440x900 與 390x844 載入頁面，確認沒有 console error 也沒有水平溢出。加 `--no-browser` 可略過 Chrome 步驟。

不需要安裝任何東西。`web/core.js` 放對比計算、board 驗證與匯出器，瀏覽器與 CLI 共用。

v0.1 的工作台介面為繁體中文。字型 Plus Jakarta Sans 與 JetBrains Mono 由 Google Fonts 載入，離線時退回系統字型。

## 授權

[MIT](LICENSE)
