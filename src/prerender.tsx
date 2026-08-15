import { renderToString } from 'react-dom/server'
import i18next from 'i18next'
import App from './App'
import { initI18n, type Locale } from './i18n'

/**
 * Renders one locale's page body to static HTML at build time. The app has no
 * data fetching, no router, and no client-only branches, so the markup here is
 * exactly what the client would produce — see scripts/prerender.js, which
 * injects it into each built entry so the page has real content before the
 * bundle runs (search engines and link-preview scrapers do not execute JS).
 */
let started = false

export async function render(locale: Locale): Promise<string> {
  if (!started) {
    await initI18n(locale)
    started = true
  } else {
    await i18next.changeLanguage(locale)
  }
  return renderToString(<App locale={locale} />)
}
