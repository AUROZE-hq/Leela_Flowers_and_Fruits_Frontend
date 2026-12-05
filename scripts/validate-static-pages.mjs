import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { normalizeSiteUrl } from '../src/seo/seoMetadata.js'

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
const publicDirectory = resolve(projectRoot, 'public')
const clientDirectory = resolve(projectRoot, 'build/client')
const business = JSON.parse(await readFile(resolve(projectRoot, 'src/config/businessConfig.json'), 'utf8'))
const env = loadEnv('production', projectRoot, '')
const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL?.trim() || business.siteUrl)

function pageData(route) {
  if (route === '/') {
    return {
      title: business.homepageTitle,
      description: business.homepageDescription,
      h1: 'Coming Soon',
      imagePath: business.socialImagePath,
      imageAlt: business.homepageImageAlt,
      schemaType: 'WebPage',
    }
  }

  return business.seoPages[route]
}

function htmlAttributes(tag) {
  const attributes = {}
  for (const match of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) {
    attributes[match[1]] = match[2]
  }
  return attributes
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function textContent(value) {
  return decodeHtml(value.replace(/<[^>]*>/g, '').trim())
}

function findMeta(html, key, value) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => htmlAttributes(match[0]))
  return tags.find(attributes => attributes[key] === value)
}

function canonicalUrl(route) {
  if (route === '/') return `${siteUrl}/`
  return `${siteUrl}/${route.split('/').filter(Boolean).join('/')}/`
}

const titles = []
const descriptions = []
const canonicals = []

for (const route of business.publishedRoutes) {
  const page = pageData(route)
  assert.ok(page, `Missing SEO configuration for ${route}`)

  const relativePath = route === '/'
    ? 'index.html'
    : `${route.slice(1).split('/').filter(Boolean).join('/')}/index.html`
  const htmlPath = resolve(clientDirectory, relativePath)
  const html = await readFile(htmlPath, 'utf8')
  const expectedCanonical = canonicalUrl(route)
  const expectedImage = new URL(page.imagePath, `${siteUrl}/`).toString()

  const title = textContent(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '')
  assert.equal(title, page.title, `${route} has the wrong title`)

  const description = findMeta(html, 'name', 'description')
  assert.equal(decodeHtml(description?.content || ''), page.description, `${route} has the wrong description`)

  const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(match => htmlAttributes(match[0]))
    .filter(attributes => attributes.rel === 'canonical')
  assert.equal(canonicalTags.length, 1, `${route} must have exactly one canonical URL`)
  assert.equal(canonicalTags[0].href, expectedCanonical, `${route} has the wrong canonical URL`)

  assert.equal(decodeHtml(findMeta(html, 'property', 'og:title')?.content || ''), page.title, `${route} has the wrong Open Graph title`)
  assert.equal(decodeHtml(findMeta(html, 'property', 'og:description')?.content || ''), page.description, `${route} has the wrong Open Graph description`)
  assert.equal(findMeta(html, 'property', 'og:image')?.content, expectedImage, `${route} has the wrong Open Graph image`)
  assert.equal(findMeta(html, 'property', 'og:url')?.content, expectedCanonical, `${route} has the wrong Open Graph URL`)
  assert.equal(decodeHtml(findMeta(html, 'property', 'og:image:alt')?.content || ''), page.imageAlt, `${route} has the wrong Open Graph image alt text`)

  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => textContent(match[1]))
  assert.ok(headings.includes(page.h1), `${route} is missing its configured H1 "${page.h1}"`)
  assert.ok(decodeHtml(html).includes(page.description.slice(0, 40)), `${route} is missing meaningful initial page content`)

  const jsonLdSource = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1]
  assert.ok(jsonLdSource, `${route} is missing JSON-LD structured data`)
  const jsonLd = JSON.parse(jsonLdSource)
  const pageSchema = jsonLd['@graph'].find(node => node['@id'] === `${expectedCanonical}#webpage`)
  assert.equal(pageSchema?.['@type'], page.schemaType, `${route} has the wrong page structured data type`)

  await access(resolve(publicDirectory, page.imagePath.slice(1)))
  titles.push(title)
  descriptions.push(decodeHtml(description.content))
  canonicals.push(canonicalTags[0].href)
}

assert.equal(new Set(titles).size, titles.length, 'Published page titles must be unique')
assert.equal(new Set(descriptions).size, descriptions.length, 'Published page descriptions must be unique')
assert.equal(new Set(canonicals).size, canonicals.length, 'Published canonical URLs must be unique')
assert.ok(!business.publishedRoutes.some(route => route === '*' || route.includes('not-found')), 'Not Found must not be published')

const sitemap = await readFile(resolve(publicDirectory, 'sitemap.xml'), 'utf8')
for (const route of business.publishedRoutes) {
  assert.ok(sitemap.includes(`<loc>${canonicalUrl(route)}</loc>`), `Sitemap is missing ${route}`)
}
assert.ok(!sitemap.includes('/not-found'), 'Not Found must not appear in the sitemap')

console.info(`Validated static HTML, metadata, content, and structured data for ${business.publishedRoutes.length} routes.`)
