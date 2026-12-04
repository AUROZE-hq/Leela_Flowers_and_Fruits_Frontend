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
const uniqueRoutes = [...new Set(business.publishedRoutes)]

if (!uniqueRoutes.includes('/')) {
  throw new Error('The published route list must include the homepage route "/".')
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
  ...uniqueRoutes.map(route => `  <url><loc>${escapeXml(canonicalRouteUrl(route))}</loc></url>`),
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
