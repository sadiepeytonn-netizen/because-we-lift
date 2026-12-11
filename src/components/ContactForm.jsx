import { useState } from 'react'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Icon } from './ui.jsx'

// DEMO MODE: this form sends nothing until the owner approves a destination
// (see README). The free-consultation and apply buttons already go to Bec's
// existing JotForms, so no real lead is lost meanwhile.
export const FORM_LIVE = false

export default function ContactForm({ compact = false, source = 'Contact page', defaultService = '' }) {
  const [status, setStatus] = useState('idle')

  function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    if (data._honey) return
    setStatus('sent')
    try { sessionStorage.setItem('bwl_lead', '1') } catch {}
    if (!FORM_LIVE) console.info('[demo] form not sent', source)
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
      <button className="btn btn--blue btn--block">{compact ? 'Get a call back' : 'Send message'}</button>
      <p className="form__note">Prefer to talk? Call or text <a href={business.phoneHref}>{business.phone}</a> · {business.hoursText}</p>
    </form>
  )
}
