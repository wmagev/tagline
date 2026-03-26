// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Tagline Test Fixture - Nuxt 3',
    },
  },
  modules: ['@tagline/nuxt'],
  tagline: {
    debug: false,
    overlay: true,
  },
});
