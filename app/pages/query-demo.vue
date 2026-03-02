<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';

// 定義查詢條件與狀態
const queryData = reactive({
  name: '',
  department: '',
  status: ''
});

const loading = ref(false);

// 定義分頁狀態
const pageVO = reactive({
  currentPage: 1,
  pageSize: 20,
  total: 0
});

// 定義排序狀態
const sortState = reactive({
  field: '',
  order: '' as 'asc' | 'desc' | ''
});

// 模擬原始全部資料 (Mock Data)
const mockAllData = Array.from({ length: 156 }).map((_, index) => {
  const depts = ['HR', 'IT', 'Sales', 'Finance'];
  const baseDate = new Date(2020, 0, 1).getTime();
  const randomTime = baseDate + Math.random() * (Date.now() - baseDate);
  const dateStr = new Date(randomTime).toISOString().split('T')[0];

  return {
    id: `E${String(index + 1).padStart(4, '0')}`,
    name: `測試員工 ${index + 1}`,
    department: depts[index % depts.length],
    age: 22 + (index % 15),
    joinDate: dateStr,
    status: Math.random() > 0.2 ? '1' : '0' // 80% 機率在職
  };
});

// 保存每次查詢後的過濾結果清單
const filteredDataList = ref([...mockAllData]);

// 在客戶端計算出當前頁碼+排序最終應顯示的資料
const pagedData = computed(() => {
  const list = [...filteredDataList.value];

  // 處理自定義排序 (本地端排序)
  if (sortState.field && sortState.order) {
    list.sort((a, b) => {
      let valA: any = a[sortState.field as keyof typeof a];
      let valB: any = b[sortState.field as keyof typeof b];

      // 簡單的類型轉換進行比較
      if (typeof valA === 'string') { valA = valA.trim(); }
      if (typeof valB === 'string') { valB = valB.trim(); }

      let isGreater = false;
      if (valA !== undefined && valB !== undefined && valA > valB) { isGreater = true; }
      if (valA !== undefined && valB !== undefined && valA < valB) { isGreater = false; }

      return sortState.order === 'asc' ? (isGreater ? 1 : -1) : (isGreater ? -1 : 1);
    });
  }

  // 處理分頁
  const startIndex = (pageVO.currentPage - 1) * pageVO.pageSize;
  const endIndex = startIndex + pageVO.pageSize;
  return list.slice(startIndex, endIndex);
});

// 查詢邏輯 (過濾出符合條件的全部資料，重置分頁到第一頁)
function doQuery() {
  loading.value = true;

  // 模擬網路延遲
  setTimeout(() => {
    const list = mockAllData.filter((item) => {
      let match = true;
      if (queryData.name && !item.name.includes(queryData.name)) { match = false; }
      if (queryData.department && item.department !== queryData.department) { match = false; }
      if (queryData.status && item.status !== queryData.status) { match = false; }

      return match;
    });

    filteredDataList.value = list;
    pageVO.total = list.length;
    pageVO.currentPage = 1;
    loading.value = false;
  }, 400); // 模擬載入時間
}

// 綁定事件
function handleSearch() {
  doQuery();
}

function handleReset() {
  queryData.name = '';
  queryData.department = '';
  queryData.status = '';
  doQuery();
}

function handleSortChange({ field, order }: any) {
  sortState.field = field;
  sortState.order = order;
}

function handlePageChange({ currentPage, pageSize }: any) {
  pageVO.currentPage = currentPage;
  pageVO.pageSize = pageSize;
}

// 輔助函式
function getDeptName(val: string) {
  const map: Record<string, string> = {
    HR: '人力資源部',
    IT: '資訊技術部',
    Sales: '銷售部',
    Finance: '財務部'
  };
  return map[val] || val;
}

function getDeptStatus(val: string): any {
  const map: Record<string, string> = {
    HR: 'info',
    IT: 'primary',
    Sales: 'warning',
    Finance: 'success'
  };
  return map[val] || 'default';
}

// 初始化
onMounted(() => {
  doQuery();
});

useHead({
  title: '查詢展示 | Antigravity',
  meta: [
    { name: 'description', content: 'VxeUI 綜合查詢、排序與分頁展示' }
  ]
});
</script>

