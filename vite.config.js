import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The site is served from the root ("/"). Set BASE_PATH only to host it under a sub-path.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    // React + Framer Motion make one ~175 KB (gzipped) bundle; that's expected
    chunkSizeWarningLimit: 700,
  },
})
