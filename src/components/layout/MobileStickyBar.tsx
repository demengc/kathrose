import { useTranslation } from 'react-i18next'
import { SITE } from '../../config/site'

export function MobileStickyBar() {
  const { t } = useTranslation()
  return (
    <div className="mobile-bar">
      <a className="btn btn--dark" href="#contact">
        {t('nav.contactCta')}
      </a>
      <a className="btn btn--outline" href={`tel:${SITE.phoneTel}`}>
        {t('phone.label')}
      </a>
    </div>
  )
}
