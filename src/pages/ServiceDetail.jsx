import { Link, useParams } from 'react-router-dom'
import { serviceBySlug, services } from '../data/services.js'
import { Reveal, Icon, ConsultButton, ApplyButton, Photo, Faq } from '../components/ui.jsx'
import ContactForm from '../components/ContactForm.jsx'
import PageHero from './PageHero.jsx'
import NotFound from './NotFound.jsx'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = serviceBySlug[slug]
  if (!s) return <NotFound />
  const related = services.filter(x => x.slug !== s.slug).slice(0, 3)
  return (
    <>
      <PageHero eyebrow={s.tier ? `${s.tier} coaching` : 'Coaching'} title={s.name} photo={s.photo}
        crumbs={[['Home', '/'], ['Coaching', '/coaching'], [s.name, `/coaching/${s.slug}`]]} lead={s.lead}>
        <div className="btn-row"><ConsultButton className="btn btn--blue btn--lg" />{s.tier && <ApplyButton className="btn btn--chrome btn--lg" label={`Apply for ${s.tier}`} />}</div>
      </PageHero>

      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <Reveal>{s.body.map((p, i) => <p key={i} className={i === 0 ? 'big' : ''}>{p}</p>)}</Reveal>
            <Reveal className="detail__box">
              <h2>{s.includesLabel || 'What’s included'}</h2>
              <ul className="checks checks--2">{s.includes.map(x => <li key={x}><Icon name="check" /> {x}</li>)}</ul>
            </Reveal>
            {s.goals && (
              <Reveal>
                <h2>{s.goalsLabel || 'Goals we train for'}</h2>
                <ul className="tags">{s.goals.map(g => <li key={g}>{g}</li>)}</ul>
              </Reveal>
            )}
            <Reveal className="detail__photo"><Photo file={s.photo} alt={`${s.name} with BecauseWeLift`} /></Reveal>
            <Faq items={s.faqs} title={`${s.name}: questions`} />
          </div>
          <aside className="detail__side">
            <div className="side-card">
              <h2>Start with a free consult</h2>
              <p>Talk goals and schedule with Coach Bec. No pressure.</p>
              <ConsultButton className="btn btn--blue btn--block" />
              <div className="side-card__or"><span>or leave your info</span></div>
              <ContactForm compact source={s.name} defaultService={s.name} />
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--panel">
        <div className="container">
          <h2 className="center">Keep exploring</h2>
          <div className="svc-grid">
            {related.map(r => (
              <Link key={r.slug} to={`/coaching/${r.slug}`} className="svc-card">
                <span className="svc-card__icon"><Icon name={r.icon} /></span>
                <h3>{r.name}{r.tier && <em>{r.tier}</em>}</h3>
                <p>{r.short}</p>
                <span className="svc-card__more">Learn more <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
