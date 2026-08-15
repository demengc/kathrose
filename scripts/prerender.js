// Post-build pass: renders both locales with react-dom/server and injects the
// markup into the built entry HTML, so dist/ ships real content instead of an
// empty <div id="root">. Runs after `vite build` and `vite build --ssr`
// (see package.json "build"); the SSR bundle references the same content-hashed
// asset URLs the client build emitted, so image srcsets match exactly.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const { render } = await import(resolve(root, 'dist-ssr/prerender.js'))

const PAGES = [
  { locale: 'en', file: 'dist/index.html' },
  { locale: 'zh', file: 'dist/zh/index.html' },
]

const ROOT_DIV = '<div id="root"></div>'

for (const { locale, file } of PAGES) {
  const path = resolve(root, file)
  const html = await readFile(path, 'utf-8')
  if (!html.includes(ROOT_DIV)) {
    throw new Error(`${file}: no empty ${ROOT_DIV} to prerender into`)
  }
  const body = await render(locale)
  await writeFile(path, html.replace(ROOT_DIV, `<div id="root">${body}</div>`))
  console.log(`prerendered ${file} (${(body.length / 1024).toFixed(1)} kB of markup)`)
}

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })
