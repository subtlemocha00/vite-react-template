import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),

    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: 'App',
        short_name: 'App',
        theme_color: '#000000',
        background_color: '#ffffff',
        display: 'standalone'
      }
    })
  ]
})