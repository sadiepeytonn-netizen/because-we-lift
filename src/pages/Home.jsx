import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { business, gyms, membership } from '../data/business.js'
import { tiers, services, specialties } from '../data/services.js'
import { generalFaqs } from '../data/content.js'
import { credentials, gallery } from '../data/photos.js'
import { Photo, Reveal, ConsultButton, ApplyButton, Icon, Faq, Marquee } from '../components/ui.jsx'
import BarbellScroll from '../components/BarbellScroll.jsx'
import { TierCards } from './CoachingPage.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true"><Photo file="gym-bw.jpg" alt="" eager /></div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [.2, .7, .2, 1] }}>
              We lift for more <span className="chrome">than just aesthetics.</span>
            </motion.h1>
            <motion.p className="hero__lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .12 }}>
              Personal training, online coaching and nutrition with NASM-certified Coach Bec in Fredericksburg, VA. Fitness that fits into your life, instead of taking it over.
            </motion.p>
            <motion.div className="btn-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .22 }}>
              <ConsultButton className="btn btn--blue btn--lg" />
              <ApplyButton className="btn btn--chrome btn--lg" />
            </motion.div>
          </div>
          <motion.div className="hero__visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .1 }}>
            <div className="hero__frame hero__frame--main"><Photo file="spotting-squat.jpg" alt="Coach Bec spotting a client under the squat rack" eager /></div>
            <div className="hero__frame hero__frame--side"><Photo file="bec-and-client-hug.jpg" alt="Coach Bec celebrating with a client at the gym" eager /></div>
          </motion.div>
        </div>
      </section>

      <Marquee words={business.pillars} />

      <section className="section philosophy">
        <div className="container philosophy__grid">
          <Reveal>
            <p className="eyebrow">The BecauseWeLift way</p>
            <h2>Real life first. <span className="chrome">Then the plan.</span></h2>
          </Reveal>
          <Reveal delay={100} className="philosophy__text">
            <p>Most programs ask you to rebuild your life around the gym. BecauseWeLift does the opposite. Your coaching is built around your job, your family and your schedule, so it is realistic, encouraging and something you can actually keep doing.</p>
            <p>The goal is bigger than how you look. It is discipline, confidence, strength and a body you are proud of, built one sustainable step at a time.</p>
            <div className="pillars">
              {[['barbell', 'Strength', 'Lift with confidence and real technique.'], ['stretch', 'Mobility', 'Move better and ease everyday aches.'], ['apple', 'Nutrition', 'No crash diets, ever.'], ['check', 'Accountability', 'Someone in your corner every week.']].map(([ic, t, d]) => (
                <div key={t} className="pillar"><Icon name={ic} /><div><strong>{t}</strong><span>{d}</span></div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--panel" id="coaching">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Coaching packages</p>
            <h2>Pick your level. <span className="chrome">Level up anytime.</span></h2>
            <p className="muted">Three ways to work with Coach Bec, from fully online to hands-on VIP. Pricing is tailored and covered in your free consultation.</p>
          </Reveal>
          <TierCards />
        </div>
      </section>

      <BarbellScroll />

      <section className="section coach">
        <div className="container coach__grid">
          <Reveal className="coach__photos">
            <Photo file="coach-bec-certified.jpg" alt="Coach Rebeca Henderson with her NASM certifications" className="coach__photo" />
            <div className="coach__badges">
              {credentials.map(c => <Photo key={c.file} file={c.file} alt={c.name} width="150" height="150" />)}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Meet your coach</p>
            <h2>Rebeca Henderson, <span className="chrome">“Coach Bec.”</span></h2>
            <p>Founder of BecauseWeLift, certified personal trainer, nutrition coach and mobility specialist. She is also a 31-year-old mom of two, so she knows exactly what it takes to balance training with work and family.</p>
            <p>Her coaching is realistic and encouraging, and designed to help you build healthy habits you can actually maintain.</p>
            <ul className="tags">{specialties.map(s => <li key={s}>{s}</li>)}</ul>
            <Link to="/about" className="btn btn--chrome">Read Bec’s story <Icon name="arrow" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--panel">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Every way to train</p>
            <h2>Coaching built <span className="chrome">around you.</span></h2>
          </Reveal>
          <div className="svc-grid">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70}>
                <Link to={`/coaching/${s.slug}`} className="svc-card">
                  <span className="svc-card__icon"><Icon name={s.icon} /></span>
                  <h3>{s.name}{s.tier && <em>{s.tier}</em>}</h3>
                  <p>{s.short}</p>
                  <span className="svc-card__more">Learn more <Icon name="arrow" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-sec">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">On the floor</p>
            <h2>Real clients. <span className="chrome">Real work.</span></h2>
          </Reveal>
          <div className="gallery">
            {gallery.map(([f, alt], i) => (
              <Reveal key={f} delay={(i % 4) * 60} className={`gallery__item g${i}`}><Photo file={f} alt={alt} /></Reveal>
            ))}
          </div>
          <p className="center mt"><a className="btn btn--chrome" href={business.social.instagram} target="_blank" rel="noopener"><Icon name="instagram" /> Follow @becausewelift</a></p>
        </div>
      </section>

      <section className="section section--panel">
        <div className="container split">
          <Reveal className="member-card">
            <p className="eyebrow">Membership</p>
            <h2>The <span className="blue-text">Blue</span> Subscription</h2>
            <p className="price"><strong>${membership.monthly}</strong>/month <span>or ${membership.yearly}/year</span></p>
            <ul className="checks">{membership.perks.map(p => <li key={p}><Icon name="check" /> {p}</li>)}</ul>
            <Link to="/membership" className="btn btn--blue">See membership <Icon name="arrow" /></Link>
          </Reveal>
          <Reveal delay={100} className="where">
            <p className="eyebrow">Where we train</p>
            <h2>In person in <span className="chrome">Fredericksburg.</span> Online anywhere.</h2>
            <ul className="where__list">
              {gyms.map(g => (
                <li key={g.name}><Icon name="pin" /><div><strong>{g.name}</strong><span>{g.note} · {g.where}</span></div></li>
              ))}
              <li><Icon name="phone-app" /><div><strong>Online coaching</strong><span>Train from home or any gym with the BecauseWeLift Coaching App</span></div></li>
            </ul>
            <Link to="/locations" className="btn btn--chrome">Locations &amp; areas served <Icon name="arrow" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Faq items={generalFaqs.slice(0, 6)} />
          <p className="center mt"><Link to="/faq" className="btn btn--chrome">All questions <Icon name="arrow" /></Link></p>
        </div>
      </section>
    </>
  )
}
