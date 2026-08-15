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
            <h2 className="h2" style={{ marginBottom: 16 }}>
              {t('rooms.h2')}
            </h2>
            <p className="body" style={{ fontSize: '15.5px', lineHeight: 1.7, margin: 0 }}>
              {t('rooms.intro')}{' '}
              <span className="rooms-updated">
                {t('rooms.updatedLabel')} <Placeholder>{t('placeholder.date')}</Placeholder>
              </span>
            </p>
          </div>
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
