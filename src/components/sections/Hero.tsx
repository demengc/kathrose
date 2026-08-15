import { useTranslation } from 'react-i18next'
import { Picture } from '../ui/Picture'

const STRIP_KEYS = ['furnished', 'meals', 'host', 'transport'] as const

export function Hero() {
  const { t } = useTranslation()

  return (
    <section id="top">
      <div className="hero-media">
        <Picture file="dining-view.jpg" alt={t('hero.imageAlt')} priority sizes="100vw" />
        <div className="hero-scrim" />
        <div className="hero-overlay">
          <div className="wrap" style={{ width: '100%' }}>
            <div className="hero-copy">
              <p className="eyebrow">{t('hero.eyebrow')}</p>
              <h1 className="h1">{t('hero.h1')}</h1>
              <p className="lede">{t('hero.lede')}</p>
              <div className="btn-row">
                <a className="btn btn--light" href="#contact">
                  {t('hero.ctaAvailability')}
                </a>
                <a className="btn btn--ghost" href="#gallery">
                  {t('hero.ctaExplore')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="strip">
        <div className="wrap">
          {/* Labels on a summary strip, not page sections — headings here would
              put four entries in the heading list between the H1 and Overview. */}
          <ul className="strip-grid" aria-label={t('hero.stripLabel')}>
            {STRIP_KEYS.map((key) => (
              <li className="strip-item" key={key}>
                <p className="strip-title">{t(`hero.strip.${key}.title`)}</p>
                <p>{t(`hero.strip.${key}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
