import { useTranslation } from 'react-i18next'
import { SITE } from '../../config/site'
import { Placeholder } from '../ui/Placeholder'

const DATALIST_KEYS = [
  'routes',
  'morningPickup',
  'afternoonReturn',
  'days',
  'cost',
  'transit',
  'capacity',
] as const

export function Transport() {
  const { t } = useTranslation()

  return (
    <section id="transport" className="section section--dark">
      <div className="wrap split split--narrow split--top">
        <div className="measure">
          <h2 className="h2">{t('transport.h2')}</h2>
          <p className="body" style={{ marginBottom: 30 }}>
            {t('transport.body')}
          </p>
          <address>
            {t('transport.addressLine1')}
            <br />
            {t('transport.addressLine2')}
          </address>
          <div className="btn-row">
            <a
              className="btn btn--outline-on-dark"
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener"
            >
              {t('transport.openMaps')}
            </a>
            <a className="btn btn--on-dark" href="#contact">
              {t('wechat.cta')}
            </a>
            <a className="btn btn--outline-on-dark" href={`tel:${SITE.phoneTel}`}>
              {t('transport.callAboutRoutes')}
            </a>
          </div>
        </div>
        <dl className="datalist">
          {DATALIST_KEYS.map((key) => {
            const note = t(`transport.datalist.${key}.note`, { defaultValue: '' })
            return (
              <div key={key}>
                <dt>{t(`transport.datalist.${key}.label`)}</dt>
                <dd>
                  <Placeholder>{note || undefined}</Placeholder>
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
