import { useCallback, useEffect, useRef, useState } from 'react'

export interface LightboxSlide {
  src: string
  alt: string
}

/**
 * Ports the vanilla-JS lightbox from assets/site.js: focus trap between the
 * dialog's buttons, Escape/Arrow-key navigation, scroll lock while open, and
 * focus restored to the trigger on close.
 */
export function useLightbox(slides: LightboxSlide[]) {
  const [index, setIndex] = useState(-1)
  const lastFocused = useRef<HTMLElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)

  const isOpen = index !== -1

  const show = useCallback(
    (i: number) =>
      setIndex((current) =>
        current === -1 ? current : ((i % slides.length) + slides.length) % slides.length,
      ),
    [slides.length],
  )

  const open = useCallback(
    (i: number) => {
      lastFocused.current = document.activeElement as HTMLElement | null
      setIndex(((i % slides.length) + slides.length) % slides.length)
    },
    [slides.length],
  )

  const close = useCallback(() => setIndex(-1), [])
  const next = useCallback(
    () => setIndex((current) => (current + 1) % slides.length),
    [slides.length],
  )
  const prev = useCallback(
    () => setIndex((current) => (current - 1 + slides.length) % slides.length),
    [slides.length],
  )

  useEffect(() => {
    if (!isOpen) return
    document.body.classList.add('is-locked')
    closeBtnRef.current?.focus()
    return () => {
      document.body.classList.remove('is-locked')
      lastFocused.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key === 'ArrowRight') {
        next()
        return
      }
      if (event.key === 'ArrowLeft') {
        prev()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll<HTMLButtonElement>('button')
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        last.focus()
        event.preventDefault()
      } else if (!event.shiftKey && document.activeElement === last) {
        first.focus()
        event.preventDefault()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close, next, prev])

  return {
    isOpen,
    index,
    slide: isOpen ? slides[index] : null,
    open,
    close,
    next,
    prev,
    show,
    closeBtnRef,
    dialogRef,
  }
}
