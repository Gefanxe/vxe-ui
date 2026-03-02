import VxeUI from 'vxe-pc-ui';
import zhTW from 'vxe-pc-ui/lib/language/zh-TW';
import VxeUITable from 'vxe-table';

VxeUI.setI18n('zh-TW', zhTW);
VxeUI.setLanguage('zh-TW');

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(VxeUI);
  nuxtApp.vueApp.use(VxeUITable);
});
