import { useTranslation } from 'react-i18next'
import { Picture } from '../ui/Picture'
import { Placeholder } from '../ui/Placeholder'

const DATALIST_KEYS = [
  'perDay',
  'weekday',
  'weekend',
  'cuisine',
  'dietary',
  'kitchenAccess',
] as const

export function Meals() {
  const { t } = useTranslation()

  return (
    <section id="meals" className="section section--meals wrap">
      <div className="split split--top">
        <div className="photo-stack">
          <Picture
            file="kitchen.jpg"
            alt={t('meals.imageAlts.kitchen')}
            className="h-340"
            sizes="50vw"
          />
          <div className="photo-pair">
            <Picture
              file="dining-room.jpg"
              alt={t('meals.imageAlts.diningRoom')}
              className="h-190"
              sizes="25vw"
            />
            <Picture
              file="back-patio.jpg"
              alt={t('meals.imageAlts.backPatio')}
              className="h-190"
              sizes="25vw"
            />
          </div>
        </div>
        <div className="measure">
          <p className="eyebrow">{t('meals.eyebrow')}</p>
          <h2 className="h2">{t('meals.h2')}</h2>
          <p className="body" style={{ marginBottom: 28 }}>
            {t('meals.body')}
          </p>
          <dl className="datalist">
            {DATALIST_KEYS.map((key) => {
              const note = t(`meals.datalist.${key}.note`, { defaultValue: '' })
              return (
                <div key={key}>
                  <dt>{t(`meals.datalist.${key}.label`)}</dt>
                  <dd>
                    <Placeholder>{note || undefined}</Placeholder>
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </section>
  )
}
