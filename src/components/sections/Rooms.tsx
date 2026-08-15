import { useTranslation } from 'react-i18next'
import { ROOMS } from '../../content/rooms'
import { Placeholder } from '../ui/Placeholder'
import { RoomCard } from './RoomCard'

export function Rooms() {
  const { t } = useTranslation()

  return (
    <section id="rooms" className="section section--band">
      <div className="wrap">
        <div className="rooms-head">
          <div style={{ maxWidth: 560 }}>
            <p className="eyebrow">{t('rooms.eyebrow')}</p>
            <h2 className="h2" style={{ marginBottom: 16 }}>
              {t('rooms.h2')}
            </h2>
            <p className="body" style={{ fontSize: '15.5px', lineHeight: 1.7, margin: 0 }}>
              {t('rooms.intro')}
            </p>
          </div>
          <p className="updated-stamp">
            {t('rooms.updatedLabel')} <Placeholder>{t('placeholder.date')}</Placeholder>
          </p>
        </div>

        <div className="rooms">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        <p className="rooms-note">{t('rooms.note')}</p>
      </div>
    </section>
  )
}
