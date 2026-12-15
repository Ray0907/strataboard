// Interface language: English by default, Traditional Chinese on request.
// index.html carries the English text itself; its data-i18n* attributes name the keys, and the
// English strings are read back from the markup on first run, so they are written only once.

const STORAGE_KEY = 'strataboard-lang';

const STRINGS = {
  // English for text rendered by script. Static markup text is added by initLang().
  en: {
  "copied": "Copied {label}",
  "copy.failed": "Copy failed. Select the text by hand.",
  "label.css": "3-tier :root CSS",
  "label.brief": "v2 Markdown brief",
  "flash.css": "Copied CSS",
  "flash.design": "Copied DESIGN.md",
  "flash.md": "Copied MD",
  "flash.copied": "Copied",
  "motion.pause": "Pause motion",
  "motion.resume": "Resume motion",
  "reviews.empty": "No local comments yet. Turn on Local review, then press \"+ Pin comment\" on any section.",
  "review.resolve": "Mark resolved",
  "review.reopen": "Reopen",
  "review.delete": "Delete",
  "review.added": "Local review comment added",
  "reset.done": "Restored the v1 baseline tokens",
  "import.fileLoaded": "Loaded {name}. Press \"Import and apply board\".",
  "import.done": "Imported {name}",
  "import.failed": "Import failed: {message}",
  "image.working": "Sampling the dominant colors locally...",
  "image.done": "Built board {name} from the image",
  "served.loaded": "Loaded {name}",
  "served.failed": "Could not load {url}: {message}",
  "meta.era": "Era",
  "meta.category": "Category",
  "meta.source": "Value source",
  "meta.ratio": "Type ratio",
  "stage.cta": "Apply 3-tier spec",
  "pick.label": "Adjust the {label} color",
  "lineage.hint": "Click any Tier 1, 2 or 3 node to trace its full reference line. Click a Tier 1 swatch to change its color and start a v2 diff.",
  "diff.imported": "This is a newly imported baseline (v1).",
  "diff.same": "Matches the v1 baseline. Click a Tier 1 swatch to adjust it and track the v2 diff.",
  "diff.changed": "v2 changes {count} primitive token(s): {list}",
  "redline.aria": "Column proportion redline",
  "layout.metrics": "Max width {maxWidth} · gutter {gutter} · rhythm {rhythm}",
  "bezier.aria": "Bezier motion curve {points}",
  "sandbox.controls.title": "Core control states (driven by Tier 3 tokens)",
  "sandbox.controls.sub": "Rendered live from the button.primary, panel.surface and tokenNode variables.",
  "sandbox.primary": "Primary action",
  "sandbox.secondary": "Secondary action",
  "sandbox.input": "Semantic input field (input.field)",
  "sandbox.card.title": "New component: token change approval card",
  "sandbox.card.sub": "The source never had this component. It tests whether the hierarchy extends to a new product module.",
  "sandbox.card.row": "Release v2.1 permissions and contrast threshold",
  "sandbox.pending": "Pending",
  "sandbox.approved": "Approved",
  "sandbox.approve": "Approve release v2.1",
  "sandbox.reset": "Reset state",
  "sandbox.announce": "Demo component is now approved"
},
  'zh-Hant': {
  "doc.title": "Strataboard | 階層式設計語言工作台",
  "doc.description": "本機優先的階層式設計語言工作台 Strataboard：三層 Token 級聯、L0 至 L4 表面深度、字級對比度驗證與 Chrome CDP 真實量測匯入。",
  "skip": "跳至主要工作台",
  "brand.aria": "Strataboard 首頁",
  "preset.label": "風格系統",
  "nav.review": "本機審查",
  "nav.measure": "量測 / 匯入",
  "nav.export": "匯出規格",
  "rail.aria": "設計階層導覽",
  "index.aria": "階層索引",
  "nav.overview": "總覽與規則",
  "nav.tokens": "三層 Token 級聯",
  "nav.elevation": "表面與深度階層",
  "nav.type": "字體與對比階層",
  "nav.layout": "版面比例與動態",
  "nav.components": "元件與延伸實作",
  "diff.title": "版本差異追蹤 (v1 / v2)",
  "diff.reset": "還原至 v1 基準",
  "pin": "+ 釘選評論",
  "copy.css": "複製三層 CSS",
  "copy.design": "複製 DESIGN.md",
  "rules.h": "量化設計規則 (Quantified Rules)",
  "swaps.h": "商用字體開源替代 (Font Swaps)",
  "swaps.source": "來源字體",
  "swaps.swap": "開源替代",
  "swaps.license": "授權",
  "elev.th.level": "層級",
  "elev.th.surface": "語意表面",
  "elev.th.radius": "圓角",
  "elev.th.z": "Z 軸與用途",
  "type.th.role": "階層角色",
  "type.th.specimen": "字樣預覽",
  "type.th.metrics": "字級 / 行高 / 字重",
  "type.th.contrast": "即時對比度",
  "avoid.h": "禁止破壞風格的反模式 (Avoid)",
  "tokens.h": "三層 Token 級聯架構 (Primitive -> Semantic -> Component)",
  "tokens.desc": "點選任一節點即可追蹤跨階層相依線；直接調整 Tier 1 色票可即時觀察語意層、元件層與預覽舞台同步連動。",
  "trace.clear": "清除追蹤",
  "strip.aria": "色彩面積比例條",
  "elev.h": "表面與深度階層 (Surface & Elevation L0-L4)",
  "elev.desc": "以五段明度、1px 邊線與逐層圓角建立空間層次，避免無章法的陰影疊加。",
  "elev.tabs.aria": "表面檢視模式",
  "elev.exploded": "3D 拆解視圖",
  "elev.plan": "平面堆疊視圖",
  "type.h": "字體與視覺對比階層 (Type Scale & WCAG Audit)",
  "type.desc": "即時計算每一組字級與語意底色的 WCAG 2.1 對比度，確保閱讀階層與無障礙合規同步成立。",
  "layout.h": "版面比例與動態曲線實驗室",
  "layout.desc": "以比例紅線規範欄位分配與間距節奏，並以貝茲曲線控制點驗證互動過渡手感。",
  "redline.h": "欄位比例紅線 (Layout Proportion Redline)",
  "curve.h": "動畫曲線與時序 (Cubic-Bezier & Timing)",
  "lane.aria": "互動動態節奏預覽",
  "comp.h": "元件互動狀態與跨場景延伸驗證",
  "comp.desc": "左欄驗證核心控制項狀態；右欄是以同一套三層 Token 全新打造的「Token 變更核准卡」，來源畫面沒有這個元件，用來檢驗風格能否泛化。",
  "drawer.aria": "本機審查與評論面板",
  "drawer.h": "本機審查面板 (LocalStorage)",
  "drawer.close.aria": "關閉審查面板",
  "export.close.aria": "關閉匯出視窗",
  "measure.close.aria": "關閉量測視窗",
  "close": "關閉",
  "drawer.desc": "所有評論與錨點完全儲存在本機瀏覽器，不依賴外部平台。可隨時匯出 Markdown 交給 AI Agent 產生 v2。",
  "review.anchor": "目標階層錨點 (data-sb-part)",
  "anchor.overview": "overview (總覽與規則)",
  "anchor.tokens": "tokens (三層 Token 級聯)",
  "anchor.elevation": "elevation (表面與深度 L0-L4)",
  "anchor.typography": "typography (字體與對比度)",
  "anchor.motion": "motion (版面與動態曲線)",
  "anchor.components": "components (元件與延伸驗證)",
  "review.author": "審查者名稱",
  "review.note": "修改建議 (用於產出 v2)",
  "review.note.ph": "例如：把 L2 卡片邊框對比拉高，或將強調色改為深青色...",
  "review.add": "新增本機評論",
  "review.copy": "複製 v2 修改指令 (MD)",
  "review.clear": "清除此風格評論",
  "export.title": "匯出階層設計系統規格",
  "export.tabs.aria": "匯出格式",
  "export.tab.css": "三層 :root CSS",
  "export.copy": "複製目前規格",
  "export.download": "下載檔案",
  "measure.title": "真實 DOM 量測與色票匯入",
  "measure.cli": "1. 使用 CLI 以本機 Chrome CDP 量測真實網站 (無需盲猜數值)",
  "measure.file": "2. 上傳 strataboard measure 產出的 JSON 檔案",
  "measure.paste": "或直接貼上 Strataboard JSON 內容",
  "measure.paste.ph": "貼上 Strataboard JSON 內容，點選下方匯入後即可立即建立新風格階層...",
  "measure.image": "3. 或上傳截圖 / 實物照片 (本機 Canvas 量化主色比例，不上傳伺服器)",
  "measure.apply": "匯入並套用階層板",
  "copied": "已複製 {label}",
  "copy.failed": "複製失敗，請手動選取內容",
  "label.css": "三層 :root CSS",
  "label.brief": "v2 Markdown 修改指令",
  "flash.css": "已複製 CSS",
  "flash.design": "已複製 DESIGN.md",
  "flash.md": "已複製 MD",
  "flash.copied": "已複製",
  "motion.pause": "暫停動態",
  "motion.resume": "恢復動態",
  "reviews.empty": "目前沒有本機評論。開啟「本機審查」後可點選任一區塊的「+ 釘選評論」。",
  "review.resolve": "標記已解決",
  "review.reopen": "重新開啟",
  "review.delete": "刪除",
  "review.added": "已新增本機審查評論",
  "reset.done": "已還原至 v1 基準 Token",
  "import.fileLoaded": "已載入 {name}，請點選「匯入並套用階層板」。",
  "import.done": "已匯入 {name}",
  "import.failed": "匯入失敗: {message}",
  "image.working": "正在本機分析圖片主色比例...",
  "image.done": "已由圖片建立階層板 {name}",
  "served.loaded": "已載入 {name}",
  "served.failed": "無法載入 {url}: {message}",
  "meta.era": "時代與定位",
  "meta.category": "分類",
  "meta.source": "數值來源",
  "meta.ratio": "字級比例",
  "stage.cta": "套用三層規格",
  "pick.label": "調整 {label} 色碼",
  "lineage.hint": "點選任意 Tier 1 / Tier 2 / Tier 3 節點可追蹤完整引用線；直接點選 Tier 1 色塊可即時改色並觸發 v2 差異。",
  "diff.imported": "此為本機新匯入的量測基準 (v1)。",
  "diff.same": "目前與 v1 基準一致。點選 Tier 1 色票可即時調整並追蹤 v2 差異。",
  "diff.changed": "v2 已變更 {count} 項原始 Token: {list}",
  "redline.aria": "欄位比例紅線圖",
  "layout.metrics": "最大寬度 {maxWidth} · 欄間距 {gutter} · 節奏比 {rhythm}",
  "bezier.aria": "貝茲動畫曲線 {points}",
  "sandbox.controls.title": "核心控制項狀態 (Tier 3 Token 驅動)",
  "sandbox.controls.sub": "使用 button.primary / panel.surface / tokenNode 變數即時渲染。",
  "sandbox.primary": "主要操作按鈕",
  "sandbox.secondary": "次要操作按鈕",
  "sandbox.input": "語意輸入欄位 (input.field)",
  "sandbox.card.title": "跨場景新元件: Token 變更核准卡",
  "sandbox.card.sub": "來源畫面中不存在的新元件，用來檢驗這套階層規則能否延伸至新產品模組。",
  "sandbox.card.row": "Release v2.1 權限與對比門檻",
  "sandbox.pending": "待核准",
  "sandbox.approved": "已核准",
  "sandbox.approve": "核准發布 v2.1",
  "sandbox.reset": "重設狀態",
  "sandbox.announce": "示範元件狀態已更新為已核准"
}
};

