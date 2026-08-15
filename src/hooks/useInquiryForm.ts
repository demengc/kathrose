import { type FormEvent, type RefObject, useCallback, useEffect, useRef, useState } from 'react'
import { SITE } from '../config/site'

/**
 * Ports the vanilla-JS inquiry form from assets/site.js: no backend endpoint
 * exists yet, so submit builds a prefilled sms: deep link instead. Inputs
 * stay uncontrolled and are read via FormData, matching the original's
 * dynamic field-label derivation (data-label attribute, else the enclosing
 * <label>'s leading text node, else the field name) and its iOS `&` vs other
 * `?` query-separator handling.
 */
export function useInquiryForm(formRef: RefObject<HTMLFormElement | null>) {
  const [sent, setSent] = useState(false)
  const [smsHref, setSmsHref] = useState('')
  const sentRef = useRef<HTMLDivElement | null>(null)

  const onSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const form = formRef.current
      if (!form) return

      const data = new FormData(form)
      const lines: string[] = []
      const fields = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        '[name]',
      )
      fields.forEach((field) => {
        if (field instanceof HTMLInputElement && field.type === 'radio' && !field.checked) return
        const value = String(data.get(field.name) ?? '').trim()
        if (!value) return
        const label = field.closest('label')
        const name = field.dataset.label || label?.childNodes[0]?.textContent?.trim() || field.name
        const line = `${name}: ${value}`
        if (!lines.includes(line)) lines.push(line)
      })

      const separator = /iPhone|iPad|Mac/i.test(navigator.userAgent) ? '&' : '?'
      setSmsHref(`sms:${SITE.phoneSms}${separator}body=${encodeURIComponent(lines.join('\n'))}`)
      setSent(true)
    },
    [formRef],
  )

  const reset = useCallback(() => setSent(false), [])

  useEffect(() => {
    if (sent) sentRef.current?.focus()
  }, [sent])

  return { sent, smsHref, onSubmit, reset, sentRef }
}
