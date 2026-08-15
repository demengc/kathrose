import { useTranslation } from 'react-i18next'
import { Placeholder } from '../ui/Placeholder'

const ITEM_KEYS = [
  'host',
  'quietHours',
  'visitors',
  'parentComm',
  'emergencies',
  'houseRules',
] as const

export function Support() {
  const { t } = useTranslation()

  return (
    <section className="section section--support wrap" aria-labelledby="support-heading">
      <div style={{ maxWidth: 620, marginBottom: 40 }}>
        <p className="eyebrow">{t('support.eyebrow')}</p>
        <h2 className="h2" id="support-heading" style={{ marginBottom: 0 }}>
          {t('support.heading')}
        </h2>
      </div>
      <div className="support-grid">
        {ITEM_KEYS.map((key) => {
          const body = t(`support.items.${key}.body`, { defaultValue: '' })
          const note = t(`support.items.${key}.note`, { defaultValue: '' })
          return (
            <div key={key}>
              <h3>{t(`support.items.${key}.title`)}</h3>
              <p>
                {body}
                {note ? (
                  <>
                    {body ? ' ' : null}
                    <Placeholder>{note}</Placeholder>
                  </>
                ) : null}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
