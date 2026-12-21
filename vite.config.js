import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

// index.html tells the browser to start downloading the 6.5MB gem model
// immediately. Pages that don't show the gem drop that line so it doesn't
// compete with what they do show (Sculpture.jsx fetches it later instead).
const dropGemPreload = (html) =>
  html.replace(/\s*<link[^>]*checkmark\.glb[^>]*\/>/, '')

// After each build, write 404.html from index.html. Vercel serves 404.html
// (with a real 404 status) for any address vercel.json doesn't list, and
// since it's the same app, visitors still see the site's own "Page Not
// Found" page.
const notFoundPage = () => ({
  name: 'highmark-404-page',
  apply: 'build',
  closeBundle() {
    const out = resolve(__dirname, 'dist')
    const html = readFileSync(resolve(out, 'index.html'), 'utf8')
    writeFileSync(resolve(out, '404.html'), dropGemPreload(html))
  },
})

// Link previews: apps like LinkedIn and iMessage don't run JavaScript, so
// every page needs its own title and description in its raw HTML. After each
// build this writes dist/industries/index.html, dist/industries/it/index.html
// and dist/industries/hvac/index.html: copies of index.html with the tags
// swapped. vercel.json points each address at its copy.
const SITE = 'https://highmark-beta.vercel.app'
const PAGES = {
  '/industries': {
    gem: false,
    title: 'Industries | Highmark Government Services',
    description:
      'Federal market intelligence for IT and HVAC & mechanical firms: who buys, how they buy, and where small businesses win.',
  },
  '/solutions': {
    gem: false,
    title: 'Solutions | Highmark Government Services',
    description:
      "Where Highmark starts depends on your firm's federal history: no awards yet, bidding without winning enough, or winning steadily and ready for larger contracts.",
  },
  '/privacy': {
    gem: false,
    title: 'Privacy | Highmark Government Services',
    description:
      'What Highmark Government Services collects through this site, how it is used, and how to have it corrected or deleted.',
  },
  '/industries/it': {
    title: 'Information Technology | Highmark Government Services',
    description:
      'Federal IT services market intelligence for small firms: set-aside channels, contract vehicles, agency buyers and recent Southwest awards, built on USAspending data.',
  },
  '/industries/hvac': {
    title: 'HVAC & Mechanical | Highmark Government Services',
    description:
      'Federal HVAC and mechanical market intelligence: over $1 billion a year in trade-contractor spending, set-aside channels, recurring maintenance work and Southwest facilities.',
  },
}
const escapeAttr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const pagePreviews = () => ({
  name: 'highmark-page-previews',
  apply: 'build',
  closeBundle() {
    const out = resolve(__dirname, 'dist')
    const base = readFileSync(resolve(out, 'index.html'), 'utf8')
    for (const [path, { title, description, gem = true }] of Object.entries(PAGES)) {
      const t = escapeAttr(title)
      const d = escapeAttr(description)
      // Replacer functions, not strings: a "$1" in the copy (as in "$1
      // billion") would otherwise be read as a regex group.
      const set = (html, attr, value) =>
        html.replace(
          new RegExp(`(<meta ${attr} content=")[^"]*(")`),
          (_, open, close) => open + value + close,
        )
      let html = base.replace(/<title>[^<]*<\/title>/, () => `<title>${t}</title>`)
      html = set(html, 'name="description"', d)
      html = set(html, 'property="og:title"', t)
      html = set(html, 'property="og:description"', d)
      html = set(html, 'property="og:url"', SITE + path)
      if (!gem) html = dropGemPreload(html)
      const dir = resolve(out, '.' + path)
      mkdirSync(dir, { recursive: true })
      writeFileSync(resolve(dir, 'index.html'), html)
    }
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage(), pagePreviews()],
})
