import { useTranslation } from 'react-i18next'
import { GALLERY } from '../../content/gallery'
import { getLightboxSrc } from '../../content/images'
import { useLightbox } from '../../hooks/useLightbox'
import { Lightbox } from '../ui/Lightbox'
import { Picture } from '../ui/Picture'

export function Gallery() {
  const { t } = useTranslation()

  const slides = GALLERY.map((image) => ({
    src: getLightboxSrc(image.file),
    alt: t(`gallery.alts.${image.key}`),
  }))

  const lightbox = useLightbox(slides)

  return (
    <section id="gallery" className="section wrap">
      <div style={{ maxWidth: 560, marginBottom: 44 }}>
        <p className="eyebrow">{t('gallery.eyebrow')}</p>
        <h2 className="h2" style={{ marginBottom: 14 }}>
          {t('gallery.h2')}
        </h2>
        <p className="body" style={{ fontSize: '15.5px', lineHeight: 1.7, margin: 0 }}>
          {t('gallery.intro')}
        </p>
      </div>

      <div className="gallery" data-gallery>
        {GALLERY.map((image, i) => (
          <button
            key={image.key}
            type="button"
            className={`span-${image.span} gh-${image.height}`}
            onClick={() => lightbox.open(i)}
          >
            <Picture
              file={image.file}
              alt={t(`gallery.alts.${image.key}`)}
              sizes="(min-width: 900px) 33vw, 50vw"
            />
          </button>
        ))}
      </div>

      <Lightbox
        isOpen={lightbox.isOpen}
        slide={lightbox.slide}
        index={lightbox.index}
        total={slides.length}
        onClose={lightbox.close}
        onPrev={lightbox.prev}
        onNext={lightbox.next}
        closeBtnRef={lightbox.closeBtnRef}
        dialogRef={lightbox.dialogRef}
      />
    </section>
  )
}
