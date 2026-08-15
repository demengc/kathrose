import { useTranslation } from 'react-i18next'
import { Placeholder } from '../ui/Placeholder'

const ITEM_KEYS = ['host', 'meals', 'rooms', 'transport', 'shared', 'utilities'] as const

export function Included() {
  const { t } = useTranslation()

  return (
    <section className="section section--included wrap" aria-labelledby="included-heading">
      <h2 className="h3" id="included-heading">
        {t('included.heading')}
      </h2>
      <div className="rule-grid">
        {ITEM_KEYS.map((key) => {
          const body = t(`included.items.${key}.body`, { defaultValue: '' })
          const note = t(`included.items.${key}.note`, { defaultValue: '' })
          return (
            <div key={key}>
              <h3>{t(`included.items.${key}.title`)}</h3>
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