<template>
  <div class="query-demo-container h-full w-full flex flex-col gap-4 overflow-hidden p-0">
    <!-- 查詢條件區塊 -->
    <div class="custom-card custom-border border rounded-lg p-4 shrink-0 transition-all duration-300">
      <vxe-form :data="queryData" @submit="handleSearch" @reset="handleReset">
        <vxe-form-item title="員工姓名" field="name" span="6">
          <template #default>
            <vxe-input v-model="queryData.name" placeholder="請輸入姓名" clearable />
          </template>
        </vxe-form-item>
        <vxe-form-item title="所屬部門" field="department" span="6">
          <template #default>
            <vxe-select v-model="queryData.department" placeholder="請選擇部門" clearable>
              <vxe-option value="HR" label="人力資源部" />
              <vxe-option value="IT" label="資訊技術部" />
              <vxe-option value="Sales" label="銷售部" />
              <vxe-option value="Finance" label="財務部" />
            </vxe-select>
          </template>
        </vxe-form-item>
        <vxe-form-item title="入職狀態" field="status" span="6">
          <template #default>
            <vxe-select v-model="queryData.status" placeholder="請選擇狀態" clearable>
              <vxe-option value="1" label="在職" />
              <vxe-option value="0" label="離職" />
            </vxe-select>
          </template>
        </vxe-form-item>
        <vxe-form-item span="6">
          <template #default>
            <vxe-button type="submit" status="primary" icon="vxe-icon-search">查詢</vxe-button>
            <vxe-button type="reset" icon="vxe-icon-undo">重置</vxe-button>
          </template>
        </vxe-form-item>
      </vxe-form>
    </div>

    <!-- 查詢結果區塊 (自適應高度) -->
    <div class="custom-card custom-border border rounded-lg p-4 flex-1 flex flex-col min-h-0 transition-all duration-300">
      <div class="mb-3 custom-text font-bold text-lg flex items-center justify-between">
        <span>查詢結果列表</span>
        <vxe-button status="success" icon="vxe-icon-add" size="small">新增員工</vxe-button>
      </div>

      <!-- 表格本體 (自適應父層) -->
      <div class="flex-1 min-h-0 w-full mb-4">
        <vxe-table
          border
          round
          stripe
          show-overflow
          height="100%"
          :row-config="{ isHover: true }"
          :sort-config="{ trigger: 'cell', multiple: false }"
          :loading="loading"
          :data="pagedData"
          @sort-change="handleSortChange"
        >
          <vxe-column type="seq" width="60" align="center" title="序號" />
          <vxe-column field="id" title="員工編號" width="120" sortable />
          <vxe-column field="name" title="姓名" min-width="120" sortable />
          <vxe-column field="department" title="部門" width="150" sortable>
            <template #default="{ row }">
              <vxe-tag :status="getDeptStatus(row.department)">{{ getDeptName(row.department) }}</vxe-tag>
            </template>
          </vxe-column>
          <vxe-column field="age" title="年齡" width="100" sortable align="right" />
          <vxe-column field="joinDate" title="入職日期" width="140" sortable />
          <vxe-column field="status" title="狀態" width="100" align="center">
            <template #default="{ row }">
              <vxe-tag :status="row.status === '1' ? 'success' : 'danger'">
                {{ row.status === '1' ? '在職' : '離職' }}
              </vxe-tag>
            </template>
          </vxe-column>
          <vxe-column title="操作" width="150" align="center" fixed="right">
            <template #default>
              <vxe-button mode="text" status="primary" icon="vxe-icon-edit" />
              <vxe-button mode="text" status="danger" icon="vxe-icon-delete" />
            </template>
          </vxe-column>

          <template #empty>
            <span class="custom-text">暫無符合條件的資料</span>
          </template>
        </vxe-table>
      </div>

      <!-- 分頁元件 -->
      <vxe-pager
        v-model:current-page="pageVO.currentPage"
        v-model:page-size="pageVO.pageSize"
        :total="pageVO.total"
        :layouts="['PrevJump', 'PrevPage', 'JumpNumber', 'NextPage', 'NextJump', 'Sizes', 'FullJump', 'Total']"
        :page-sizes="[10, 20, 50, 100]"
        @page-change="handlePageChange"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.query-demo-container {
  color: var(--vxe-ui-font-color);
}
.custom-border {
  border-color: var(--custom-border-color, var(--vxe-ui-input-border-color));
}
.custom-card {
  background-color: var(--custom-card-bg, var(--vxe-ui-layout-background-color, #fff));
}
.custom-text {
  color: var(--vxe-ui-font-color);
}

/* 確保分頁及表單佈局樣式不會被干擾 */
:deep(.vxe-form--item) {
  margin-bottom: 0;
}

/* ========== 表格表頭樣式強化 ========== */
:deep(.vxe-table) {
  /* 表頭區域 */
  .vxe-table--header-wrapper {
    background-color: var(--vxe-ui-table-header-background-color) !important;
  }

  /* 表頭儲存格 */
  .vxe-header--column {
    font-weight: 700;
    font-size: 0.92em;
    letter-spacing: 0.03em;
    color: var(--vxe-ui-table-header-font-color, var(--vxe-ui-font-darken-color));
    text-transform: none;

    /* 表頭底部強化分隔線 (用 box-shadow 疊加，不影響 border 佈局) */
    box-shadow: inset 0 -2px 0 0 var(--vxe-ui-font-primary-color, var(--vxe-ui-brand-color));

    /* 表頭 cell 內容區對齊微調 */
    .vxe-cell {
      padding-top: 0.4em;
      padding-bottom: 0.4em;
    }
  }

  /* 排序欄位 hover 效果 */
  .vxe-header--column.is--sortable:hover {
    background-color: var(--vxe-ui-table-row-hover-background-color, rgba(0, 0, 0, 0.04)) !important;
    transition: background-color 0.2s ease;
  }

  /* 排序圖示配色 */
  .vxe-header--column .vxe-cell--sort-btn {
    color: var(--vxe-ui-font-lighten-color);
    transition: color 0.2s ease;

    &.is--active {
      color: var(--vxe-ui-font-primary-color);
    }
  }

  /* 資料行 hover 效果強化 */
  .vxe-body--row.row--hover {
    background-color: var(--vxe-ui-table-row-hover-background-color, rgba(0, 0, 0, 0.04)) !important;
    transition: background-color 0.15s ease;
  }

  /* 斑馬紋列強化 */
  .vxe-body--row.row--stripe {
    background-color: var(--vxe-ui-table-row-striped-background-color, rgba(0, 0, 0, 0.02));
  }
}
</style>
