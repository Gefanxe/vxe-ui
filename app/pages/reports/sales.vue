<script setup lang="ts">
// 首頁銷售報表頁面
useSeoMeta({
  title: '銷售報表 - Antigravity',
  description: 'Antigravity 系統銷售報表管理'
});
</script>

<template>
  <div class="h-full w-full flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold">銷售報表</h2>
      <vxe-button status="primary" icon="vxe-icon-download">匯出報表</vxe-button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-gray-100 dark:border-zinc-800">
        <h3 class="text-gray-500 dark:text-zinc-400 text-sm font-medium mb-2">本月總銷售額</h3>
        <div class="text-3xl font-bold text-gray-900 dark:text-gray-100">NT$ 1,284,500</div>
        <div class="text-green-500 text-sm mt-2 flex items-center">
          <i class="vxe-icon-arrow-up mr-1 text-xs" /> 12.5% 較上月
        </div>
      </div>
      <div class="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-gray-100 dark:border-zinc-800">
        <h3 class="text-gray-500 dark:text-zinc-400 text-sm font-medium mb-2">本月訂單數</h3>
        <div class="text-3xl font-bold text-gray-900 dark:text-gray-100">3,452</div>
        <div class="text-green-500 text-sm mt-2 flex items-center">
          <i class="vxe-icon-arrow-up mr-1 text-xs" /> 8.2% 較上月
        </div>
      </div>
      <div class="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-gray-100 dark:border-zinc-800">
        <h3 class="text-gray-500 dark:text-zinc-400 text-sm font-medium mb-2">平均客單價</h3>
        <div class="text-3xl font-bold text-gray-900 dark:text-gray-100">NT$ 372</div>
        <div class="text-red-500 text-sm mt-2 flex items-center">
          <i class="vxe-icon-arrow-down mr-1 text-xs" /> 2.1% 較上月
        </div>
      </div>
    </div>

    <div class="flex-1 bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-gray-100 dark:border-zinc-800 flex items-center justify-center min-h-[400px]">
      <div class="text-gray-400 dark:text-zinc-500 flex flex-col items-center">
        <i class="vxe-icon-chart-bar text-6xl mb-4" />
        <span>銷售趨勢圖表準備中...</span>
      </div>
    </div>
  </div>
</template>
