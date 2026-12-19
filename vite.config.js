import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH is set automatically by the GitHub Pages workflow
// ("/" for username.github.io repos, "/repo-name/" otherwise).
// Locally and on Vercel it stays "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    // React + Framer Motion make one ~175 KB (gzipped) bundle; that's expected
    chunkSizeWarningLimit: 700,
  },
})
