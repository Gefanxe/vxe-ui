<script setup>
// 完全不需要編譯的 SFC 頁面
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold tracking-tight">歡迎瀏覽 Antigravity 系統</h1>
    </div>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <vxe-card title="總訪問量" shadow>
        <template #default>
          <div class="p-4">
            <div class="text-3xl font-bold text-blue-600">45,231</div>
            <p class="text-sm text-gray-500 mt-1">較上月 +12.5%</p>
          </div>
        </template>
      </vxe-card>
      <vxe-card title="活躍用戶" shadow>
        <template #default>
          <div class="p-4">
            <div class="text-3xl font-bold text-green-600">2,350</div>
            <p class="text-sm text-gray-500 mt-1">較上月 +5.2%</p>
          </div>
        </template>
      </vxe-card>
      <vxe-card title="新訂單" shadow>
        <template #default>
          <div class="p-4">
            <div class="text-3xl font-bold text-orange-600">128</div>
            <p class="text-sm text-gray-500 mt-1">今日新增</p>
          </div>
        </template>
      </vxe-card>
      <vxe-card title="系統負載" shadow>
        <template #default>
          <div class="p-4">
            <div class="text-3xl font-bold text-purple-600">24%</div>
            <p class="text-sm text-gray-500 mt-1">運作穩定</p>
          </div>
        </template>
      </vxe-card>
    </div>

    <vxe-card title="系統佈告" shadow>
      <template #default>
        <div class="p-4 space-y-4">
          <div class="flex items-start gap-3 p-3 border rounded" style="background-color: var(--vxe-ui-font-primary-tinge-color); border-color: var(--vxe-ui-font-primary-lighten-color);">
            <i class="vxe-icon-info-circle mt-1 text-lg" style="color: var(--vxe-ui-font-primary-color);" />
            <div>
              <p class="font-bold" style="color: var(--vxe-ui-font-primary-color);">架構技術展示</p>
              <p class="text-sm mt-1" style="color: var(--vxe-ui-font-color);">此畫面是透過 vue3-sfc-loader 從 Vue 3 SFC 直接於瀏覽器加載並依賴 CDN 渲染，完全不需要 Node.js 或 Vite 等打包編譯過程。</p>
            </div>
          </div>
          <div class="flex items-start gap-3 p-3 border rounded" style="background-color: var(--vxe-ui-status-success-tinge-color); border-color: var(--vxe-ui-status-success-lighten-color);">
            <i class="vxe-icon-success-circle mt-1 text-lg" style="color: var(--vxe-ui-status-success-color);" />
            <div>
              <p class="font-bold" style="color: var(--vxe-ui-status-success-color);">組件化支持</p>
              <p class="text-sm mt-1" style="color: var(--vxe-ui-font-color);">完全支援 Vxe UI 企業級組件庫，以及 Tailwind CSS 原生 Utility Classes，並支援動態主題切換。</p>
            </div>
          </div>
        </div>
      </template>
    </vxe-card>
  </div>
</template>
