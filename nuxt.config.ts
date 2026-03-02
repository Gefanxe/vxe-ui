// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4
  },
  modules: ['@nuxtjs/tailwindcss'],
  ssr: false,
  css: [
    'vxe-pc-ui/lib/style.css',
    'vxe-table/lib/style.css',
    '~/assets/scss/main.scss'
  ],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  vite: {
    optimizeDeps: {
      include: ['vxe-pc-ui', 'vxe-table', 'vxe-pc-ui/lib/language/zh-TW']
    }
  }
});
