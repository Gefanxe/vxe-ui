import VxeUI from 'vxe-pc-ui';
import VxeUITable from 'vxe-table';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(VxeUI);
  nuxtApp.vueApp.use(VxeUITable);
});
