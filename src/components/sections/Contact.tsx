import { useTranslation } from 'react-i18next'
import { SITE } from '../../config/site'
import { Picture } from '../ui/Picture'
import { Placeholder } from '../ui/Placeholder'

export function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="section wrap">
      <div className="split split--top">
        <div style={{ maxWidth: 460 }}>
          <p className="eyebrow">{t('contact.eyebrow')}</p>
          <h2 className="h2" style={{ marginBottom: 22 }}>
            {t('contact.h2')}
          </h2>
          <p className="body">{t('contact.body')}</p>
        </div>

        <div className="contact-card">
          <div className="wechat-panel">
            {SITE.wechatQrImage ? (
              <Picture
                file={SITE.wechatQrImage}
                alt={t('wechat.qrAlt')}
                className="wechat-qr"
                sizes="120px"
              />
            ) : (
              <div className="wechat-qr-pending" role="img" aria-label={t('wechat.qrAlt')}>
                {t('wechat.qrPending')}
              </div>
            )}
            <div>
              <p className="wechat-id-label">{t('wechat.idLabel')}</p>
              <p className="wechat-id">
                <Placeholder>{t('placeholder.wechatId')}</Placeholder>
              </p>
              <p className="wechat-hint">{t('wechat.scanHint')}</p>
            </div>
          </div>

          <div className="phone-secondary">
            <p className="phone-note">
              {t('contact.phoneNote')} <Placeholder>{t('placeholder.contactHours')}</Placeholder>
            </p>
            <a className="phone-link" href={`tel:${SITE.phoneTel}`}>
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
