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
          <div className="contact-method contact-method--primary">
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
              <p className="contact-label">{t('wechat.label')}</p>
              <p className="contact-value">
                <Placeholder>{t('placeholder.wechatId')}</Placeholder>
              </p>
              <p className="contact-note">{t('wechat.scanHint')}</p>
            </div>
          </div>

          <div className="contact-pair">
            <div className="contact-method">
              <p className="contact-label">{t('phone.label')}</p>
              <p className="contact-value">
                <a className="contact-link" href={`tel:${SITE.phoneTel}`}>
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="contact-note">
                {t('phone.note')} <Placeholder>{t('placeholder.contactHours')}</Placeholder>
              </p>
            </div>

            <div className="contact-method">
              <p className="contact-label">{t('email.label')}</p>
              <p className="contact-value contact-value--email">
                <a className="contact-link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </p>
              <p className="contact-note">{t('email.note')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
