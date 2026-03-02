<script setup lang="ts">
definePageMeta({
  layout: 'default'
});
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
          <div class="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded">
            <i class="vxe-icon-info-circle text-blue-500 mt-1" />
            <div>
              <p class="font-medium text-blue-900 dark:text-blue-100">系統升級通知</p>
              <p class="text-sm text-blue-800/80 dark:text-blue-200/80">核心引擎已更新至 Nuxt 4，效能顯著提升。</p>
            </div>
          </div>
          <div class="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded">
            <i class="vxe-icon-success-circle text-green-500 mt-1" />
            <div>
              <p class="font-medium text-green-900 dark:text-green-100">安全性檢查完成</p>
              <p class="text-sm text-green-800/80 dark:text-green-200/80">所有組件已通過安全性掃描。</p>
            </div>
          </div>
        </div>
      </template>
    </vxe-card>
  </div>
</template>
