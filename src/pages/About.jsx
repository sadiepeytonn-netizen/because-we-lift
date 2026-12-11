import { business } from '../data/business.js'
import { specialties } from '../data/services.js'
import { credentials } from '../data/photos.js'
import { Reveal, Photo, ConsultButton, Icon } from '../components/ui.jsx'
import PageHero from './PageHero.jsx'

export default function About() {
  return (
    <>
      <PageHero eyebrow="Meet your coach" title="Rebeca Henderson." accent="Coach Bec." photo="bec-hoodie.jpg"
        crumbs={[['Home', '/'], ['Coach Bec', '/about']]}
        lead="Founder of BecauseWeLift. Certified personal trainer, nutrition coach and mobility specialist. Mom of two." />
      <section className="section">
        <div className="container about">
          <Reveal className="about__photo"><Photo file="coach-bec-certified.jpg" alt="Rebeca Henderson, founder of BecauseWeLift" /></Reveal>
          <Reveal delay={100} className="about__text">
            <h2>Fitness should fit <span className="chrome">into your life.</span></h2>
            <p className="big">Not take it over. That belief is the whole reason BecauseWeLift exists.</p>
            <p>As a 31-year-old mother of two, Bec knows what it takes to balance training with work and family. That is why her coaching is realistic, encouraging, and designed to help clients build healthy habits they can actually maintain.</p>
            <p>She helps clients build discipline, confidence and strength, and a body they are proud of, one sustainable step at a time. And because we lift for more than just aesthetics, the work covers the whole picture: fitness, nutrition, mobility, recovery and lifestyle.</p>
            <div className="btn-row"><ConsultButton /><a className="btn btn--chrome" href={business.social.instagramBec} target="_blank" rel="noopener"><Icon name="instagram" /> @blessed.bec</a></div>
          </Reveal>
        </div>
      </section>
      <section className="section section--panel">
        <div className="container">
          <Reveal className="section-head"><p className="eyebrow">Credentials</p><h2>NASM <span className="chrome">certified.</span></h2></Reveal>
          <div className="creds">
            {credentials.map((c, i) => (
              <Reveal key={c.file} delay={i * 80} className="cred"><Photo file={c.file} alt={c.name} /><p>{c.name}</p></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container narrow center">
          <p className="eyebrow">Specialties</p>
          <h2>What Bec <span className="chrome">coaches best.</span></h2>
          <ul className="tags tags--center">{specialties.map(s => <li key={s}>{s}</li>)}</ul>
          <p className="muted mt">Want to fuel your training? Read Bec’s <a href={business.nutritionArticle} target="_blank" rel="noopener">pre- and post-workout nutrition tips</a> on the Fitness:1440 Fredericksburg blog.</p>
        </div>
      </section>
    </>
  )
}
