import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The base path must match the GitHub repo name so assets load on GitHub Pages
// (https://sahilotari.github.io/sahil-portfolio/).
export default defineConfig({
  plugins: [react()],
  base: '/sahil-portfolio/',
})
