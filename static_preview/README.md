# dist/ — Vue 3 SFC 免編譯靜態版本

> 本目錄是自 Nuxt 4 專案中移植出來的**免編譯預覽版**，透過 `vue3-sfc-loader` 在瀏覽器端直接解析 `.vue` 檔案，搭配 CDN 引入所有依賴，無需 Node.js / Vite / Nuxt 即可預覽。

---

## 檔案結構

| 檔案 | 說明 |
|---|---|
| `index.html` | 入口 HTML，載入所有 CDN 資源並初始化 Vue App |
| `App.vue` | 主佈局 (移植自 `app/layouts/default.vue`) |
| `IndexPage.vue` | 首頁 (移植自 `app/pages/index.vue`) |
| `FormDemoPage.vue` | 表單展示頁 (移植自 `app/pages/form-demo.vue`) |
| `QueryDemoPage.vue` | 查詢展示頁 (移植自 `app/pages/query-demo.vue`) |
| `vxe-themes.css` | 主題變數 (從 `app/assets/scss/vxe-themes.scss` 轉換為純 CSS) |

---

## ⚠️ 移植注意事項 (踩坑紀錄)

### 1. CSS 載入順序 — Tailwind 必須在 Vxe 之前

> **核心原則：Tailwind CDN → Vxe CSS → 自訂主題 CSS**

在 Nuxt 中，Tailwind 的 Preflight（瀏覽器預設重置）是**開啟的**，且在 CSS bundle 中排序在 Vxe 樣式之前，所以 Vxe 能正確覆寫 Tailwind 對表單元素 (`input`, `button`) 的行高與邊距設定。

在 `dist/index.html` 中，**必須**確保：
```html
<!-- ① 先載 Tailwind CDN（它會動態注入 preflight） -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- ② 再載 Vxe UI CSS（覆寫 Tailwind 的侵入性重置） -->
<link rel="stylesheet" href="https://unpkg.com/vxe-pc-ui@4.12.36/lib/style.css">
<link rel="stylesheet" href="https://unpkg.com/vxe-table@4.17.48/lib/style.css">

<!-- ③ 最後載入自訂主題 -->
<link rel="stylesheet" href="./vxe-themes.css">
```

**❌ 錯誤做法：關閉 Tailwind Preflight**
曾嘗試 `corePlugins: { preflight: false }` 來避免衝突，但這會導致 Tailwind 不設定 `html { line-height: 1.5 }`，而 Nuxt 版本是有的，導致文字垂直位置偏移、字體被裁切。

---

### 2. 必須同步 `main.scss` 的全域設定

原始專案 `app/assets/scss/main.scss` 中的以下設定**必須手動同步**到 `dist/index.html` 的 `<style>` 區塊：

```css
/* 字型定義 — 影響 Vxe 所有組件的字型渲染與行高計算 */
:root {
  --vxe-ui-font-family: "PingFang SC", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif;
}

/* 畫面填滿 — 影響全版面佈局 */
html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
}
```

如果漏掉 `--vxe-ui-font-family`，Vxe 會使用其出廠預設字型，字體渲染基準線不同，導致文字在表單欄位中的垂直位置出現肉眼可見的偏移。

---

### 3. VxeUI 與 VXETable 必須雙重註冊

`vxe-pc-ui` 和 `vxe-table` 是**兩個獨立的套件**：
- `VxeUI` ➜ 提供表單、佈局、按鈕、選單等通用 UI 組件
- `VXETable` ➜ 提供 `<vxe-table>` / `<vxe-column>` / `<vxe-pager>` 等表格組件

兩者都必須 `app.use()` 註冊，**不可用 `else if`**：

```javascript
// ✅ 正確
if (window.VxeUI)   { app.use(window.VxeUI); }
if (window.VXETable) { app.use(window.VXETable); }

// ❌ 錯誤 — VXETable 永遠不會被註冊
if (window.VxeUI) { app.use(window.VxeUI); }
else if (window.VXETable) { app.use(window.VXETable); }
```

---

### 4. 語系必須手動載入與設定

Nuxt 專案在 `app/plugins/vxe-ui.ts` 中透過 `import` 載入 `zh-TW` 語系包並呼叫 `setLanguage('zh-TW')`。

`dist` 版本無法使用 ES Module import，必須透過 UMD 格式的 CDN 腳本手動載入：

