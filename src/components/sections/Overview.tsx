import { useTranslation } from 'react-i18next'
import { Picture } from '../ui/Picture'

export function Overview() {
  const { t } = useTranslation()
  const body = t('overview.body', { returnObjects: true }) as string[]

  return (
    <section id="overview" className="section section--overview wrap">
      <div className="split">
        <div>
          <div className="measure">
            <h2 className="h2">{t('overview.h2')}</h2>
            {body.map((paragraph, i) => (
              <p className="body" key={i}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="photo-pair">
          <Picture
            file="living-entry.jpg"
            alt={t('overview.imageAlts.livingEntry')}
            className="span-2 ph-300"
            sizes="(min-width: 700px) 50vw, 100vw"
          />
          <Picture
            file="backyard.jpg"
            alt={t('overview.imageAlts.backyard')}
            className="ph-200"
            sizes="(min-width: 700px) 25vw, 50vw"
          />
          <Picture
            file="living-room.jpg"
            alt={t('overview.imageAlts.livingRoom')}
            className="ph-200"
            sizes="(min-width: 700px) 25vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}
