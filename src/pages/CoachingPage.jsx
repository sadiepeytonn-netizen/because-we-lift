import { Link } from 'react-router-dom'
import { tiers, services } from '../data/services.js'
import { Reveal, Icon, ConsultButton, ApplyButton, Photo } from '../components/ui.jsx'
import PageHero from './PageHero.jsx'

export function TierCards() {
  return (
    <div className="tiers">
      {tiers.map((t, i) => (
        <Reveal key={t.tier} delay={i * 90} className={`tier ${t.featured ? 'tier--featured' : ''}`}>
          {t.featured && <span className="tier__flag">Most popular</span>}
          <p className="tier__kind">{t.kind}</p>
          <h3 className="tier__name">{t.tier}</h3>
          <p className="tier__pitch">{t.pitch}</p>
          <ul className="checks">{t.includes.map(x => <li key={x}><Icon name="check" /> {x}</li>)}</ul>
          <div className="tier__foot">
            <ApplyButton className={`btn btn--block ${t.featured ? 'btn--blue' : 'btn--chrome'}`} label={`Apply for ${t.tier}`} />
            <Link to={`/coaching/${t.slug}`} className="tier__more">Details <Icon name="arrow" /></Link>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export default function CoachingPage() {
  const others = services.filter(s => !s.tier)
  return (
    <>
      <PageHero eyebrow="Coaching & services" title="Coaching that fits" accent="your life." photo="rack-coaching.jpg"
        crumbs={[['Home', '/'], ['Coaching', '/coaching']]}
        lead="Online, hybrid or VIP coaching packages, plus personal training, nutrition, mobility and group options. Every plan starts with a free consultation.">
        <div className="btn-row"><ConsultButton className="btn btn--blue btn--lg" /><ApplyButton className="btn btn--chrome btn--lg" /></div>
      </PageHero>
      <section className="section">
        <div className="container">
          <Reveal className="section-head"><p className="eyebrow">Coaching packages</p><h2>Foundation. Elevate. <span className="chrome">Forge.</span></h2></Reveal>
          <TierCards />
        </div>
      </section>
      <section className="section section--panel">
        <div className="container">
          <Reveal className="section-head"><p className="eyebrow">More ways to train</p><h2>Services <span className="chrome">à la carte.</span></h2></Reveal>
          <div className="svc-rows">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 80}>
                <Link to={`/coaching/${s.slug}`} className="svc-row">
                  <Photo file={s.photo} alt="" />
                  <div>
                    <h3><Icon name={s.icon} /> {s.name}</h3>
                    <p>{s.short}</p>
                    <span className="svc-card__more">Learn more <Icon name="arrow" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
