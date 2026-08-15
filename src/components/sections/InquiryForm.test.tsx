import { describe, expect, it, beforeAll } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { InquiryForm } from './InquiryForm'
import { initI18n } from '../../i18n'

describe('InquiryForm', () => {
  beforeAll(async () => {
    await initI18n('en')
  })

  it('submits and builds a correctly encoded sms: link, then can be reset', () => {
    render(<InquiryForm locale="en" />)

    fireEvent.change(screen.getByLabelText(/Student name/i), { target: { value: 'Alex' } })
    fireEvent.change(screen.getByLabelText(/Contact name/i), { target: { value: 'Jamie' } })
    fireEvent.change(screen.getByLabelText(/Phone or email/i), { target: { value: '555-0100' } })

    fireEvent.click(screen.getByRole('button', { name: /Send inquiry/i }))

    const smsLink = screen.getByRole('link', { name: /Send as a text message/i })
    const href = smsLink.getAttribute('href')!
    expect(href.startsWith('sms:+14375338888?body=')).toBe(true)

    const body = decodeURIComponent(href.split('body=')[1])
    expect(body).toContain('Student name: Alex')
    expect(body).toContain('Contact name: Jamie')
    expect(body).toContain('Phone or email: 555-0100')
    expect(body).toContain('Reply language: English')

    fireEvent.click(screen.getByRole('button', { name: /Edit details/i }))
    expect(screen.getByLabelText(/Student name/i)).toBeVisible()
  })
})
