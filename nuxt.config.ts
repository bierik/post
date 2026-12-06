import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon/module'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  fonts: {
    families: [
      { name: 'Imperial Script', provider: 'google', global: true },
      { name: 'Quicksand', provider: 'google', global: true },
    ],
  },
  app: {
    baseURL: '/post/',
    buildAssetsDir: 'assets/',
    head: {
      htmlAttrs: {
        lang: 'de-ch',
      },
      meta: [
        {name: "viewport", content: "width=device-width, initial-scale=0.1"}
      ]
    },
  },
  nitro: {
    output: {
      publicDir: 'docs'
    }
  }
})
