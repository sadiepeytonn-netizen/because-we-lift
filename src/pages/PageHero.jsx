import { Breadcrumbs, Photo } from '../components/ui.jsx'

export default function PageHero({ eyebrow, title, accent, lead, crumbs, photo, children }) {
  return (
    <section className="page-hero">
      {photo && <div className="page-hero__bg" aria-hidden="true"><Photo file={photo} alt="" eager /></div>}
      <div className="container">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}{accent && <> <span className="chrome">{accent}</span></>}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