const ATTRS = { i18n: null, i18nAria: 'aria-label', i18nPlaceholder: 'placeholder' };
let lang = 'en';

export function t(key, vars = {}) {
  const text = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

export function getLang() {
  return lang;
}

function eachStatic(fn) {
  for (const [data, attr] of Object.entries(ATTRS)) {
    const selector = `[data-${data.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}]`;
    for (const el of document.querySelectorAll(selector)) fn(el, el.dataset[data], attr);
  }
}

function applyStatic() {
  document.documentElement.lang = lang;
  document.title = t('doc.title');
  document.querySelector('meta[name="description"]').content = t('doc.description');
  eachStatic((el, key, attr) => {
    if (attr) el.setAttribute(attr, t(key));
    else el.textContent = t(key);
  });
}

// Order: ?lang= in the URL, then the remembered choice, then English.
export function initLang() {
  STRINGS.en['doc.title'] = document.title;
  STRINGS.en['doc.description'] = document.querySelector('meta[name="description"]').content;
  eachStatic((el, key, attr) => { STRINGS.en[key] = attr ? el.getAttribute(attr) : el.textContent; });
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
  const asked = new URLSearchParams(location.search).get('lang');
  lang = [asked, saved].find((l) => l && Object.hasOwn(STRINGS, l)) ?? 'en';
  if (lang !== 'en') applyStatic();
}

export function setLang(next) {
  if (!Object.hasOwn(STRINGS, next)) return;
  lang = next;
  try { localStorage.setItem(STORAGE_KEY, next); } catch {}
  applyStatic();
}
