# Kathrose House — website

Static bilingual marketing site for the supervised student residence at
25 Kathrose Drive, North York. Built from the Claude Design prototype
(`Kathrose House.dc.html`) against the strategy in [PLAN.md](PLAN.md).

## Structure

```
index.html        English route  (/)
zh/index.html     Simplified Chinese route  (/zh/)
assets/site.css   Single stylesheet for both routes
assets/site.js    Gallery lightbox + inquiry form (progressive enhancement)
media/            Property photographs
```

No build step and no dependencies. Open `index.html`, or serve the directory:

```sh
python3 -m http.server 8000
```

## How the two languages relate

The design prototype toggled languages with client-side state. The plan calls
for separate routes (§7), so each language is its own document:

- Typography is language-tuned through custom properties keyed off
  `<html lang>` — `--body`, `--lh`, `--display-font`, heading sizes. One
  stylesheet, no duplicated layout.
- The `EN / 中文` switcher is a real link, so it works without JavaScript.
- `hreflang` alternates are declared on both pages.

Prices, availability, meals, and transportation facts must stay equivalent
across the two files. Emphasis may differ; facts may not.

## JavaScript is optional

Everything readable works with scripts disabled: room facts are plain text,
gallery images are real `<img>` elements, the phone number is a `tel:` link.
`assets/site.js` only adds the lightbox (Esc / arrow keys / focus trap /
focus restore) and the inquiry-form confirmation.

## Before this goes live

The site currently carries every unresolved fact from PLAN.md §2 as a visible
`[PLACEHOLDER — …]` marker, styled with the `.tbc` class and paired with an
HTML comment. **Placeholders must not ship.** Find them all with:

```sh
grep -rn "PLACEHOLDER\|CONFIRM\|TODO" index.html zh/index.html assets/
```

Also outstanding:

1. **Inquiry endpoint.** No form backend is connected. On submit the form
   currently hands the visitor a prefilled `sms:` message rather than
   pretending the details were sent. Once an endpoint exists, set `action`
   and `method` on the form and drop the fallback in `assets/site.js`.
2. **Absolute URLs.** `canonical`, `hreflang`, and `og:image` use relative
   paths until the domain is registered (PLAN.md §3).
3. **Room photography.** Room C has no photograph; it renders a hatched
   "photograph pending" panel. See the shot list in PLAN.md §8.
4. **Availability stamp.** The Rooms section shows an "Availability last
   updated" date. Keep it current or remove it — a stale date is worse than
   "Contact for current availability" (PLAN.md §11).
5. **Image weights.** The originals are 130–430 KB JPEGs served at full size.
   Generate responsive AVIF/WebP variants with `srcset` before launch
   (PLAN.md §10).

## Accessibility notes

- All text/background pairings in the palette meet WCAG AA at their sizes.
- Every photograph has descriptive alternative text; the two language files
  carry independently written alt text, not translations of each other.
- The gallery is fully keyboard operable and returns focus to the thumbnail
  that opened it.
- No autoplay, no carousels; `prefers-reduced-motion` disables smooth scroll
  and transitions.
- Room facts are never hidden behind hover or disclosure.
