# BecauseWeLift Fitness Coaching website

React + Vite + react-router + framer-motion, prerendered to static HTML for every route
(`scripts/prerender.mjs`), with per-page titles, canonical/OG tags, JSON-LD
(LocalBusiness, Person + NASM credentials, Service, FAQPage, BreadcrumbList),
`sitemap.xml`, `robots.txt` (AI crawlers welcome), `llms.txt` and `llms-full.txt`.

```
npm install
npm run dev      # local dev
npm run build    # downloads photos, builds, prerenders to dist/
```

## Where things live
- `src/data/business.js`: phone, email, hours, gyms, JotForm links, socials, membership.
- `src/data/services.js`: the three coaching tiers and every service page (`/coaching/<slug>`).
- `src/data/content.js`: how-it-works steps and FAQs.
- `src/data/photos.js`: photos copied from the current Squarespace site at build time
  (`scripts/fetch-images.mjs` saves them to `public/images`).
- `src/components/BarbellScroll.jsx`: the scroll animation that loads a plate per step.
- `/questions` is rewritten (vercel.json) to the ReviewSend live FAQ page for this client.

## To confirm with Bec before launch
- **Contact form is in demo mode** (`FORM_LIVE = false` in `ContactForm.jsx`): it sends nothing.
  The "Book a free consultation", "Apply for coaching" and review buttons already go to her
  existing JotForms. Pick a destination for the site form (email/FormSubmit or JotForm).
- **Membership checkout**: the Join buttons point to the current Squarespace
  `/membership` page. Once the domain moves, that page goes away, so the Blue Subscription
  needs a new checkout (e.g. Stripe payment links).
- **Store**: no products are listed on the current site, so the page shows the hoodies and
  sends people to Instagram / text. Add products or a shop link when ready.
- **Phone, email and hours** come from her Google Business Profile: (540) 848-6574,
  rihenderson03@gmail.com, Mon–Fri 7 AM–3 PM.
- **Prices for coaching tiers**: none are published, so the site says pricing is covered
  in the free consultation.
- **Reviews**: none are shown (none published yet). Add real ones to the reviews page
  as they come in.
- Name spelling: the current site uses "Rebeca"; Google lists "Rebecca".
