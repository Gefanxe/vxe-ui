<script setup lang="ts">
import { ref } from 'vue';

const tableData = ref([
  { time: '2024-03-26 10:20:00', level: '嚴重', message: '資料庫連接超時 (Timeout)', status: '待處理' },
  { time: '2024-03-26 11:05:32', level: '警告', message: '磁碟剩餘空間小於 10%', status: '處理中' },
  { time: '2024-03-26 13:45:10', level: '警告', message: 'API 反應時間延遲', status: '已忽略' }
]);
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold tracking-tight">數據儀表板</h1>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <vxe-card title="月度收入曲線" shadow>
        <div class="h-64 flex items-center justify-center bg-gray-50 dark:bg-zinc-900 rounded border border-dashed border-gray-300 dark:border-zinc-700">
          <div class="text-gray-400">圖表佔位符 - 月度趨勢分析</div>
        </div>
      </vxe-card>
      <vxe-card title="用戶分佈" shadow>
        <div class="h-64 flex items-center justify-center bg-gray-50 dark:bg-zinc-900 rounded border border-dashed border-gray-300 dark:border-zinc-700">
          <div class="text-gray-400">圖表佔位符 - 區域分佈</div>
        </div>
      </vxe-card>
    </div>

    <vxe-card title="近期異常監控" shadow>
      <vxe-table border :data="tableData">
        <vxe-column field="time" title="發生時間" width="180" />
        <vxe-column field="level" title="級別" width="100">
          <template #default="{ row }">
            <span :class="row.level === '嚴重' ? 'text-red-500 font-bold' : 'text-orange-500'">{{ row.level }}</span>
          </template>
        </vxe-column>
        <vxe-column field="message" title="異常訊息" />
        <vxe-column field="status" title="處理狀態" width="120" />
      </vxe-table>
    </vxe-card>
  </div>
</template>
