# Kathrose House — website

Bilingual marketing site for the supervised student residence at
25 Kathrose Drive, North York, built with React + Vite + TypeScript +
Tailwind CSS + react-i18next, against the strategy in [PLAN.md](PLAN.md).

## Structure

```
index.html            EN entry — static <head>, mounts the React app
zh/index.html          ZH entry — static <head>, mounts the same React app
src/locales/en.json    All English copy, keyed by section
src/locales/zh.json    All Chinese copy, keyed by section
src/components/        Layout shell + one component per page section
src/content/           Non-translatable structure (room order, image list)
src/hooks/             useLightbox, useInquiryForm (ported from the old vanilla JS)
src/assets/images/     Source photographs, run through vite-imagetools
public/og/front.jpg    Stable-URL image for og:image / JSON-LD
```

Requires Node.js. Install once, then:

```sh
npm install
npm run dev       # local dev server
npm run build     # production build → dist/index.html + dist/zh/index.html
npm run preview   # serve the production build locally
npm test          # vitest smoke suite
```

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

## JavaScript

The lightbox (Esc / arrow keys / focus trap / focus restore) and the
inquiry-form-to-SMS fallback are React hooks (`useLightbox`,
`useInquiryForm`) ported behavior-for-behavior from the original
`assets/site.js`. Room facts, gallery images, and the phone number are plain
markup either way.

## Before this goes live

The site currently carries every unresolved fact from PLAN.md §2 as a visible
`[PLACEHOLDER — …]` / `[CONFIRM — …]` marker (the `Placeholder` component in
`src/components/ui/Placeholder.tsx`). **Placeholders must not ship.** Find
them all with:

```sh
grep -n '"note"\|"photoPending"' src/locales/en.json
```

Also outstanding:

1. **Inquiry endpoint.** No form backend is connected. On submit the form
   currently hands the visitor a prefilled `sms:` message rather than
   pretending the details were sent (`src/hooks/useInquiryForm.ts`). Once an
   endpoint exists, wire a real submit handler and drop the SMS fallback.
2. **Absolute URLs.** `canonical`, `hreflang`, and `og:image` use relative
   paths until the domain is registered (PLAN.md §3).
3. **Room photography.** Room C has no photograph; it renders a hatched
   "photograph pending" panel. See the shot list in PLAN.md §8.
4. **Availability stamp.** The Rooms section shows an "Availability last
   updated" date. Keep it current or remove it — a stale date is worse than
   "Contact for current availability" (PLAN.md §11).

## Accessibility notes

- All text/background pairings in the palette meet WCAG AA at their sizes.
- Every photograph has descriptive alternative text; the two language files
  carry independently written alt text, not translations of each other.
- The gallery is fully keyboard operable and returns focus to the thumbnail
  that opened it.
- No autoplay, no carousels; `prefers-reduced-motion` disables smooth scroll
  and transitions.
- Room facts are never hidden behind hover or disclosure.
