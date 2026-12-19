export default defineNuxtConfig({
  extends: ['docus'],
  site: {
    name: 'Entromatica',
    url: 'https://www.entromatica.com',
  },
  content: {
    build: {
      markdown: {
        highlight: {
          // Added to the languages Docus already loads
          langs: ['rust', 'toml'],
        },
      },
    },
  },
})
