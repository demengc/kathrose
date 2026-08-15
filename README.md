# 25 Kathrose Drive — website

Bilingual marketing site for the supervised student residence at
25 Kathrose Drive, North York, built with React + Vite + TypeScript +
Tailwind CSS + react-i18next.

## Structure

```
index.html            EN entry — static <head>, mounts the React app
zh/index.html          ZH entry — static <head>, mounts the same React app
src/locales/en.json    All English copy, keyed by section
src/locales/zh.json    All Chinese copy, keyed by section
src/components/        Layout shell + one component per page section
src/content/           Non-translatable structure (room order, image list)
src/hooks/             useLightbox (ported from the old vanilla JS)
src/assets/images/     Source photographs, run through vite-imagetools
src/assets/fonts/      Self-hosted Newsreader + Libre Franklin (variable woff2)
src/prerender.tsx      Build-time render entry (see "Prerendering")
scripts/prerender.js   Post-build pass that injects the rendered markup
tests/                 Assertions against the built output, not the components
public/og/front.jpg    Stable-URL image for og:image / JSON-LD
public/favicon.svg     Site icon
```

Toolchain versions (Node, pnpm) are pinned in `mise.toml`. With
[mise](https://mise.jdx.dev) installed, `mise install` provisions both; the
versions there are also the source of truth if you'd rather install by hand.

```sh
pnpm install
pnpm dev          # local dev server
pnpm build        # production build → dist/index.html + dist/zh/index.html
pnpm preview      # serve the production build locally
pnpm test         # vitest suite (run after a build for the compiled-CSS checks)
```

Set `SITE_ORIGIN` for a deployable build — it absolutises `canonical`,
`hreflang`, `og:image`, the JSON-LD image, and emits `sitemap.xml`:

```sh
SITE_ORIGIN=https://example.ca pnpm build
```

Without it the build still succeeds, warns, and leaves those URLs
root-relative — link previews then ship without a photograph.

`index.html` and `zh/index.html` are real, separate static documents (a Vite
multi-page-app build), each with its own correct `<title>`, meta description,
`hreflang`, `og:locale`, and JSON-LD — this is what previously required
hand-duplicating the whole page per language. Now both entries mount the same
React component tree, and all copy is single-sourced from
`src/locales/{en,zh}.json` instead of living in two independently maintained
HTML files.

## How the two languages relate

- Locale is fixed per entry file (`index.html` boots `en`, `zh/index.html`
  boots `zh`) — there's no client-side language detection or router.
- The `EN / 中文` switcher is a real `<a href>` between `/` and `/zh/`, so it
  works without JavaScript and always lands on a fully-formed static page.
- Typography is language-tuned through CSS custom properties keyed off
  `<html lang>` (see `html[lang^="zh"]` in `src/styles/index.css`) — this
  logic lives entirely in CSS, not in React components.
- `hreflang` alternates are declared on both pages.

Prices, availability, meals, and transportation facts must stay equivalent
across the two locale files. Emphasis may differ; facts may not.

## Prerendering

`pnpm build` runs three steps: the client build, an SSR build of
`src/prerender.tsx`, then `scripts/prerender.js`, which renders both locales
with `react-dom/server` and injects the markup into each entry's
`<div id="root">`. The shipped HTML therefore carries all the copy, the
address, the phone number, and all 23 `<img>` elements before any JavaScript
runs — which is what search engines and the link-preview scrapers behind
WeChat, WhatsApp, and iMessage actually read. The client bundle hydrates that
markup rather than replacing it.

The app has no data fetching, no router, and no client-only branches, so the
prerendered markup is exactly what the client renders; a hydration mismatch
means a component started depending on something that differs between build
and browser.

## JavaScript

The lightbox (Esc / arrow keys / focus trap / focus restore) is a React hook
(`useLightbox`) ported behavior-for-behavior from the original
`assets/site.js`. Room facts, gallery images, the phone number, and the
WeChat contact panel are plain markup either way — the site has no client
data fetching or form submission.

## Before this goes live

The site currently carries every unresolved fact as a visible
`[PLACEHOLDER — …]` / `[CONFIRM — …]` marker (the `Placeholder` component in
`src/components/ui/Placeholder.tsx`). **Placeholders must not ship.** Find
them all with:

```sh
grep -n '"note"\|"photoPending"' src/locales/en.json
```

Also outstanding:

1. **WeChat ID and QR code.** Primary contact is WeChat, but no ID or QR
   image exists yet. Set the real ID by replacing the
   `placeholder.wechatId` note in `src/locales/{en,zh}.json` with real copy
   wherever it's referenced, and drop the QR image into
   `src/assets/images/` and point `SITE.wechatQrImage`
   (`src/config/site.ts`) at its filename — `Contact.tsx` then renders the
   real image instead of the pending panel automatically.
2. **Absolute URLs.** Set `SITE_ORIGIN` at build time once the domain is
   registered. Everything else is wired through it.
3. **Room photography.** Room C has no photograph; it renders a hatched
   "photograph pending" panel.
4. **Availability stamp.** The Rooms intro carries an "Availability last
   updated" date. Keep it current or remove it — a stale date is worse than
   "Contact for current availability".

`VITE_LAUNCH=1 pnpm test` turns rule 1 above into a failing test: it asserts no
`[PLACEHOLDER …]` / `[CONFIRM …]` / `[PHOTOGRAPH …]` marker renders in either
locale.

## Accessibility notes

- All text/background pairings in the palette meet WCAG AA at their sizes,
  including the hero copy over its photograph (measured per-pixel against the
  composited scrim: worst pixel 4.67:1 against a 4.5:1 requirement).
- Every photograph has descriptive alternative text; the two language files
  carry independently written alt text, not translations of each other.
- The gallery is fully keyboard operable and returns focus to the thumbnail
  that opened it.
- No autoplay, no carousels; `prefers-reduced-motion` disables smooth scroll
  and transitions.
- Room facts are never hidden behind hover or disclosure.
