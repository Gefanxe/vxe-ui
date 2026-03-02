<script setup lang="ts">
import { ref } from 'vue';

useSeoMeta({
  title: '績效報表 - Antigravity',
  description: 'Antigravity 系統績效報表管理'
});

const tableData = ref([
  { id: 10001, name: 'Test1', role: 'Develop', sex: 'Man', age: 28, address: 'test abc' },
  { id: 10002, name: 'Test2', role: 'Test', sex: 'Women', age: 22, address: 'Guangzhou' },
  { id: 10003, name: 'Test3', role: 'PM', sex: 'Man', age: 32, address: 'Shanghai' },
  { id: 10004, name: 'Test4', role: 'Designer', sex: 'Women', age: 24, address: 'Shanghai' }
]);
</script>

<template>
  <div class="h-full w-full flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold">績效報表</h2>
      <div class="flex gap-2">
        <vxe-input type="search" placeholder="搜尋員工" />
        <vxe-button status="primary">查詢</vxe-button>
      </div>
    </div>

    <div class="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-gray-100 dark:border-zinc-800 flex-1 overflow-hidden p-4">
      <vxe-grid
        border
        show-overflow
        height="100%"
        :data="tableData"
        :row-config="{ isHover: true }"
        :column-config="{ resizable: true }"
      >
        <vxe-column type="seq" width="60" />
        <vxe-column field="name" title="Name" />
        <vxe-column field="sex" title="Sex" />
        <vxe-column field="age" title="Age" />
        <vxe-column field="role" title="Role" />
        <vxe-column field="address" title="Address" show-overflow />
      </vxe-grid>
    </div>
  </div>
</template>