```html
<!-- 語系相依鏈：zh-TW.umd.js 依賴 zh-CHT.umd.js，必須先載入 -->
<script src="https://unpkg.com/vxe-pc-ui@4.12.36/lib/language/zh-CHT.umd.js"></script>
<script src="https://unpkg.com/vxe-pc-ui@4.12.36/lib/language/zh-TW.umd.js"></script>
```

然後在 JS 中設定：
```javascript
const zhTWLang = window['vxe-language.zh-TW']?.default || window['vxe-language.zh-TW'];
if (window.VxeUI && zhTWLang) {
  window.VxeUI.setI18n('zh-TW', zhTWLang);
  window.VxeUI.setLanguage('zh-TW');
}
```

如果缺少語系設定，Vxe 組件內建文字（如分頁器的「共 X 條」、下拉選單的「请选择」）會顯示為簡體中文，與原始專案不一致。

---

### 5. SFC 檔案不可使用 TypeScript 與 Nuxt 專屬 API

`vue3-sfc-loader` 不支援 TypeScript 語法與 Nuxt 的自動匯入功能。移植時需注意：

| Nuxt 專案中 | dist 移植後 |
|---|---|
| `<script setup lang="ts">` | `<script setup>` |
| `import type { ... } from 'vxe-pc-ui'` | 移除（不需要型別定義） |
| `VxeUI.modal.message(...)` | `window.VxeUI.modal.message(...)` |
| `useHead({...})` | 移除（Nuxt 專屬 composable） |
| `definePageMeta({...})` | 移除（Nuxt 專屬 macro） |
| `as string[]`, `: any` 等型別標記 | 全部移除 |
| `<style lang="scss" scoped>` | `<style scoped>`（僅支援純 CSS） |

---

### 6. 主題切換 CSS — SCSS 巢狀語法須展開

原始的 `vxe-themes.scss` 使用了 SCSS 巢狀語法（如 `html[data-vxe-ui-theme="theme-cathay"] { .custom-aside { ... } }`），轉換為純 CSS 時必須手動展開為獨立選擇器：

```css
/* SCSS 巢狀（原始） */
html[data-vxe-ui-theme="theme-cathay"] {
  .custom-aside {
    --vxe-ui-font-color: #d1d5db;
  }
}

/* 純 CSS（展開後） */
html[data-vxe-ui-theme="theme-cathay"] .custom-aside {
  --vxe-ui-font-color: #d1d5db;
}
```

---

### 7. 系統佈告等自訂區塊的顏色使用 Vxe 變數

不要硬編碼 Tailwind 的顏色類名（如 `text-blue-900`, `bg-green-50`）來設定深色/淺色條件樣式，應改用 Vxe UI 的 CSS 變數，這樣所有主題（含暗黑模式）都能自動適配：

```html
<!-- ✅ 使用 Vxe 主題變數 -->
<div style="background-color: var(--vxe-ui-font-primary-tinge-color);">
  <p style="color: var(--vxe-ui-font-primary-color);">標題</p>
  <p style="color: var(--vxe-ui-font-color);">內文</p>
</div>

<!-- ❌ 硬編碼 Tailwind 色票，暗黑模式下會看不見 -->
<div class="bg-blue-50 dark:bg-blue-900/20">
  <p class="text-blue-900 dark:text-blue-100">標題</p>
</div>
```

---

## 如何預覽

由於瀏覽器的 CORS 安全策略限制，不能直接用 `file://` 打開 `index.html`，必須透過本地伺服器：

```bash
# 方式 1: VS Code Live Server 插件 (右鍵 → Open with Live Server)
# 方式 2: 使用 serve（推薦）
bunx serve dist
# 方式 3: 使用 Python（快速）
python -m http.server 5500 -d dist
```

---

## 版本對齊

| 依賴 | Nuxt 專案版本 | dist CDN 版本 |
|---|---|---|
| Vue | 3.5.28 | 3.5.28 |
| vxe-pc-ui | ^4.12.36 | 4.12.36 |
| vxe-table | ^4.17.48 | 4.17.48 |
| xe-utils | ^4.0.1 | latest (CDN) |
| Tailwind CSS | @nuxtjs/tailwindcss ^6.14.0 | cdn.tailwindcss.com (v3) |

> **重要：** 當 Nuxt 專案升級套件版本時，`dist/index.html` 中的 CDN URL 版本號也必須同步更新。
