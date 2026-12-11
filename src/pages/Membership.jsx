import { membership } from '../data/business.js'
import { membershipFaqs } from '../data/content.js'
import { Reveal, Icon, Faq } from '../components/ui.jsx'
import PageHero from './PageHero.jsx'

export default function Membership() {
  return (
    <>
      <PageHero eyebrow="Become a member" title="The Blue" accent="Subscription." photo="floor-workout.jpg"
        crumbs={[['Home', '/'], ['Membership', '/membership']]}
        lead="Anytime access to a growing library of workouts, recipes and exclusive content. New content every month." />
      <section className="section">
        <div className="container plans">
          {[['Monthly', membership.monthly, 'month', ''], ['Yearly', membership.yearly, 'year', `Save $${membership.monthly * 12 - membership.yearly} a year`]].map(([name, price, per, note], i) => (
            <Reveal key={name} delay={i * 90} className={`plan ${i === 1 ? 'plan--best' : ''}`}>
              {note && <span className="tier__flag">{note}</span>}
              <p className="tier__kind">{name}</p>
              <p className="plan__price"><strong>${price}</strong><span>/{per}</span></p>
              <ul className="checks">{membership.perks.map(p => <li key={p}><Icon name="check" /> {p}</li>)}</ul>
              <a href={membership.joinUrl} className={`btn btn--block ${i === 1 ? 'btn--blue' : 'btn--chrome'}`}>Join {name.toLowerCase()}</a>
            </Reveal>
          ))}
        </div>
        <p className="center muted mt">Switch or upgrade anytime. Cancel from your account and keep access through the end of your billing cycle.</p>
      </section>
      <section className="section section--panel">
        <div className="container narrow"><Faq items={membershipFaqs} title="Membership questions" /></div>
      </section>
    </>
  )
}
