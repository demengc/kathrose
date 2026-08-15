import { describe, expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useLightbox } from './useLightbox'

const slides = [
  { src: 'a.jpg', alt: 'A' },
  { src: 'b.jpg', alt: 'B' },
  { src: 'c.jpg', alt: 'C' },
]

describe('useLightbox', () => {
  it('starts closed', () => {
    const { result } = renderHook(() => useLightbox(slides))
    expect(result.current.isOpen).toBe(false)
    expect(result.current.slide).toBeNull()
  })

  it('opens at the given index and closes', () => {
    const { result } = renderHook(() => useLightbox(slides))
    act(() => result.current.open(1))
    expect(result.current.isOpen).toBe(true)
    expect(result.current.slide?.alt).toBe('B')
    act(() => result.current.close())
    expect(result.current.isOpen).toBe(false)
  })

  it('next/prev wrap around the slide list', () => {
    const { result } = renderHook(() => useLightbox(slides))
    act(() => result.current.open(0))
    act(() => result.current.prev())
    expect(result.current.slide?.alt).toBe('C')
    act(() => result.current.next())
    act(() => result.current.next())
    expect(result.current.slide?.alt).toBe('B')
  })

  it('closes on Escape', () => {
    const { result } = renderHook(() => useLightbox(slides))
    act(() => result.current.open(0))
    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(result.current.isOpen).toBe(false)
  })
})
