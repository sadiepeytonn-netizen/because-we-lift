import { useState } from 'react'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Icon } from './ui.jsx'
import { sendLead } from '../lib/sendLead.js'

// Live: leads are emailed to Bec through the ReviewSend lead service.
export const FORM_LIVE = true

export default function ContactForm({ compact = false, source = 'Contact page', defaultService = '' }) {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (data._honey) return
    delete data._honey
    setStatus('sending')
    try {
      await sendLead('because-we-lift', data, { subject: 'New website inquiry', source })
      setStatus('sent'); form.reset()
      try { sessionStorage.setItem('bwl_lead', '1') } catch {}
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon"><Icon name="check" /></span>
        <h3>Got it, thank you!</h3>
        <p>Coach Bec will be in touch soon. Want to lock in a time now? <a href={business.consultUrl} target="_blank" rel="noopener">Book your free consultation</a>.</p>
      </div>
    )
  }

  return (
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form__row">
        <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" placeholder="(540) 555-0123" /></label>
      </div>
      {!compact && (
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@email.com" /></label>
      )}
      <label>What are you interested in?
        <select name="service" defaultValue={defaultService}>
          <option value="">Choose one…</option>
          {services.map(s => <option key={s.slug} value={s.name}>{s.name}{s.tier ? ` (${s.tier})` : ''}</option>)}
          <option value="Membership">Blue Subscription membership</option>
          <option value="Not sure">Not sure yet</option>
        </select>
      </label>
      {!compact && (
        <label>Your goals<textarea name="message" rows="4" placeholder="Get stronger, lose weight sustainably, move without pain, train for HYROX…" /></label>
      )}
      <button className="btn btn--blue btn--block" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : (compact ? 'Get a call back' : 'Send message')}</button>
      {status === 'error' && <p className="form__error" role="alert">That didn't go through. Please call or text <a href={business.phoneHref}>{business.phone}</a>.</p>}
      <p className="form__note">Prefer to talk? Call or text <a href={business.phoneHref}>{business.phone}</a> · {business.hoursText}</p>
    </form>
  )
}
