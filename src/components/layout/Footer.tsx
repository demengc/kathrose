import { useTranslation } from 'react-i18next'
import { SITE } from '../../config/site'
import { Placeholder } from '../ui/Placeholder'

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <p className="footer-name">{SITE.name}</p>
          <address>
            {SITE.address.street}, {SITE.address.locality}, {SITE.address.region}{' '}
            {SITE.address.postalCode}
            <br />
            {t('wechat.label')}: <Placeholder>{t('placeholder.wechatId')}</Placeholder>
            <br />
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </address>
        </div>
        <div className="footer-meta">
          <Placeholder>{t('placeholder.umbrellaBrandDomain')}</Placeholder>
          <br />
          <Placeholder>{t('placeholder.accommodationTerms')}</Placeholder>
          <br />
          <Placeholder>{t('placeholder.privacyPolicy')}</Placeholder>
        </div>
      </div>
    </footer>
  )
}
