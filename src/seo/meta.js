import { SITE_URL, business, gyms } from '../data/business.js'
import { services, serviceBySlug } from '../data/services.js'
import { generalFaqs, membershipFaqs } from '../data/content.js'
import { credentials } from '../data/photos.js'

const BIZ_ID = `${SITE_URL}/#business`
const COACH_ID = `${SITE_URL}/#coach`
const SITE_ID = `${SITE_URL}/#website`
const OG_IMAGE = `${SITE_URL}/og-image.jpg`
const brand = ' | BecauseWeLift Fitness Coaching'

export const staticRoutes = [
  '/', '/coaching', ...services.map(s => `/coaching/${s.slug}`),
  '/about', '/membership', '/store', '/reviews', '/locations', '/faq', '/contact',
]

const coach = () => ({
  '@type': 'Person', '@id': COACH_ID, name: business.coach, alternateName: business.coachShort,
  jobTitle: 'Founder & Certified Personal Trainer', worksFor: { '@id': BIZ_ID }, url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/coach-bec-certified.jpg`,
  sameAs: [business.social.instagramBec, business.social.youtube, business.social.linktree],
  hasCredential: credentials.map(c => ({ '@type': 'EducationalOccupationalCredential', name: c.name, recognizedBy: { '@type': 'Organization', name: 'National Academy of Sports Medicine (NASM)' } })),
  knowsAbout: ['Strength training', 'Nutrition coaching', 'Mobility', 'Stretching and flexibility', 'Women’s fitness', 'HYROX'],
})

const localBusiness = () => ({
  '@type': ['HealthAndBeautyBusiness', 'ProfessionalService'], '@id': BIZ_ID,
  name: business.name, legalName: business.legalName, url: SITE_URL + '/',
  logo: `${SITE_URL}/logo.webp`, image: OG_IMAGE,
  description: 'Personal training, online coaching and nutrition coaching with NASM-certified coach Rebeca Henderson in Fredericksburg, Stafford and Spotsylvania, VA.',
  slogan: business.tagline, telephone: '+1-540-848-6574', email: business.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Fredericksburg', addressRegion: 'VA', addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  hasMap: business.googleMapsUrl,
  areaServed: business.areas.map(a => ({ '@type': 'Place', name: `${a}, VA` })),
  openingHoursSpecification: business.hours.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  founder: { '@id': COACH_ID }, employee: { '@id': COACH_ID },
  sameAs: [business.social.instagram, business.googleMapsUrl],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Coaching', itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/coaching/${s.slug}` } })) },
  location: gyms.map(g => ({ '@type': 'Place', name: g.name, address: { '@type': 'PostalAddress', addressLocality: g.where.split(',')[0], addressRegion: 'VA', addressCountry: 'US' } })),
})

const website = () => ({ '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL + '/', name: business.name, publisher: { '@id': BIZ_ID }, inLanguage: 'en-US' })
const breadcrumbs = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + p })) })
const faqPage = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
const webPage = (p, title, description, type = 'WebPage') => ({ '@type': type, '@id': `${SITE_URL}${p}#webpage`, url: SITE_URL + p, name: title, description, isPartOf: { '@id': SITE_ID }, about: { '@id': BIZ_ID }, inLanguage: 'en-US' })
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) })

