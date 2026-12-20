import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// After each build, copy index.html to 404.html. Vercel serves 404.html (with
// a real 404 status) for any address vercel.json doesn't list, and since it's
// the same app, visitors still see the site's own "Page Not Found" page.
const notFoundPage = () => ({
  name: 'highmark-404-page',
  apply: 'build',
  closeBundle() {
    const out = resolve(__dirname, 'dist')
    copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage()],
})
