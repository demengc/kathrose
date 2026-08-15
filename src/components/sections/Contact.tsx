import { useTranslation } from 'react-i18next'
import type { Locale } from '../../i18n'
import { SITE } from '../../config/site'
import { Placeholder } from '../ui/Placeholder'
import { InquiryForm } from './InquiryForm'

interface ContactProps {
  locale: Locale
}

export function Contact({ locale }: ContactProps) {
  const { t } = useTranslation()

  return (
    <section id="contact" className="section wrap">
      <div className="split split--form">
        <div style={{ maxWidth: 460 }}>
          <p className="eyebrow">{t('contact.eyebrow')}</p>
          <h2 className="h2" style={{ marginBottom: 22 }}>
            {t('contact.h2')}
          </h2>
          <p className="body" style={{ marginBottom: 26 }}>
            {t('contact.body')}
          </p>
          <a className="phone-link" href={`tel:${SITE.phoneTel}`}>
            {SITE.phoneDisplay}
          </a>
          <p className="phone-note">
            {t('contact.phoneNote')} <Placeholder>{t('placeholder.contactHours')}</Placeholder>
          </p>
        </div>

        <InquiryForm locale={locale} />
      </div>
    </section>
  )
}
