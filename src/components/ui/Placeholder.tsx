import type { ReactNode } from 'react'

interface PlaceholderProps {
  kind?: 'placeholder' | 'confirm'
  children?: ReactNode
}

/**
 * Bracket-tagged note for unresolved business facts (pricing, availability,
 * hours, etc). The label word stays English in both locales — it is an ops
 * convention, not translated content — while `children` carries the
 * localized note.
 */
export function Placeholder({ kind = 'placeholder', children }: PlaceholderProps) {
  const label = kind === 'confirm' ? 'CONFIRM' : 'PLACEHOLDER'
  return (
    <span className="font-mono text-[11px] text-accent [.section--dark_&]:text-accent-light">
      [{label}
      {children ? <> — {children}</> : null}]
    </span>
  )
}
