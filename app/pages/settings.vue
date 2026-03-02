<script setup lang="ts">
import { reactive } from 'vue';

const formData = reactive({
  systemName: 'Antigravity Enterprise System',
  version: '4.1.0',
  notifyEmail: 'admin@antigravity.corp',
  darkMode: false,
  language: 'zh-TW'
});
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-6">
    <h1 class="text-2xl font-bold tracking-tight">系統設置</h1>

    <vxe-card title="全局配置項目" shadow>
      <div class="p-4">
        <vxe-form :data="formData" title-width="120" title-align="right" class="mt-4">
          <vxe-form-item title="系統名稱" field="systemName" span="24" :item-render="{ name: 'VxeInput', props: { placeholder: '請輸入系統對外顯示名稱' } }" />
          <vxe-form-item title="系統版本" field="version" span="12" :item-render="{ name: 'VxeInput', props: { disabled: true } }" />
          <vxe-form-item title="管理員郵箱" field="notifyEmail" span="12" :item-render="{ name: 'VxeInput', props: { placeholder: '接收系統警報訊息' } }" />

          <vxe-form-item title="顯示語言" field="language" span="12">
            <template #default>
              <vxe-select v-model="formData.language">
                <vxe-option value="zh-TW" label="繁體中文" />
                <vxe-option value="zh-CN" label="简体中文" />
                <vxe-option value="en-US" label="English" />
              </vxe-select>
            </template>
          </vxe-form-item>

          <vxe-form-item title="介面模式" field="darkMode" span="12">
            <template #default>
              <div class="flex items-center gap-2">
                <span>淺色</span>
                <vxe-switch v-model="formData.darkMode" />
                <span>深色</span>
              </div>
            </template>
          </vxe-form-item>

          <vxe-form-item align="center" span="24" class="mt-4">
            <template #default>
              <vxe-button status="primary" icon="vxe-icon-save">儲存變動</vxe-button>
              <vxe-button icon="vxe-icon-repeat">恢復預設</vxe-button>
            </template>
          </vxe-form-item>
        </vxe-form>
      </div>
    </vxe-card>

    <vxe-card title="安全性設置" shadow>
      <div class="p-4 flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium">雙重身份驗證 (2FA)</p>
            <p class="text-sm text-gray-500">增加帳號登入時的安全性保護層。</p>
          </div>
          <vxe-button status="primary" mode="text">立即啟用</vxe-button>
        </div>
        <hr class="border-t border-gray-200 dark:border-zinc-800">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium">日誌保留期限</p>
            <p class="text-sm text-gray-500">系統將保存操作日誌 90 天。</p>
          </div>
          <vxe-button status="primary" mode="text">修改設定</vxe-button>
        </div>
      </div>
    </vxe-card>
  </div>
</template>
