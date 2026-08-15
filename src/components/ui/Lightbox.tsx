import type { RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import type { LightboxSlide } from '../../hooks/useLightbox'

interface LightboxProps {
  isOpen: boolean
  slide: LightboxSlide | null
  index: number
  total: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  closeBtnRef: RefObject<HTMLButtonElement | null>
  dialogRef: RefObject<HTMLDivElement | null>
}

export function Lightbox({
  isOpen,
  slide,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  closeBtnRef,
  dialogRef,
}: LightboxProps) {
  const { t } = useTranslation()

  return (
    <div
      className="lightbox fixed inset-0 z-[80] flex flex-col bg-[rgba(20,17,14,0.94)]"
      data-lightbox
      hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label={t('gallery.lightboxLabel')}
      ref={dialogRef}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="lightbox-bar">
        <span>
          {index + 1} / {total}
        </span>
        <button
          className="lb-btn"
          type="button"
          onClick={onClose}
          aria-label={t('gallery.lightbox.close')}
          ref={closeBtnRef}
        >
          {t('gallery.lightbox.close')} ✕
        </button>
      </div>
      <div className="lightbox-stage">
        <button
          className="lb-btn lb-nav"
          type="button"
          onClick={onPrev}
          aria-label={t('gallery.lightbox.prev')}
        >
          ‹
        </button>
        {slide ? <img src={slide.src} alt={slide.alt} /> : null}
        <button
          className="lb-btn lb-nav"
          type="button"
          onClick={onNext}
          aria-label={t('gallery.lightbox.next')}
        >
          ›
        </button>
      </div>
      <p className="lightbox-caption">{slide?.alt}</p>
    </div>
  )
}
