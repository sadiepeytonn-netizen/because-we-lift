import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
export { headTags, staticRoutes } from './seo/meta.js'
export { SITE_URL, business, gyms, membership } from './data/business.js'
export { services, tiers } from './data/services.js'
export { generalFaqs, steps } from './data/content.js'

export function render(url) {
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>)
}
