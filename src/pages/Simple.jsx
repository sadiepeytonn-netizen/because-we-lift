import { Link } from 'react-router-dom'
import { business, gyms } from '../data/business.js'
import { generalFaqs } from '../data/content.js'
import { Faq, Icon, ConsultButton, ApplyButton } from '../components/ui.jsx'
import ContactForm from '../components/ContactForm.jsx'
import PageHero from './PageHero.jsx'

export function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions," accent="answered." crumbs={[['Home', '/'], ['FAQ', '/faq']]} />
      <section className="section"><div className="container narrow">
        <Faq items={generalFaqs} title="Frequently asked questions" />
        <p className="center mt"><a href="/questions" className="btn btn--chrome">More questions answered <Icon name="arrow" /></a></p>
      </div></section>
    </>
  )
}

export function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s get" accent="to work." crumbs={[['Home', '/'], ['Contact', '/contact']]}
        lead="The fastest way to start is a free consultation. Or call, text or send a message below." />
      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <div className="contact__cta">
              <h2>Free consultation</h2>
              <p>Goals, fitness level and schedule, then your plan.</p>
              <ConsultButton className="btn btn--blue btn--block" />
              <ApplyButton className="btn btn--chrome btn--block" label="Apply for coaching" />
            </div>
            <ul className="contact__list">
              <li><Icon name="phone" /><div><strong>Call or text</strong><a href={business.phoneHref}>{business.phone}</a></div></li>
              <li><Icon name="mail" /><div><strong>Email</strong><a href={`mailto:${business.email}`}>{business.email}</a></div></li>
              <li><Icon name="clock" /><div><strong>Hours</strong><span>{business.hoursText}</span></div></li>
              {gyms.map(g => <li key={g.name}><Icon name="pin" /><div><strong>{g.name}</strong><span>{g.note}, {g.where}</span></div></li>)}
              <li><Icon name="instagram" /><div><strong>Instagram</strong><a href={business.social.instagram} target="_blank" rel="noopener">@becausewelift</a></div></li>
            </ul>
          </div>
          <div className="contact__form"><h2>Send a message</h2><ContactForm /></div>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <PageHero eyebrow="404" title="That rep" accent="didn’t count." lead="This page doesn’t exist. Let’s get you back under the bar.">
      <div className="btn-row"><Link to="/" className="btn btn--blue">Go home</Link><Link to="/coaching" className="btn btn--chrome">See coaching</Link></div>
    </PageHero>
  )
}
