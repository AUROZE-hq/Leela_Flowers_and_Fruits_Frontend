import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { normalizeSiteUrl } from '../src/seo/seoMetadata.js'
import { messages } from '../src/i18n/messages.js'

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
      h1: business.homepageH1,
      imagePath: business.socialImagePath,
      imageAlt: business.homepageImageAlt,
      schemaType: 'WebPage',
    }
  }

  const page = business.seoPages[route]
  if (!page?.faqKey) return page

  return { ...page, faqs: messages.en.pages[page.faqKey]?.faqs }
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
  assert.ok(title.includes(page.h1), `${route} title must include its primary H1 target`)

  const description = findMeta(html, 'name', 'description')
  assert.equal(decodeHtml(description?.content || ''), page.description, `${route} has the wrong description`)
  const robotsTags = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(match => htmlAttributes(match[0]))
    .filter(attributes => attributes.name === 'robots')
  assert.equal(robotsTags.length, 1, `${route} must have exactly one robots directive`)
  assert.equal(robotsTags[0].content, 'index, follow', `${route} has the wrong robots directive`)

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
  assert.equal(decodeHtml(findMeta(html, 'name', 'twitter:title')?.content || ''), page.title, `${route} has the wrong Twitter title`)
  assert.equal(decodeHtml(findMeta(html, 'name', 'twitter:description')?.content || ''), page.description, `${route} has the wrong Twitter description`)

  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => textContent(match[1]))
  assert.equal(headings.length, 1, `${route} must have exactly one H1`)
  assert.equal(headings[0], page.h1, `${route} has the wrong H1`)
  assert.ok([...html.matchAll(/<h2\b/gi)].length > 0, `${route} is missing an H2 heading`)
  assert.ok([...html.matchAll(/<h3\b/gi)].length > 0, `${route} is missing an H3 heading`)
  assert.ok(decodeHtml(html).includes(page.description.slice(0, 40)), `${route} is missing meaningful initial page content`)

  const jsonLdScripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)]
  assert.equal(jsonLdScripts.length, 1, `${route} must have exactly one JSON-LD script`)
  const jsonLdSource = jsonLdScripts[0][1]
  const jsonLd = JSON.parse(jsonLdSource)
  const schemaTypes = jsonLd['@graph'].map(node => node['@type'])
  assert.ok(schemaTypes.includes('Organization'), `${route} is missing Organization structured data`)
  assert.ok(schemaTypes.includes('Florist'), `${route} is missing Florist structured data`)
  assert.ok(schemaTypes.includes('WebSite'), `${route} is missing WebSite structured data`)
  const pageSchema = jsonLd['@graph'].find(node => node['@id'] === `${expectedCanonical}#webpage`)
  const pageSchemaTypes = Array.isArray(pageSchema?.['@type']) ? pageSchema['@type'] : [pageSchema?.['@type']]
  assert.ok(pageSchemaTypes.includes(page.schemaType), `${route} has the wrong page structured data type`)

  const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => htmlAttributes(match[0]))
  assert.ok(imageTags.every(attributes => attributes.alt !== undefined), `${route} has an image without an alt attribute`)
  if (page.faqKey) {
    assert.ok(imageTags.some(attributes => attributes.src === page.imagePath && attributes.alt === page.imageAlt), `${route} is missing its configured content image`)
    assert.ok(Array.isArray(page.faqs) && page.faqs.length > 0, `${route} must have visible FAQ content`)
    assert.ok(pageSchemaTypes.includes('FAQPage'), `${route} is missing FAQPage structured data`)
    assert.deepEqual(
      pageSchema.mainEntity?.map(item => ({
        question: item.name,
        answer: item.acceptedAnswer?.text,
      })),
      page.faqs.map(faq => ({
        question: faq.question,
        answer: faq.answer,
      })),
      `${route} FAQ structured data must match visible FAQ content`,
    )
    for (const faq of page.faqs) {
      assert.ok(decodeHtml(html).includes(faq.question), `${route} is missing visible FAQ question "${faq.question}"`)
      assert.ok(decodeHtml(html).includes(faq.answer), `${route} is missing visible FAQ answer for "${faq.question}"`)
    }
  } else {
    assert.ok(!pageSchemaTypes.includes('FAQPage'), `${route} must not include FAQPage structured data without FAQs`)
  }
  if (route !== '/') {
    assert.ok(html.includes('aria-label="Related Leela Flowers and Fruits pages"'), `${route} is missing contextual internal links`)
  }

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
const sitemapLocations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
assert.deepEqual(
  sitemapLocations,
  business.publishedRoutes.map(canonicalUrl),
  'Sitemap must contain exactly the published canonical URLs in route order',
)
assert.ok(!sitemap.includes('/not-found'), 'Not Found must not appear in the sitemap')

const robots = await readFile(resolve(publicDirectory, 'robots.txt'), 'utf8')
assert.ok(robots.includes('User-agent: *'), 'robots.txt must define the default user agent')
assert.ok(robots.includes('Allow: /'), 'robots.txt must allow published pages')
assert.ok(!/^Disallow:\s*\/\s*$/m.test(robots), 'robots.txt must not block the entire site')
assert.deepEqual(
  [...robots.matchAll(/^Sitemap:\s*(.+)$/gm)].map(match => match[1]),
  [`${siteUrl}/sitemap.xml`],
  'robots.txt must reference exactly the configured sitemap URL',
)

console.info(`Validated static HTML, metadata, content, and structured data for ${business.publishedRoutes.length} routes.`)
