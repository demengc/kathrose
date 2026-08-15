import { useTranslation } from 'react-i18next'
import { SITE } from '../../config/site'

export function MobileStickyBar() {
  const { t } = useTranslation()
  return (
    <div className="mobile-bar">
      <a className="btn btn--outline" href={`tel:${SITE.phoneTel}`}>
        {t('nav.mobileCall')}
      </a>
      <a className="btn btn--dark" href="#contact">
        {t('hero.ctaAvailability')}
      </a>
    </div>
  )
}
