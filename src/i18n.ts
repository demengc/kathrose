import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import zh from './locales/zh.json'

export type Locale = 'en' | 'zh'

/**
 * Locale is fixed by which entry HTML loaded (index.html vs zh/index.html),
 * not detected at runtime — the language switcher is a real navigation
 * between `/` and `/zh/`, so there's no need for i18next-browser-detector.
 */
export function initI18n(locale: Locale) {
  return i18next.use(initReactI18next).init({
    lng: locale,
    fallbackLng: 'en',
    resources: {
      en: { translation: en },
      zh: { translation: zh },
    },
    interpolation: { escapeValue: false },
    returnObjects: true,
  })
}
