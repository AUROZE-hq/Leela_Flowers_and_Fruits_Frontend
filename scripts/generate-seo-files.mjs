import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { normalizeSiteUrl } from '../src/seo/seoMetadata.js'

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
const titles = pages.map(page => page.title)
const descriptions = pages.map(page => page.description)

if (new Set(titles).size !== titles.length || new Set(descriptions).size !== descriptions.length) {
  throw new Error('Published pages must have unique SEO titles and descriptions.')
}

function canonicalRouteUrl(route) {
  if (typeof route !== 'string' || !route.startsWith('/') || route.startsWith('//') || route.includes('?') || route.includes('#')) {
    throw new Error(`Invalid published sitemap route: ${route}`)
  }

  if (route === '/') return `${siteUrl}/`

  const normalizedPath = route.split('/').filter(Boolean).join('/')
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

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(route => `  <url><loc>${escapeXml(canonicalRouteUrl(route))}</loc></url>`),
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
