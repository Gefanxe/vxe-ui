<script setup lang="ts">
import { reactive, ref } from 'vue';

const xGrid = ref();

const gridOptions = reactive({
  border: true,
  stripe: true,
  height: 'auto',
  rowConfig: {
    isHover: true
  },
  toolbarConfig: {
    buttons: [
      { code: 'insert_actived', name: '新增', status: 'primary' as any, icon: 'vxe-icon-add' },
      { code: 'delete', name: '刪除', status: 'danger' as any, icon: 'vxe-icon-delete' }
    ] as any[],
    refresh: true,
    zoom: true,
    custom: true
  },
  columns: [
    { type: 'checkbox', width: 60 },
    { type: 'seq', title: '序號', width: 70 },
    { field: 'name', title: '姓名', minWidth: 120 },
    { field: 'role', title: '角色', width: 120, filters: [{ label: 'Admin', value: 'Admin' }, { label: 'User', value: 'User' }] },
    { field: 'email', title: '電子郵件', minWidth: 200 },
    { field: 'status', title: '狀態', width: 100, slots: { default: 'status_default' } },
    { title: '操作', width: 160, fixed: 'right' as any, slots: { default: 'operate' } }
  ] as any[],
  data: [
    { name: '張三', role: 'Admin', email: 'zhangsan@example.com', status: 1 },
    { name: '李四', role: 'User', email: 'lisi@example.com', status: 1 },
    { name: '王五', role: 'User', email: 'wangwu@example.com', status: 0 },
    { name: '趙六', role: 'Admin', email: 'zhaoliu@example.com', status: 1 }
  ]
});
</script>

<template>
  <div class="h-full flex flex-col space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold tracking-tight">用戶管理</h1>
    </div>

    <vxe-grid ref="xGrid" v-bind="gridOptions" class="flex-1">
      <template #status_default="{ row }">
        <vxe-tag :status="row.status === 1 ? 'success' : 'error'">
          {{ row.status === 1 ? '啟用中' : '已停用' }}
        </vxe-tag>
      </template>

      <template #operate>
        <div class="flex gap-2">
          <vxe-button mode="text" status="primary">編輯</vxe-button>
          <vxe-button mode="text" status="danger">停用</vxe-button>
        </div>
      </template>
    </vxe-grid>
  </div>
</template>
