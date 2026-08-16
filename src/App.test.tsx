import { describe, expect, it, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import App from './App'
import { initI18n } from './i18n'
import { GALLERY } from './content/gallery'

const SECTION_IDS = ['top', 'overview', 'rooms', 'meals', 'transport', 'gallery', 'faq', 'contact']

describe.each([['en'], ['zh']] as const)('App (%s)', (locale) => {
  beforeAll(async () => {
    await initI18n(locale)
  })

  it('renders without throwing and includes every anchor section', () => {
    const { container } = render(<App locale={locale} />)
    for (const id of SECTION_IDS) {
      expect(container.querySelector(`#${id}`)).not.toBeNull()
    }
  })

  it('renders all 15 gallery images', () => {
    const { container } = render(<App locale={locale} />)
    const buttons = container.querySelectorAll('[data-gallery] > button')
    expect(buttons.length).toBe(15)
  })

  // i18next echoes a missing key back as its own name, so content added to
  // src/content without matching locale strings renders as `rooms.items.e.name`
  // in the page and in alt text. Real copy never takes this shape: it has
  // spaces, punctuation, or CJK.
  it('renders no untranslated i18n keys', () => {
    const { container } = render(<App locale={locale} />)
    const keyShaped = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+$/
    const text = [...container.querySelectorAll('*')].flatMap((element) =>
      [...element.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent?.trim() ?? ''),
    )
    const alts = [...container.querySelectorAll('img')].map((img) => img.alt)
    expect([...text, ...alts].filter((value) => keyShaped.test(value))).toEqual([])
  })

  // The README's "placeholders must not ship" rule, in a form CI can hold.
  // Run with VITE_LAUNCH=1 once the operational content lands.
  it.skipIf(import.meta.env.VITE_LAUNCH !== '1')('ships no unresolved placeholder markers', () => {
    const { container } = render(<App locale={locale} />)
    const markers = (container.textContent ?? '').match(
      /\[(PLACEHOLDER|CONFIRM|PHOTOGRAPH)[^\]]*\]/g,
    )
    expect(markers ?? []).toEqual([])
  })
})

// The gallery's spans are hand-ordered against a six-column grid, so a
// reordered or resized image can silently leave a hole mid-page. Replaying
// CSS grid's row-filling names the image that starts the short row.
it('gallery spans pack every six-column row flush', () => {
  const COLUMNS = 6
  const shortRows: string[] = []
  let filled = 0
  for (const image of GALLERY) {
    if (filled + image.span > COLUMNS) {
      shortRows.push(image.key)
      filled = 0
    }
    filled = (filled + image.span) % COLUMNS
  }
  expect({ shortRows, trailing: filled }).toEqual({ shortRows: [], trailing: 0 })
})
