import { getPicture } from '../../content/images'

interface PictureProps {
  file: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

export function Picture({ file, alt, className, sizes = '100vw', priority = false }: PictureProps) {
  const pic = getPicture(file)
  return (
    <picture>
      <source type="image/avif" srcSet={pic.avifSrcset} sizes={sizes} />
      <source type="image/webp" srcSet={pic.webpSrcset} sizes={sizes} />
      <img
        src={pic.fallbackSrc}
        srcSet={pic.jpgSrcset}
        sizes={sizes}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  )
}
