import { useTranslation } from 'react-i18next'
import type { Locale } from '../../i18n'
import { SITE } from '../../config/site'
import { Placeholder } from '../ui/Placeholder'

const ALT_PATH: Record<Locale, string> = { en: '/zh/', zh: '/' }

interface HeaderProps {
  locale: Locale
}

export function Header({ locale }: HeaderProps) {
  const { t } = useTranslation()
  const sections = ['overview', 'rooms', 'meals', 'transport', 'gallery', 'faq'] as const

  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="#top">
          <span className="brand-name">{SITE.name}</span>
          <span className="brand-sub">
            <Placeholder>{t('placeholder.umbrellaBrand')}</Placeholder>
          </span>
        </a>

        <nav className="nav" aria-label={t('nav.sectionsLabel')}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`}>
              {t(`nav.${id}`)}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang" role="group" aria-label={t('nav.languageLabel')}>
            {locale === 'en' ? (
              <>
                <span aria-current="true" lang="en">
                  EN
                </span>
                <a href={ALT_PATH.en} lang="zh-Hans" hrefLang="zh-Hans">
                  中文
                </a>
              </>
            ) : (
              <>
                <a href={ALT_PATH.zh} lang="en" hrefLang="en">
                  EN
                </a>
                <span aria-current="true" lang="zh-Hans">
                  中文
                </span>
              </>
            )}
          </div>
          <a className="btn-wechat" href="#contact">
            {t('wechat.label')}
          </a>
          <a className="btn-phone" href={`tel:${SITE.phoneTel}`}>
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  )
}
