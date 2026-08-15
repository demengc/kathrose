import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

interface LocaleMeta {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  jsonLdDescription: string
}

function loadMeta(locale: 'en' | 'zh'): LocaleMeta {
  const raw = readFileSync(resolve(import.meta.dirname, `src/locales/${locale}.json`), 'utf-8')
  return (JSON.parse(raw) as { meta: LocaleMeta }).meta
}

/**
 * Substitutes marker comments in each entry HTML with copy from the matching
 * locale's `meta` block, so title/description/OG copy/JSON-LD description are
 * single-sourced from src/locales/*.json instead of hand-duplicated per file.
 */
function headMeta(): Plugin {
  const markers: Record<keyof LocaleMeta, string> = {
    title: 'META_TITLE',
    description: 'META_DESCRIPTION',
    ogTitle: 'OG_TITLE',
    ogDescription: 'OG_DESCRIPTION',
    jsonLdDescription: 'JSONLD_DESCRIPTION',
  }

  return {
    name: 'kathrose-head-meta',
    transformIndexHtml: {
      // Runs after Vite's built-in HTML asset-URL scan, which treats every
      // <link href> as a file reference to resolve — our canonical/hreflang
      // links use root-relative hrefs ("/", "/zh/") that resolve to real
      // directories on disk and crash that scan (EISDIR). Those links are
      // authored as data-href in the source HTML so the scan skips them,
      // and this post-order pass converts data-href back to href.
      order: 'post',
      handler(html, ctx) {
        const locale = ctx.path.includes('/zh/') ? 'zh' : 'en'
        const meta = loadMeta(locale)
        let out = html
        for (const [key, marker] of Object.entries(markers) as [keyof LocaleMeta, string][]) {
          out = out.replaceAll(`<!--${marker}-->`, meta[key])
        }
        out = out.replace(/\sdata-href=/g, ' href=')
        return out
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools(), headMeta()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        zh: resolve(import.meta.dirname, 'zh/index.html'),
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
})
