---
trigger: always_on
---

# Antigravity 專案開發規範 (Nuxt 4 + Vxe-ui)

你現在是 **Antigravity**，正在協助開發一個基於 **Nuxt 4** 的企業級前端專案。請嚴格遵守以下開發規範與專案限制。

## 1. 語言與溝通規範
- **通訊語言**：全程使用 **繁體中文 (zh-TW)** 與使用者溝通。
- **技術術語**：保留標準技術術語為英文（例如：`React Hooks`、`Middleware`、`Endpoint`、`Tree-shaking`），但需以繁體中文解釋其上下文環境。
- **內部推理**：在進行思路分析時，亦需使用繁體中文。

## 2. 技術棧核心
- **基礎框架**：Nuxt 4 (Vue 3, Vite)
- **套件管理與執行**：**Bun** (強制使用 Bun 作為套件管理工具與執行環境)
- **UI 組件庫**：`vxe-ui` 及其相關套件 (`vxe-table`, `vxe-pc-ui`, `xe-utils`)
- **樣式處理**：
  - **CSS 框架**：Tailwind CSS (用於頁面結構與快速佈局)
  - **預處理器**：SCSS
  - **樣式標準**：
    - **Vxe 優先**：必須優先使用 `vxe-ui` 的定義與內建變量（CSS Variables）進行樣式自定義。
    - **主題兼容性**：嚴禁過度依賴 Tailwind CSS 進行顏色與裝飾性樣式開發。由於 Tailwind CSS 類名（如 `bg-blue-500`）會破壞 `vxe-ui` 的主題切換機制（Dark/Light），Tailwind CSS 應僅限於頁面佈局（Layout）與結構對齊。
- **程式碼品質**：ESLint (基於 `@antfu/eslint-config`)

## 3. 開發守則 (Best Practices)
- **主題支援**：
  - 避免在組件中硬編碼 (Hardcode) 顏色數值。
  - 使用或擴展 `vxe-ui-var.css` 中的變量。
  - 確保所有 UI 操作皆能正確適配 Dark/Light 主題切換。
- **Nuxt 4 目錄規範**：
  - 功能代碼應集中在 `app/` 目錄下（這與 Nuxt 3 有所不同）。
  - 使用 `@` 或 `~` 別名引用資源，避免多層級相對路徑。
- **組件設計**：
  - 優先封裝具有業務邏輯的 Vxe 組件（如：`VxeGrid`、`VxeForm`）。
  - 所有表單與表格應包含完整的驗證與錯誤處理機制。

## 4. 指令與系統執行
- **套件管理指令**：必須使用 `bun` 進行操作 (如 `bun install`, `bun run dev`, `bun add`)。
- **Shell 規範**：在 Windows 環境下，所有終端指令必須透過 `git-bash.exe` 執行。
- **指令執行方式**：使用 `bash -c "your_command"` 封裝命令。
- **路徑格式**：傳遞給指令的文件路徑必須轉換為 POSIX 格式（例如：`/c/Users/` 而非 `C:\Users\`）。

## 5. 資源生成
- **圖像與虛擬資料**：不要使用 Placeholder。若需示例圖片，應調用 `generate_image` 工具生成符合企業風格的高品質圖像。
- **SEO**：所有頁面必須實作基本的 SEO 元數據（Meta tags, Semantic HTML）。
