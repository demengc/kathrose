import { useTranslation } from 'react-i18next'
import { SITE } from '../../config/site'
import { Placeholder } from '../ui/Placeholder'

const NOTED_KEYS = [
  'who',
  'roomsPrivate',
  'priceIncludes',
  'schools',
  'dietary',
  'parentStay',
  'minStay',
] as const

export function Faq() {
  const { t } = useTranslation()

  return (
    <section id="faq" className="section section--band">
      <div className="wrap faq-shell">
        <h2 className="h2" style={{ marginBottom: 40 }}>
          {t('faq.heading')}
        </h2>
        <div className="faq">
          {NOTED_KEYS.map((key) => {
            const body = t(`faq.items.${key}.body`, { defaultValue: '' })
            const note = t(`faq.items.${key}.note`, { defaultValue: '' })
            return (
              <details key={key}>
                <summary>{t(`faq.items.${key}.question`)}</summary>
                <p>
                  {body}
                  {note ? (
                    <>
                      {body ? ' ' : null}
                      <Placeholder>{note}</Placeholder>
                    </>
                  ) : null}
                </p>
              </details>
            )
          })}
          <details>
            <summary>{t('faq.items.availability.question')}</summary>
            <p>
              {t('faq.items.availability.bodyBeforeWeChat')}{' '}
              <Placeholder>{t('placeholder.wechatId')}</Placeholder>
              {t('faq.items.availability.bodyBetween')}{' '}
              <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
              {t('faq.items.availability.bodyAfterPhone')}
            </p>
          </details>
        </div>
      </div>
    </section>
  )
}
