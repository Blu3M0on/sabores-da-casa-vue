import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/sabores-da-casa-vue/',
  plugins: [vue()],
})

createApp(App).mount('#app')
