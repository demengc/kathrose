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
          <div className="strip-grid">
            {STRIP_KEYS.map((key) => (
              <div className="strip-item" key={key}>
                <h2>{t(`hero.strip.${key}.title`)}</h2>
                <p>{t(`hero.strip.${key}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
