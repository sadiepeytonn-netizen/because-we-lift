// Single source of truth for business facts. Update here and every page,
// schema block, sitemap and llms.txt picks it up on the next build.
export const SITE_URL = 'https://www.becausewelift.com'

export const business = {
  name: 'BecauseWeLift Fitness Coaching',
  shortName: 'BecauseWeLift',
  legalName: 'BECAUSEWELIFT LLC',
  coach: 'Rebeca Henderson',
  coachShort: 'Coach Bec',
  tagline: 'Because we lift for more than just aesthetics.',
  pillars: ['Fitness', 'Nutrition', 'Mobility', 'Recovery', 'Lifestyle'],
  phone: '(540) 848-6574',
  phoneHref: 'tel:+15408486574',
  smsHref: 'sms:+15408486574',
  email: 'rihenderson03@gmail.com',
  hoursText: 'Mon–Fri · 7 AM – 3 PM',
  hours: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '15:00' }],
  city: 'Fredericksburg',
  region: 'VA',
  areaText: 'Fredericksburg, Stafford & Spotsylvania, VA',
  areas: ['Fredericksburg', 'Stafford', 'Spotsylvania County'],
  geo: { lat: 38.3032, lng: -77.4605 },
  // Existing JotForms from the current site (these already reach Bec).
  consultUrl: 'https://form.jotform.com/261517150628051',
  applyUrl: 'https://form.jotform.com/241205053709045',
  reviewFormUrl: 'https://form.jotform.com/261236298572060',
  googleWriteReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJIYosc01WRooRZsfkqT6CGKY',
  googleMapsUrl: 'https://maps.google.com/maps?cid=11968459215387019110',
  social: {
    instagram: 'https://www.instagram.com/becausewelift',
    instagramBec: 'https://www.instagram.com/blessed.bec',
    youtube: 'https://www.youtube.com/@BlessedBecYT',
    linktree: 'https://linktr.ee/blessed.bec',
  },
  nutritionArticle: 'https://www.fitness1440.com/fredericksburgva/fuel-right-lift-hard/',
}

export const gyms = [
  { name: 'One Body Training', note: 'Near Costco at Spotsylvania Mall', where: 'Spotsylvania, VA' },
  { name: 'Fitness:1440 Fredericksburg', note: 'Near GEICO on Route 17', where: 'Fredericksburg, VA' },
]

export const membership = {
  name: 'Blue Subscription',
  monthly: 10,
  yearly: 100,
  perks: [
    'Weekly bootcamp-style workouts',
    'Recipe ideas',
    '20% off one month of basic coaching',
    'A growing library of videos, courses and resources, with new content added monthly',
  ],
  joinUrl: 'https://www.becausewelift.com/membership',
}