const pages = {
  '/': ['BecauseWeLift Fitness Coaching | Personal Trainer in Fredericksburg, VA',
    'Personal training, online coaching and nutrition with NASM-certified Coach Bec in Fredericksburg, Stafford & Spotsylvania, VA. Realistic, sustainable fitness. Free consultation.'],
  '/coaching': ['Coaching Packages & Services' + brand,
    'Foundation online coaching, Elevate hybrid coaching and Forge VIP coaching, plus personal training, nutrition, mobility, small group and digital programs in Fredericksburg, VA.'],
  '/about': ['Meet Coach Bec, Rebeca Henderson' + brand,
    'Rebeca Henderson, founder of BecauseWeLift: NASM Certified Personal Trainer, Nutrition Coach, Women’s Fitness Specialist and Stretching & Flexibility Coach. Mom of two.'],
  '/membership': ['Blue Subscription Membership ($10/mo)' + brand,
    'Join the Blue Subscription for $10 a month or $100 a year: weekly bootcamp-style workouts, recipes, exclusive content and 20% off a month of basic coaching.'],
  '/store': ['Store & Apparel' + brand, 'BecauseWeLift hoodies and apparel, released in drops. Follow @becausewelift to be first in line.'],
  '/reviews': ['Leave a Review for Coach Bec' + brand, 'Trained with Coach Bec at BecauseWeLift? Leave a Google review or send a testimonial.'],
  '/locations': ['Where We Train: Fredericksburg, Stafford & Spotsylvania' + brand,
    'In-person personal training at One Body Training (Spotsylvania) and Fitness:1440 Fredericksburg, in-home where available, plus online coaching anywhere.'],
  '/faq': ['FAQ' + brand, 'Answers about personal training, online coaching, nutrition, locations, pricing and getting started with BecauseWeLift in Fredericksburg, VA.'],
  '/contact': ['Contact & Free Consultation' + brand, `Book a free consultation with Coach Bec or call/text ${business.phone}. Personal training and coaching in Fredericksburg, VA.`],
}

export function getMeta(path) {
  const p = path.replace(/\/+$/, '') || '/'
  const robots = 'index,follow,max-image-preview:large,max-snippet:-1'

  if (p.startsWith('/coaching/')) {
    const s = serviceBySlug[p.split('/')[2]]
    if (!s) return notFound()
    const title = s.metaTitle + brand
    const description = s.metaDescription
    return {
      title, description, canonical: SITE_URL + p, robots,
      schema: graph(
        webPage(p, title, description),
        { '@type': 'Service', '@id': `${SITE_URL}${p}#service`, name: s.name, serviceType: s.name, description: s.lead, provider: { '@id': BIZ_ID }, url: SITE_URL + p,
          areaServed: business.areas.map(a => ({ '@type': 'Place', name: `${a}, VA` })),
          hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.includes.map(i => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })) } },
        faqPage(s.faqs),
        breadcrumbs([['Home', '/'], ['Coaching', '/coaching'], [s.name, p]]),
      ),
    }
  }
  const entry = pages[p]
  if (!entry) return notFound()
  const [title, description] = entry
  const crumbName = { '/coaching': 'Coaching', '/about': 'Coach Bec', '/membership': 'Membership', '/store': 'Store', '/reviews': 'Reviews', '/locations': 'Where We Train', '/faq': 'FAQ', '/contact': 'Contact' }[p]
  const type = p === '/about' ? 'AboutPage' : p === '/contact' ? 'ContactPage' : p === '/faq' ? 'FAQPage' : 'WebPage'
  const schema = p === '/'
    ? graph(localBusiness(), coach(), website(), webPage(p, title, description), faqPage(generalFaqs.slice(0, 6)))
    : graph(
        p === '/faq' ? { ...faqPage(generalFaqs), '@id': `${SITE_URL}/faq#webpage`, url: SITE_URL + p, name: title } : webPage(p, title, description, type),
        p === '/about' ? coach() : null,
        p === '/membership' ? faqPage(membershipFaqs) : null,
        breadcrumbs([['Home', '/'], [crumbName, p]]),
      )
  return { title, description, canonical: SITE_URL + (p === '/' ? '/' : p), schema, robots }
}

function notFound() {
  return { title: 'Page Not Found' + brand, description: 'This page could not be found.', canonical: null, schema: null, robots: 'noindex,follow' }
}

export function headTags(path) {
  const m = getMeta(path)
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    m.canonical && `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="BecauseWeLift Fitness Coaching" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical && `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    m.schema && `<script type="application/ld+json">${JSON.stringify(m.schema).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}
