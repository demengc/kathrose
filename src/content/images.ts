const avifModules = import.meta.glob<string>('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '480;800;1200;1920', format: 'avif', as: 'srcset' },
})
const webpModules = import.meta.glob<string>('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '480;800;1200;1920', format: 'webp', as: 'srcset' },
})
const jpgSrcsetModules = import.meta.glob<string>('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '480;800;1200;1920', as: 'srcset' },
})
const fallbackModules = import.meta.glob<string>('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '1200' },
})
const largeModules = import.meta.glob<string>('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
  query: { w: '1920' },
})

function keyOf(path: string): string {
  return path
    .split('/')
    .pop()!
    .replace(/\.jpg$/, '')
}

function indexBy(modules: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [path, value] of Object.entries(modules)) out[keyOf(path)] = value
  return out
}

const avif = indexBy(avifModules)
const webp = indexBy(webpModules)
const jpgSrcset = indexBy(jpgSrcsetModules)
const fallbackSrc = indexBy(fallbackModules)
const largeSrc = indexBy(largeModules)

export interface PictureData {
  avifSrcset: string
  webpSrcset: string
  jpgSrcset: string
  fallbackSrc: string
}

export function getPicture(file: string): PictureData {
  const name = file.replace(/\.jpg$/, '')
  const data = {
    avifSrcset: avif[name],
    webpSrcset: webp[name],
    jpgSrcset: jpgSrcset[name],
    fallbackSrc: fallbackSrc[name],
  }
  if (!data.fallbackSrc) throw new Error(`Missing image asset: ${file}`)
  return data
}

export function getLightboxSrc(file: string): string {
  const name = file.replace(/\.jpg$/, '')
  const src = largeSrc[name]
  if (!src) throw new Error(`Missing image asset: ${file}`)
  return src
}
