import { business, gyms } from '../data/business.js'
import { Reveal, Icon, ConsultButton } from '../components/ui.jsx'
import PageHero from './PageHero.jsx'

export default function Locations() {
  return (
    <>
      <PageHero eyebrow="Where we train" title="Fredericksburg, Stafford" accent="& Spotsylvania." photo="gym-floor.jpg"
        crumbs={[['Home', '/'], ['Where We Train', '/locations']]}
        lead="In-person personal training at One Body Training, in-home sessions where available, and online coaching anywhere." />
      <section className="section">
        <div className="container loc-grid">
          {gyms.map((g, i) => (
            <Reveal key={g.name} delay={i * 90} className="loc">
              <Icon name="pin" className="loc__icon" />
              <h2>{g.name}</h2>
              <p>{g.note}<br />{g.where}</p>
              <a href={`https://www.google.com/maps/search/${encodeURIComponent(g.name + ' ' + g.where)}`} target="_blank" rel="noopener">Open in Google Maps <Icon name="external" /></a>
            </Reveal>
          ))}
          <Reveal delay={180} className="loc">
            <Icon name="phone-app" className="loc__icon" />
            <h2>Online, anywhere</h2>
            <p>Foundation online coaching through the BecauseWeLift Coaching App. Home gym, hotel gym or your regular gym.</p>
          </Reveal>
        </div>
        <div className="container narrow center mt-lg">
          <h2>Areas served in person</h2>
          <ul className="tags tags--center">{business.areas.map(a => <li key={a}>{a}, VA</li>)}</ul>
          <p className="muted"><Icon name="clock" /> In-person hours: {business.hoursText}</p>
          <ConsultButton />
        </div>
      </section>
    </>
  )
}
