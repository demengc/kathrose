import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import type { RoomContent } from '../../content/rooms'
import { Picture } from '../ui/Picture'
import { Placeholder } from '../ui/Placeholder'

interface RoomCardProps {
  room: RoomContent
}

export function RoomCard({ room }: RoomCardProps) {
  const { t } = useTranslation()
  const base = `rooms.items.${room.id}`

  return (
    <article className="room">
      {room.image ? (
        <Picture
          file={room.image}
          alt={t(`${base}.imageAlt`)}
          sizes="(min-width: 700px) 33vw, 100vw"
        />
      ) : (
        <div className="room-photo-pending">{t(`${base}.photoPending`)}</div>
      )}
      <div className="room-body">
        <div className="room-head">
          <h3>{t(`${base}.name`)}</h3>
          <span className="status">{t('rooms.statusContact')}</span>
        </div>
        <dl className="spec">
          {room.specs.map((spec) => {
            const specBase = `${base}.specs.${spec.key}`
            const label = t(`${specBase}.label`)
            if (spec.type === 'text') {
              return (
                <Fragment key={spec.key}>
                  <dt>{label}</dt>
                  <dd>{t(`${specBase}.value`)}</dd>
                </Fragment>
              )
            }
            const note = t(`${specBase}.note`, { defaultValue: '' })
            if (spec.type === 'mixed') {
              return (
                <Fragment key={spec.key}>
                  <dt>{label}</dt>
                  <dd>
                    {t(`${specBase}.value`)}{' '}
                    <Placeholder kind={spec.kind}>{note || undefined}</Placeholder>
                  </dd>
                </Fragment>
              )
            }
            return (
              <Fragment key={spec.key}>
                <dt>{label}</dt>
                <dd>
                  <Placeholder kind={spec.kind}>{note || undefined}</Placeholder>
                </dd>
              </Fragment>
            )
          })}
        </dl>
        <a className="btn btn--outline" href="#contact">
          {t(`${base}.cta`)}
        </a>
      </div>
    </article>
  )
}
