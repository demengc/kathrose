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
 * Site origin used to absolutise canonical, hreflang, og:image and the
 * JSON-LD image. Open Graph consumers (Facebook, LinkedIn, WhatsApp, WeChat,
 * iMessage) drop relative image URLs silently, so this is the one value to
 * set once the domain is registered: `SITE_ORIGIN=https://… pnpm build`.
 */
let originWarned = false
function siteOrigin(): string {
  const raw = process.env.SITE_ORIGIN?.trim().replace(/\/+$/, '') ?? ''
  if (!raw) {
    if (originWarned) return ''
    originWarned = true
    console.warn(
      '\n  SITE_ORIGIN is not set: canonical/hreflang/og:image stay root-relative,\n' +
        '  so link previews will have no photograph. Set it before launch.\n',
    )
    return ''
  }
  return raw
}

/**
 * Substitutes marker comments in each entry HTML with copy from the matching
 * locale's `meta` block, so title/description/OG copy/JSON-LD description are
 * single-sourced from src/locales/*.json instead of hand-duplicated per file,
 * and expands %ORIGIN% in the head's URLs.
 */
function headMeta(): Plugin {
  const markers: Record<keyof LocaleMeta, string> = {
    title: 'META_TITLE',
    description: 'META_DESCRIPTION',
    ogTitle: 'OG_TITLE',
    ogDescription: 'OG_DESCRIPTION',
    jsonLdDescription: 'JSONLD_DESCRIPTION',
  }

  const origin = siteOrigin()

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
        out = out.replaceAll('%ORIGIN%', origin)
        out = out.replace(/\sdata-href=/g, ' href=')
        return out
      },
    },
  }
}

/**
 * Emits robots.txt and, when SITE_ORIGIN is known, a two-entry sitemap that
 * declares both locales as hreflang alternates of each other. Sitemaps
 * require absolute URLs, so without an origin only robots.txt is written.
 */
function siteFiles(): Plugin {
  const origin = siteOrigin()

  return {
    name: 'kathrose-site-files',
    apply: 'build',
    generateBundle() {
      // Client build only: the SSR pass in `pnpm build` is a throwaway
      // bundle for prerendering, not a deployable directory.
      if (this.environment.name !== 'client') return

      const robots = origin
        ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`
        : `User-agent: *\nAllow: /\n`
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })

      if (!origin) return

      const pages = [
        { loc: `${origin}/`, lang: 'en' },
        { loc: `${origin}/zh/`, lang: 'zh-Hans' },
      ]
      const alternates = pages
        .map((p) => `    <xhtml:link rel="alternate" hreflang="${p.lang}" href="${p.loc}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/"/>`)
        .join('\n')
      const urls = pages
        .map((p) => `  <url>\n    <loc>${p.loc}</loc>\n${alternates}\n  </url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n' +
          '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
          `${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools(), headMeta(), siteFiles()],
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
