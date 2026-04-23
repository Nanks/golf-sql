// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['nuxt-vuefire'],
  vuefire: {
    auth: { enabled: true, userProperty: 'user' },
    config: { /* Your Firebase Config Here */ }
  }
})
