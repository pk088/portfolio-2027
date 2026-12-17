import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base ("./") makes every asset load correctly from a GitHub Pages
// sub-directory (https://pk088.github.io/<repo-name>/) whatever the repo is called.
// The site is a single page with #anchors, so refresh and direct links always work.
export default defineConfig({
  base: './',
  plugins: [react()],
})
