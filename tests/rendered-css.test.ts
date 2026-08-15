import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * jsdom applies no stylesheet, so component tests cannot see a missing or
 * shadowed rule. These assertions run against the compiled CSS instead: they
 * are what would have caught the lightbox rules dropped in the Tailwind port,
 * and the `.h-300` class Tailwind silently outranked with its own utility.
 *
 * Requires a build: `pnpm build && pnpm test`.
 */
const root = resolve(import.meta.dirname, '..')
const distAssets = resolve(root, 'dist/assets')

function builtCss(): string | null {
  if (!existsSync(distAssets)) return null
  const files = readdirSync(distAssets).filter((f) => f.endsWith('.css'))
  if (files.length === 0) return null
  return files.map((f) => readFileSync(resolve(distAssets, f), 'utf-8')).join('\n')
}

/** Body of one top-level `@layer <name>{…}` block, brace-matched. */
function layer(css: string, name: string): string {
  const start = css.match(new RegExp(`@layer ${name}\\{`))
  if (!start?.index) return ''
  let i = start.index + start[0].length
  let depth = 1
  while (depth > 0 && i < css.length) {
    if (css[i] === '{') depth++
    else if (css[i] === '}') depth--
    i++
  }
  return css.slice(start.index + start[0].length, i - 1)
}

/**
 * Class names a layer actually styles: the subject (right-most compound) of
 * each selector. Ancestors and arbitrary variants such as
 * `.section--dark .[.section--dark_&]:text-accent-light` only reference a
 * class, they do not define a rule for it.
 */
function classNames(css: string): Set<string> {
  const names = new Set<string>()
  for (const [, selectorList] of css.matchAll(/([^{}]+)\{[^{}]*\}/g)) {
    for (const selector of selectorList.split(',')) {
      const subject =
        selector
          .trim()
          .split(/[\s>+~]+/)
          .pop() ?? ''
      if (subject.startsWith('@')) continue
      for (const [, name] of subject.replace(/\\./g, '').matchAll(/\.([a-zA-Z][\w-]*)/g)) {
        names.add(name)
      }
    }
  }
  return names
}

const css = builtCss()

describe.skipIf(css === null)('compiled stylesheet', () => {
  /** Component classes whose absence would break layout, not just polish. */
  const REQUIRED = [
    'lightbox-bar',
    'lightbox-stage',
    'lightbox-caption',
    'photo-pair',
    'photo-stack',
    'hero-scrim',
    'strip-title',
    'rooms-updated',
    'support-grid',
    'ph-300',
    'ph-340',
    'ph-200',
    'ph-190',
  ]

  it('contains every structural component class the components use', () => {
    const defined = classNames(layer(css!, 'components'))
    expect(REQUIRED.filter((name) => !defined.has(name))).toEqual([])
  })

  it('has no component class that Tailwind also generates as a utility', () => {
    // `@layer utilities` comes after `components`, so any name in both is a
    // component rule that never applies — how .h-300 became 1200px tall.
    const shadowed = [...classNames(layer(css!, 'components'))].filter((name) =>
      classNames(layer(css!, 'utilities')).has(name),
    )
    expect(shadowed).toEqual([])
  })
})
