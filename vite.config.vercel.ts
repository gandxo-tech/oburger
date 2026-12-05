import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vercel builds the page with this config: plain Vite, no Cloudflare Workers
// plugin. The API lives in api/index.ts and shares its routes with the Worker
// through src/server/api.ts.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist' },
})
