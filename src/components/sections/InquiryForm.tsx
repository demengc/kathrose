import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import type { Locale } from '../../i18n'
import { SITE } from '../../config/site'
import { useInquiryForm } from '../../hooks/useInquiryForm'
import { Placeholder } from '../ui/Placeholder'

const ROOM_OPTION_KEYS = ['none', 'a', 'b', 'c', 'd'] as const

interface InquiryFormProps {
  locale: Locale
}

export function InquiryForm({ locale }: InquiryFormProps) {
  const { t } = useTranslation()
  const formRef = useRef<HTMLFormElement>(null)
  const { sent, smsHref, onSubmit, reset, sentRef } = useInquiryForm(formRef)

  const replyLanguages: { value: 'English' | '中文' }[] =
    locale === 'en'
      ? [{ value: 'English' }, { value: '中文' }]
      : [{ value: '中文' }, { value: 'English' }]

  return (
    <div className="form-shell">
      <form className="form" data-inquiry-form hidden={sent} ref={formRef} onSubmit={onSubmit}>
        <div className="row2">
          <label>
            {t('contact.form.fields.student')}
            <input type="text" name="student" autoComplete="off" required />
          </label>
          <label>
            {t('contact.form.fields.age')}
            <input type="text" name="age" autoComplete="off" />
          </label>
        </div>
        <label>
          {t('contact.form.fields.school')}
          <input type="text" name="school" autoComplete="off" />
        </label>
        <div className="row2">
          <label>
            {t('contact.form.fields.movein')}
            <input type="date" name="movein" />
          </label>
          <label>
            {t('contact.form.fields.room')}
            <select name="room">
              {ROOM_OPTION_KEYS.map((key) => (
                <option key={key}>{t(`contact.form.roomOptions.${key}`)}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="row2">
          <label>
            {t('contact.form.fields.contact')}
            <input type="text" name="contact" autoComplete="name" required />
          </label>
          <label>
            {t('contact.form.fields.reach')}
            <input type="text" name="reach" autoComplete="tel" required />
          </label>
        </div>
        <label>
          {t('contact.form.fields.needs')}
          <input type="text" name="needs" autoComplete="off" />
        </label>
        <label>
          {t('contact.form.fields.message')}
          <textarea name="message" rows={3} />
        </label>
        <div className="radio-row" role="radiogroup" aria-labelledby="reply-lang-label">
          <span id="reply-lang-label">{t('contact.form.replyLanguage.label')}</span>
          {replyLanguages.map(({ value }, i) => (
            <label key={value}>
              <input
                type="radio"
                name="lang"
                value={value}
                data-label={t('contact.form.replyLanguage.dataLabel')}
                defaultChecked={i === 0}
              />{' '}
              {value}
            </label>
          ))}
        </div>
        <button className="btn btn--dark" type="submit">
          {t('contact.form.submit')}
        </button>
        <p className="form-privacy">
          {t('contact.form.privacyBody')}{' '}
          <Placeholder>{t('placeholder.privacyStatement')}</Placeholder>
        </p>
      </form>

      <div data-inquiry-sent hidden={!sent} ref={sentRef} tabIndex={-1}>
        <div className="form-sent">
          <h3>{t('contact.sent.heading')}</h3>
          <p>
            {t('contact.sent.bodyBeforePhone')}{' '}
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            {t('contact.sent.bodyAfterPhone')}{' '}
            <Placeholder>{t('placeholder.responseTime')}</Placeholder>
            {t('contact.sent.bodyAfterResponseTime')}
          </p>
          <div className="btn-row">
            <a className="btn btn--dark" data-sms href={smsHref || `sms:${SITE.phoneSms}`}>
              {t('contact.sent.sendSms')}
            </a>
            <button className="btn btn--outline" type="button" onClick={reset}>
              {t('contact.sent.edit')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
