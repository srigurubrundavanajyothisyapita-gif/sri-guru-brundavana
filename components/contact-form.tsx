'use client'

import type { FormEvent } from 'react'
import { business, type Lang, whatsapp } from '@/lib/business'
import { WA } from './brand'

export function ContactForm({ l }: { l: Lang }) {
  const en = l === 'en'
  const nameLabel = en ? 'Name' : 'పేరు'
  const phoneLabel = en ? 'Phone number' : 'ఫోన్ నంబర్'
  const emailLabel = en ? 'Email' : 'ఈమెయిల్'
  const messageLabel = en ? 'Message' : 'సందేశం'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const name = value('name')
    const phone = value('phone')
    const email = value('email')
    const message = value('message')

    function invalid(key: string, reason: string) {
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement
      field.setCustomValidity(reason)
      field.reportValidity()
    }

    if (!/\p{L}/u.test(name)) return invalid('name', en ? 'Enter your name.' : 'మీ పేరు రాయండి.')
    if (!/^\+?\d{8,15}$/.test(phone.replace(/[\s()-]/g, ''))) {
      return invalid('phone', en ? 'Enter a valid phone number.' : 'సరైన ఫోన్ నంబర్ రాయండి.')
    }
    if (
      email &&
      (form.querySelector('input[type=email]') as HTMLInputElement).validity.typeMismatch
    ) {
      return invalid('email', en ? 'Enter a valid email address.' : 'సరైన ఈమెయిల్ చిరునామా రాయండి.')
    }
    if (!message) return invalid('message', en ? 'Write your message.' : 'మీ సందేశం రాయండి.')

    const text = [
      (en ? 'Namaste, ' : 'నమస్కారం, ') + business.name[l] + '.',
      '',
      nameLabel + ': ' + name,
      phoneLabel + ': ' + phone,
      ...(email ? [emailLabel + ': ' + email] : []),
      messageLabel + ': ' + message,
    ].join('\n')
    window.location.assign(whatsapp + '?text=' + encodeURIComponent(text))
  }

  return (
    <form
      className="paper quickContact"
      aria-labelledby="enquiryTitle"
      method="post"
      noValidate
      onSubmit={submit}
      onInput={({ target }) => {
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)
          target.setCustomValidity('')
      }}
    >
      <h2 id="enquiryTitle">{en ? 'Quick Enquiry' : 'మీ ప్రశ్న పంపండి'}</h2>
      <div className="fields">
        <label>
          {nameLabel}
          <input name="name" autoComplete="name" maxLength={80} required />
        </label>
        <label>
          {phoneLabel}
          <input name="phone" type="tel" autoComplete="tel" maxLength={24} required />
        </label>
        <label className="wide">
          {emailLabel} <span>{en ? '(optional)' : '(ఐచ్ఛికం)'}</span>
          <input name="email" type="email" autoComplete="email" maxLength={254} />
        </label>
        <label className="wide">
          {messageLabel}
          <textarea
            name="message"
            rows={2}
            maxLength={500}
            placeholder={en ? 'Write your message…' : 'మీ సందేశం రాయండి…'}
            required
          />
        </label>
      </div>
      <button className="btn" type="submit">
        <WA />
        {en ? 'Send via WhatsApp' : 'వాట్సాప్‌లో పంపండి'}
      </button>
    </form>
  )
}
