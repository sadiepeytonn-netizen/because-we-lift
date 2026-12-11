import { business } from '../data/business.js'
import { gallery } from '../data/photos.js'
import { Reveal, Photo, Icon } from '../components/ui.jsx'
import PageHero from './PageHero.jsx'

export default function Reviews() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="Reviews are the heart" accent="of small businesses." photo="bec-and-client-hug.jpg"
        crumbs={[['Home', '/'], ['Reviews', '/reviews']]}
        lead="Trained with Coach Bec? A couple of sentences about your experience helps someone else take their first step." />
      <section className="section">
        <div className="container review-cta">
          <Reveal className="review-box">
            <Icon name="star" className="review-box__star" />
            <h2>Review on Google</h2>
            <p>The single most helpful thing you can do for a local coach.</p>
            <a className="btn btn--blue btn--block" href={business.googleWriteReviewUrl} target="_blank" rel="noopener">Leave a Google review</a>
          </Reveal>
          <Reveal delay={90} className="review-box">
            <Icon name="mail" className="review-box__star" />
            <h2>Send a testimonial</h2>
            <p>Prefer to share directly? Send your story to Coach Bec.</p>
            <a className="btn btn--chrome btn--block" href={business.reviewFormUrl} target="_blank" rel="noopener">Leave a review for Coach Bec</a>
          </Reveal>
        </div>
      </section>
      <section className="section section--panel">
        <div className="container">
          <div className="gallery">
            {gallery.map(([f, alt], i) => <Reveal key={f} className={`gallery__item g${i}`}><Photo file={f} alt={alt} /></Reveal>)}
          </div>
        </div>
      </section>
    </>
  )
}
