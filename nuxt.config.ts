// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    db: {
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      user: process.env.DB_USER ?? 'movie_user',
      password: process.env.DB_PASSWORD ?? 'movie_pass',
      database: process.env.DB_NAME ?? 'movie_app'
    }
  }
})
