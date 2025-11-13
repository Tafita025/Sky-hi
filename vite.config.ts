import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },

  // ✅ Ajoute cette section pour exposer ton projet sur ton réseau local
  server: {
    host: '0.0.0.0',   // écoute toutes les interfaces réseau
    port: 5173,        // tu peux changer le port si besoin
    strictPort: true,  // empêche Vite de choisir un autre port
  }
})
