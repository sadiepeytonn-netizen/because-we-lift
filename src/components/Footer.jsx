import { Link } from 'react-router-dom'
import { business, gyms } from '../data/business.js'
import { services } from '../data/services.js'
import { Logo, Icon, ConsultButton, Marquee } from './ui.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>Your strongest chapter <span className="chrome">starts with one conversation.</span></h2>
          <p>Free, no-pressure consultation with Coach Bec. Talk goals, schedule and the plan that fits your life.</p>
          <div className="btn-row">
            <ConsultButton className="btn btn--blue btn--lg" />
            <a href={business.phoneHref} className="btn btn--chrome btn--lg"><Icon name="phone" /> {business.phone}</a>
          </div>
        </div>
      </section>
      <Marquee words={business.pillars} />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" aria-label="BecauseWeLift home"><Logo small /></Link>
          <p>Personal training, online coaching and nutrition with NASM-certified Coach Bec. {business.areaText} and online anywhere.</p>
          <div className="socials">
            <a href={business.social.instagram} target="_blank" rel="noopener" aria-label="BecauseWeLift on Instagram"><Icon name="instagram" /></a>
            <a href={business.social.youtube} target="_blank" rel="noopener" aria-label="Coach Bec on YouTube"><Icon name="youtube" /></a>
            <a href={business.social.linktree} target="_blank" rel="noopener" aria-label="Coach Bec links"><Icon name="external" /></a>
          </div>
        </div>
        <div>
          <h3>Coaching</h3>
          <ul>{services.map(s => <li key={s.slug}><Link to={`/coaching/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>BecauseWeLift</h3>
          <ul>
            <li><Link to="/about">Meet Coach Bec</Link></li>
            <li><Link to="/membership">Blue Subscription</Link></li>
            <li><Link to="/store">Store</Link></li>
            <li><Link to="/locations">Where we train</Link></li>
            <li><Link to="/reviews">Leave a review</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><a href="/questions">More questions answered</a></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3>Get in touch</h3>
          <ul className="footer__contact">
            <li><a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a></li>
            <li><a href={`mailto:${business.email}`}><Icon name="mail" /> {business.email}</a></li>
            <li><Icon name="clock" /> {business.hoursText}</li>
            {gyms.map(g => <li key={g.name}><Icon name="pin" /> {g.name}, {g.where}</li>)}
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <span>© {year} {business.legalName}</span>
          <span>{business.pillars.join(' • ')}</span>
        </div>
      </div>
    </footer>
  )
}
