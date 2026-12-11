// Renders every route to real static HTML so Google, Bing and AI crawlers see
// full content, titles and schema on first request. Also writes sitemap.xml,
// robots.txt, llms.txt and llms-full.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { render, headTags, staticRoutes, SITE_URL, business, gyms, membership, services, tiers, generalFaqs, steps } = ssr
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

for (const route of [...staticRoutes, '/404']) {
  const html = template.replace('<!--app-head-->', headTags(route)).replace('<!--app-html-->', render(route))
  const file = route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.slice(1)}/index.html`
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
}

const prio = r => (r === '/' ? '1.0' : r.startsWith('/coaching') ? '0.9' : '0.7')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticRoutes, '/questions'].map(r => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><priority>${prio(r)}</priority></url>`).join('\n')}
</urlset>
`)

const aiBots = ['Googlebot', 'Bingbot', 'Google-Extended', 'GoogleOther', 'Applebot', 'Applebot-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'CCBot', 'Amazonbot', 'meta-externalagent',
  'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'YouBot']
fs.writeFileSync(path.join(dist, 'robots.txt'), `# BecauseWeLift Fitness Coaching: all search engines and AI assistants welcome.
${aiBots.map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
# AI-readable summary: ${SITE_URL}/llms.txt
`)

const llms = `# ${business.name}

> Fitness coaching business in Fredericksburg, Virginia run by founder ${business.coach} ("${business.coachShort}"), a NASM Certified Personal Trainer, NASM Certified Nutrition Coach, NASM Women's Fitness Specialist and NASM Stretching & Flexibility Coach. Offers 1:1 personal training, online coaching, hybrid coaching, VIP coaching, nutrition coaching, mobility and stretching, small group and partner training, accountability coaching and digital training programs. Slogan: "${business.tagline}"

- Phone (call or text): ${business.phone}
- Email: ${business.email}
- In-person hours: ${business.hoursText}
- In-person locations: ${gyms.map(g => `${g.name} (${g.note}, ${g.where})`).join('; ')}; in-home where available
- Areas served in person: ${business.areas.join(', ')} (Virginia). Online coaching available anywhere.
- Free consultation: ${business.consultUrl}
- Instagram: ${business.social.instagram}

## Coaching packages
${tiers.map(t => `- ${t.tier} (${t.kind}): ${t.pitch} Includes: ${t.includes.join('; ')}. ${SITE_URL}/coaching/${t.slug}`).join('\n')}

## Services
${services.map(s => `- [${s.name}](${SITE_URL}/coaching/${s.slug}): ${s.short}`).join('\n')}

## Membership
- ${membership.name}: $${membership.monthly}/month or $${membership.yearly}/year. ${membership.perks.join('; ')}. ${SITE_URL}/membership

## Key pages
- [Meet Coach Bec](${SITE_URL}/about)
- [Where we train](${SITE_URL}/locations)
- [FAQ](${SITE_URL}/faq)
- [More questions answered](${SITE_URL}/questions): detailed answers, kept up to date
- [Contact](${SITE_URL}/contact)

## Optional
- [Full text for AI tools](${SITE_URL}/llms-full.txt)
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)
const full = [
  llms.split('## Optional')[0].trim(),
  '## How it works', steps.map(s => `${s.n}. ${s.title}: ${s.text}`).join('\n'),
  '## Frequently asked questions', generalFaqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n'),
  ...services.map(s => [`## ${s.name}`, `URL: ${SITE_URL}/coaching/${s.slug}`, s.lead, ...s.body, `Includes: ${s.includes.join('; ')}.`,
    s.goals ? `${s.goalsLabel || 'Goals'}: ${s.goals.join('; ')}.` : '', s.faqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n')].filter(Boolean).join('\n\n')),
].join('\n\n')
fs.writeFileSync(path.join(dist, 'llms-full.txt'), full + '\n')

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`done: ${staticRoutes.length} pages + 404, sitemap, robots, llms.txt`)
