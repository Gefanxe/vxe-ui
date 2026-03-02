<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import VxeUI from 'vxe-pc-ui';

const router = useRouter();
const route = useRoute();

const isCollapsed = ref(false);
const activePath = ref(route.path);

// 監聽路由變化，更新選單選中項
watch(() => route.path, (path) => {
  activePath.value = path;
});

const currentTheme = ref('light');

const themeOptions = ref([
  { value: 'light', label: '預設 (Light)' },
  { value: 'dark', label: '暗黑 (Dark)' },
  { value: 'theme-blue', label: '企業藍 (Blue)' },
  { value: 'theme-green', label: '自然綠 (Green)' },
  { value: 'theme-purple', label: '優雅紫 (Purple)' },
  { value: 'theme-cathay', label: '國泰風 (Cathay)' }
]);

function changeTheme(params: any) {
  if (params && params.value) {
    VxeUI.setTheme(params.value);
  }
}

const menuOptions = ref([
  { name: '/', title: '首頁', icon: 'vxe-icon-home' },
  { name: '/dashboard', title: '儀表板', icon: 'vxe-icon-chart-line' },
  { name: '/form-demo', title: '表單展示', icon: 'vxe-icon-edit' },
  { name: '/query-demo', title: '查詢展示', icon: 'vxe-icon-search' },
  { name: '/users', title: '用戶管理', icon: 'vxe-icon-user' },
  {
    name: 'reports',
    title: '報表管理',
    icon: 'vxe-icon-chart-bar',
    children: [
      { name: '/reports/sales', title: '銷售報表' },
      { name: '/reports/performance', title: '績效報表' }
    ]
  },
  { name: '/settings', title: '系統設置', icon: 'vxe-icon-setting' }
]);

function handleMenuClick(params: any) {
  const currentMenu = params?.currentMenu;
  const name = currentMenu?.name;
  const hasChildren = currentMenu?.children && currentMenu.children.length > 0;

  if (name && !hasChildren) {
    router.push(name);
  }
}
</script>

<template>
  <div class="vxe-layout-demo h-screen w-screen overflow-hidden">
    <vxe-layout-container vertical class="h-full w-full">
      <vxe-layout-header class="custom-header">
        <div class="flex items-center h-14 px-4">
          <div class="flex items-center shrink-0">
            <vxe-button
              mode="text"
              icon="vxe-icon-menu"
              circle
              @click="isCollapsed = !isCollapsed"
            />
            <span v-if="!isCollapsed" class="ml-4 font-bold text-lg truncate transition-all duration-300">
              Antigravity 企業系統
            </span>
          </div>
          <div class="flex-1" />
          <div class="flex items-center gap-4">
            <vxe-select v-model="currentTheme" :options="themeOptions" placeholder="切換主題" class="w-36" @change="changeTheme" />
            <vxe-button mode="text" icon="vxe-icon-notification" circle />
            <vxe-button mode="text" icon="vxe-icon-user" circle />
          </div>
        </div>
      </vxe-layout-header>

      <vxe-layout-container class="flex-1 overflow-hidden">
        <vxe-layout-aside
          :width="isCollapsed ? '64px' : '240px'"
          class="custom-aside transition-all duration-300"
        >
          <vxe-menu
            v-model="activePath"
            :collapsed="isCollapsed"
            :options="menuOptions"
            class="h-full border-none"
            @click="handleMenuClick"
          />
        </vxe-layout-aside>

        <vxe-layout-body class="custom-body overflow-hidden">
          <div class="h-full w-full p-6 overflow-auto">
            <slot />
          </div>
        </vxe-layout-body>
      </vxe-layout-container>
    </vxe-layout-container>
  </div>
</template>

<style lang="scss" scoped>
.vxe-layout-demo {
  color: var(--vxe-ui-font-color);
  font-family: var(--vxe-ui-font-family);
}

.custom-header {
  background-color: var(--custom-header-bg, #fff);
  color: var(--custom-header-text, var(--vxe-ui-font-color));
  border-bottom: 1px solid var(--custom-border-color, #e8eaec);
  transition: all 0.3s;
}

.custom-header :deep(.vxe-button),
.custom-header :deep(.vxe-button--icon) {
  color: var(--custom-header-text, var(--vxe-ui-font-color));
}

.custom-aside {
  background-color: var(--custom-aside-bg, #fff);
  border-right: 1px solid var(--custom-border-color, #e8eaec);
  transition: all 0.3s;
}

.custom-body {
  background-color: var(--custom-body-bg, #f5f7fa);
  transition: all 0.3s;
}

:deep(.vxe-menu) {
  background-color: transparent;
}
</style>
