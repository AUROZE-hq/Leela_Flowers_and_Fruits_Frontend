import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { normalizeSiteUrl } from '../src/seo/seoMetadata.js'
import { getArabicRoutePath } from '../src/i18n/localeRouting.js'
import { messages } from '../src/i18n/messages.js'

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
const businessPath = resolve(projectRoot, 'src/config/businessConfig.json')
const publicDirectory = resolve(projectRoot, 'public')
const business = JSON.parse(await readFile(businessPath, 'utf8'))
const env = loadEnv('production', projectRoot, '')
const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL?.trim() || business.siteUrl)
const routes = business.publishedRoutes
const routeSet = new Set(routes)

if (!Array.isArray(routes) || !routeSet.has('/')) {
  throw new Error('The published route list must include the homepage route "/".')
}

if (routeSet.size !== routes.length) {
  throw new Error('The published route list contains duplicate paths.')
}

if (routeSet.has('*') || routeSet.has('/404') || routeSet.has('/not-found')) {
  throw new Error('Not Found routes must not be included in the published route list.')
}

const seoRoutes = Object.keys(business.seoPages || {})
const missingSeoRoutes = routes.filter(route => route !== '/' && !seoRoutes.includes(route))
const unpublishedSeoRoutes = seoRoutes.filter(route => !routeSet.has(route))

if (missingSeoRoutes.length || unpublishedSeoRoutes.length) {
  throw new Error(
    `Published routes and SEO metadata routes must match. Missing metadata: ${missingSeoRoutes.join(', ') || 'none'}; unpublished metadata: ${unpublishedSeoRoutes.join(', ') || 'none'}.`,
  )
}

const pages = routes.map(route => route === '/'
  ? {
      title: business.homepageTitle,
      description: business.homepageDescription,
    }
  : business.seoPages[route])
const arabicPages = routes.map(route => {
  if (route === '/') {
    return {
      title: messages.ar.hero.seoTitle,
      description: messages.ar.hero.seoDescription,
    }
  }

  const page = business.seoPages[route]
  const translation = messages.ar.pages[page.messageKey]
  if (!translation) throw new Error(`Arabic page content is missing for published route: ${route}`)

  return {
    title: translation.title,
    description: translation.description,
  }
})
const titles = [...pages, ...arabicPages].map(page => page.title)
const descriptions = [...pages, ...arabicPages].map(page => page.description)

if (new Set(titles).size !== titles.length || new Set(descriptions).size !== descriptions.length) {
  throw new Error('Published pages must have unique SEO titles and descriptions.')
}

function canonicalRouteUrl(route, language = 'en') {
  if (typeof route !== 'string' || !route.startsWith('/') || route.startsWith('//') || route.includes('?') || route.includes('#')) {
    throw new Error(`Invalid published sitemap route: ${route}`)
  }

  const localizedRoute = language === 'ar' ? getArabicRoutePath(route) : route
  if (localizedRoute === '/') return `${siteUrl}/`
  const normalizedPath = localizedRoute.split('/').filter(Boolean).join('/')
  return `${siteUrl}/${normalizedPath}/`
}

function escapeXml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  })[character])
}

function sitemapRow(route, language) {
  const routeUrl = canonicalRouteUrl(route, language)
  const englishUrl = canonicalRouteUrl(route)
  const arabicUrl = canonicalRouteUrl(route, 'ar')
  const alternates = [
    `<xhtml:link rel="alternate" hreflang="en-QA" href="${escapeXml(englishUrl)}"/>`,
    `<xhtml:link rel="alternate" hreflang="ar-QA" href="${escapeXml(arabicUrl)}"/>`,
    `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(englishUrl)}"/>`,
  ].join('')

  return `  <url><loc>${escapeXml(routeUrl)}</loc>${alternates}</url>`
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...routes.map(route => sitemapRow(route, 'en')),
  ...routes.map(route => sitemapRow(route, 'ar')),
  '</urlset>',
  '',
].join('\n')

const robots = [
  'User-agent: *',
  'Allow: /',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n')

await Promise.all([
  writeFile(resolve(publicDirectory, 'sitemap.xml'), sitemap, 'utf8'),
  writeFile(resolve(publicDirectory, 'robots.txt'), robots, 'utf8'),
])

console.info(`Generated sitemap.xml and robots.txt for ${siteUrl}`)
