import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Placeholder } from './Placeholder'

describe('Placeholder', () => {
  it('renders a bare [PLACEHOLDER] with no note', () => {
    render(<Placeholder />)
    expect(screen.getByText('[PLACEHOLDER]')).toBeInTheDocument()
  })

  it('renders the note after an em dash', () => {
    render(<Placeholder>meals per day</Placeholder>)
    expect(screen.getByText(/PLACEHOLDER — meals per day/)).toBeInTheDocument()
  })

  it('renders CONFIRM for kind="confirm"', () => {
    render(<Placeholder kind="confirm">same room as B?</Placeholder>)
    expect(screen.getByText(/CONFIRM — same room as B\?/)).toBeInTheDocument()
  })
})
