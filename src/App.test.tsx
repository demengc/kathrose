import { describe, expect, it, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import App from './App'
import { initI18n } from './i18n'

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

  it('renders all 13 gallery images', () => {
    const { container } = render(<App locale={locale} />)
    const buttons = container.querySelectorAll('[data-gallery] > button')
    expect(buttons.length).toBe(13)
  })
})
