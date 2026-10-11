import react from '@vitejs/plugin-react'
import { seoPlugin } from './build/seoPlugin.js'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
   server: {
    host: true,
    port: 5173,
  },
})
