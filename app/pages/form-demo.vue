<script setup lang="ts">
import type { VxeFormInstance, VxeFormPropTypes } from 'vxe-pc-ui';
import { reactive, ref } from 'vue';
import { VxeUI } from 'vxe-pc-ui';

const formRef = ref<VxeFormInstance>();

const formData = reactive({
  name: '',
  age: null,
  gender: '',
  birthday: '',
  notify: false,
  password: '',
  interests: [] as string[],
  level: '',
  rating: 3,
  slider: 50,
  color: '#409eff',
  avatar: [],
  remarks: ''
});

const formRules = reactive<VxeFormPropTypes.Rules>({
  name: [
    { required: true, message: '請輸入姓名' },
    { min: 2, max: 20, message: '長度必需在 2 到 20 個字元之間' }
  ],
  age: [
    { required: true, message: '請輸入年齡' }
  ],
  gender: [
    { required: true, message: '請選擇性別' }
  ],
  birthday: [
    { required: true, message: '請選擇出生日期' }
  ],
  password: [
    { required: true, message: '請輸入密碼' },
    { min: 6, message: '密碼至少需 6 個字元' }
  ],
  interests: [
    { type: 'array', min: 1, message: '請至少選擇一項興趣', trigger: 'change' }
  ],
  level: [
    { required: true, message: '請選擇職級', trigger: 'change' }
  ],
  remarks: [
    { required: true, message: '請輸入備註' },
    { min: 10, message: '備註請至少輸入 10 個字' }
  ]
});

function submitEvent() {
  VxeUI.modal.message({ content: '表單驗證成功！', status: 'success' });
}

function resetEvent() {
  VxeUI.modal.message({ content: '表單已重置', status: 'info' });
}

useHead({
  title: '表單展示 | Antigravity',
  meta: [
    { name: 'description', content: 'VxeUI 綜合表單元件展示與驗證' }
  ]
});
</script>

<template>
  <div class="form-demo-container h-full w-full overflow-auto">
    <div class="p-6 rounded-lg shadow-sm border custom-border custom-card">
      <div class="text-2xl font-bold mb-6 custom-text">綜合表單展示</div>

      <vxe-form
        ref="formRef"
        :data="formData"
        :rules="formRules"
        title-align="right"
        title-width="120"
        @submit="submitEvent"
        @reset="resetEvent"
      >
        <vxe-form-group title="基本資訊" title-align="left" span="24" />

        <vxe-form-item title="姓名" field="name" span="12" :item-render="{}">
          <template #default>
            <vxe-input v-model="formData.name" placeholder="請輸入姓名" clearable />
          </template>
        </vxe-form-item>

        <vxe-form-item title="年齡" field="age" span="12" :item-render="{}">
          <template #default>
            <vxe-input v-model="formData.age" type="integer" placeholder="請輸入年齡" :min="1" :max="120" clearable />
          </template>
        </vxe-form-item>

        <vxe-form-item title="性別" field="gender" span="12" :item-render="{}">
          <template #default>
            <vxe-select v-model="formData.gender" placeholder="請選擇性別" clearable>
              <vxe-option value="M" label="男性" />
              <vxe-option value="F" label="女性" />
              <vxe-option value="O" label="其他" />
            </vxe-select>
          </template>
        </vxe-form-item>

        <vxe-form-item title="出生日期" field="birthday" span="12" :item-render="{}">
          <template #default>
            <vxe-input v-model="formData.birthday" type="date" placeholder="請選擇出生日期" clearable />
          </template>
        </vxe-form-item>

        <vxe-form-group title="進階設定" title-align="left" span="24" />

        <vxe-form-item title="啟用通知" field="notify" span="12" :item-render="{}">
          <template #default>
            <vxe-switch v-model="formData.notify" open-label="啟用" close-label="停用" />
          </template>
        </vxe-form-item>

        <vxe-form-item title="密碼" field="password" span="12" :item-render="{}">
          <template #default>
            <vxe-input v-model="formData.password" type="password" placeholder="請輸入密碼" clearable />
          </template>
        </vxe-form-item>

        <vxe-form-item title="興趣" field="interests" span="24" :item-render="{}">
          <template #default>
            <vxe-checkbox-group v-model="formData.interests">
              <vxe-checkbox label="reading" content="閱讀" />
              <vxe-checkbox label="traveling" content="旅遊" />
              <vxe-checkbox label="gaming" content="遊戲" />
              <vxe-checkbox label="sports" content="運動" />
            </vxe-checkbox-group>
          </template>
        </vxe-form-item>

        <vxe-form-item title="職級" field="level" span="24" :item-render="{}">
          <template #default>
            <vxe-radio-group v-model="formData.level">
              <vxe-radio label="junior" content="初階" />
              <vxe-radio label="mid" content="中階" />
              <vxe-radio label="senior" content="高階" />
              <vxe-radio label="lead" content="主管" />
            </vxe-radio-group>
          </template>
        </vxe-form-item>

        <vxe-form-item title="評分" field="rating" span="12" :item-render="{}">
          <template #default>
            <vxe-rate v-model="formData.rating" />
          </template>
        </vxe-form-item>

        <vxe-form-item title="預算範圍" field="slider" span="12" :item-render="{}">
          <template #default>
            <vxe-slider v-model="formData.slider" />
          </template>
        </vxe-form-item>

        <vxe-form-item title="顏色偏好" field="color" span="12" :item-render="{}">
          <template #default>
            <vxe-color-picker v-model="formData.color" />
          </template>
        </vxe-form-item>

        <vxe-form-item title="上傳頭像" field="avatar" span="12" :item-render="{}">
          <template #default>
            <vxe-upload v-model="formData.avatar" mode="image" :limit="1" />
          </template>
        </vxe-form-item>

        <vxe-form-item title="備註" field="remarks" span="24" :item-render="{}">
          <template #default>
            <vxe-textarea v-model="formData.remarks" placeholder="請輸入備註 (至少 10 個字)" :autosize="{ minRows: 3, maxRows: 6 }" />
          </template>
        </vxe-form-item>

        <vxe-form-item align="center" span="24" :item-render="{}">
          <template #default>
            <vxe-button type="submit" status="primary" icon="vxe-icon-check">提交表單</vxe-button>
            <vxe-button type="reset" icon="vxe-icon-undo">重置</vxe-button>
          </template>
        </vxe-form-item>
      </vxe-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.form-demo-container {
  color: var(--vxe-ui-font-color);
}
.custom-border {
  border-color: var(--custom-border-color, var(--vxe-ui-input-border-color));
}
.custom-card {
  background-color: var(--custom-aside-bg, var(--vxe-ui-layout-background-color, #fff));
}
.custom-text {
  color: var(--vxe-ui-font-color);
}
</style>
