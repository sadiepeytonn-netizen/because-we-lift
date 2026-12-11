import { business } from '../data/business.js'
import { Reveal, Photo, Icon } from '../components/ui.jsx'
import PageHero from './PageHero.jsx'

export default function Store() {
  return (
    <>
      <PageHero eyebrow="Store" title="Wear the" accent="mission." photo="hoodie-back.jpg"
        crumbs={[['Home', '/'], ['Store', '/store']]}
        lead="BecauseWeLift apparel, for the people who lift for more than just aesthetics." />
      <section className="section">
        <div className="container store">
          <Reveal className="store__photos">
            <Photo file="hoodie-back.jpg" alt="BecauseWeLift hoodie, back print" />
            <Photo file="hoodie-duo.jpg" alt="Two BecauseWeLift hoodies" />
            <Photo file="bec-hoodie.jpg" alt="Coach Bec in a BecauseWeLift hoodie" />
          </Reveal>
          <Reveal delay={100} className="store__text">
            <h2>The next drop is <span className="chrome">loading.</span></h2>
            <p>Hoodies and gear are released in drops. Follow BecauseWeLift on Instagram to be first in line, or send a message to ask about current availability.</p>
            <div className="btn-row">
              <a className="btn btn--blue" href={business.social.instagram} target="_blank" rel="noopener"><Icon name="instagram" /> Follow @becausewelift</a>
              <a className="btn btn--chrome" href={business.smsHref}><Icon name="sms" /> Text to ask</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
