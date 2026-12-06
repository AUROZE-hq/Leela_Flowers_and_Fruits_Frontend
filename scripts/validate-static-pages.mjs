import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { normalizeSiteUrl } from '../src/seo/seoMetadata.js'
import { getArabicRoutePath, getLocalizedPath } from '../src/i18n/localeRouting.js'
import { messages } from '../src/i18n/messages.js'

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
const publicDirectory = resolve(projectRoot, 'public')
const clientDirectory = resolve(projectRoot, 'build/client')
const business = JSON.parse(await readFile(resolve(projectRoot, 'src/config/businessConfig.json'), 'utf8'))
const env = loadEnv('production', projectRoot, '')
const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL?.trim() || business.siteUrl)

function pageData(route, language) {
  if (route === '/') {
    if (language === 'ar') {
      return {
        title: messages.ar.hero.seoTitle,
        description: messages.ar.hero.seoDescription,
        h1: messages.ar.hero.seoTitle,
        imagePath: business.socialImagePath,
        imageAlt: messages.ar.hero.posterAlt,
        schemaType: 'WebPage',
        language,
      }
    }

    return {
      title: business.homepageTitle,
      description: business.homepageDescription,
      h1: business.homepageH1,
      imagePath: business.socialImagePath,
      imageAlt: business.homepageImageAlt,
      schemaType: 'WebPage',
      language,
    }
  }

  const page = business.seoPages[route]
  const translation = messages[language].pages[page?.messageKey]
  assert.ok(translation, `${route} is missing ${language} page content`)

  return {
    ...page,
    title: language === 'ar' ? translation.title : page.title,
    description: language === 'ar' ? translation.description : page.description,
    h1: language === 'ar' ? translation.title : page.h1,
    imageAlt: language === 'ar' ? translation.image?.alt || translation.imageAlt : page.imageAlt,
    relatedLinksLabel: translation.relatedLinksLabel,
    relatedLinks: translation.relatedLinks || [],
    faqs: page.faqKey ? translation.faqs : undefined,
    language,
  }
}

function htmlAttributes(tag) {
  const attributes = {}
  for (const match of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) {
    attributes[match[1].toLowerCase()] = match[2]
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

function canonicalUrl(route, language = 'en') {
  const localizedRoute = language === 'ar' ? getArabicRoutePath(route) : route
  if (localizedRoute === '/') return `${siteUrl}/`
  return `${siteUrl}/${localizedRoute.split('/').filter(Boolean).join('/')}/`
}

const variants = [
  ...business.publishedRoutes.map(route => ({ route, language: 'en' })),
  ...business.publishedRoutes.map(route => ({ route, language: 'ar' })),
]
const titles = []
const descriptions = []
const canonicals = []

for (const { route, language } of variants) {
  const page = pageData(route, language)
  assert.ok(page, `Missing SEO configuration for ${route}`)

  const relativePath = route === '/'
    ? 'index.html'
    : `${route.slice(1).split('/').filter(Boolean).join('/')}/index.html`
  const localeDirectory = language === 'ar' ? 'ar' : ''
  const htmlPath = resolve(clientDirectory, localeDirectory, relativePath)
  const html = await readFile(htmlPath, 'utf8')
  const expectedCanonical = canonicalUrl(route, language)
  const expectedImage = new URL(page.imagePath, `${siteUrl}/`).toString()
  const expectedLanguage = language === 'ar' ? 'ar-QA' : 'en-QA'
  const englishAlternate = canonicalUrl(route)
  const arabicAlternate = canonicalUrl(route, 'ar')
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0]
  const htmlAttributesMap = htmlAttributes(htmlTag || '')

  const title = textContent(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '')
  assert.equal(title, page.title, `${language}:${route} has the wrong title`)
  assert.ok(title.includes(page.h1), `${language}:${route} title must include its primary H1 target`)
  assert.equal(htmlAttributesMap.lang, language, `${language}:${route} has the wrong HTML language`)
  assert.equal(htmlAttributesMap.dir, language === 'ar' ? 'rtl' : 'ltr', `${language}:${route} has the wrong text direction`)

  const description = findMeta(html, 'name', 'description')
  assert.equal(decodeHtml(description?.content || ''), page.description, `${language}:${route} has the wrong description`)
  const robotsTags = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(match => htmlAttributes(match[0]))
    .filter(attributes => attributes.name === 'robots')
  assert.equal(robotsTags.length, 1, `${language}:${route} must have exactly one robots directive`)
  assert.equal(robotsTags[0].content, 'index, follow', `${language}:${route} has the wrong robots directive`)

  const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(match => htmlAttributes(match[0]))
    .filter(attributes => attributes.rel === 'canonical')
  assert.equal(canonicalTags.length, 1, `${language}:${route} must have exactly one canonical URL`)
  assert.equal(canonicalTags[0].href, expectedCanonical, `${language}:${route} has the wrong canonical URL`)

  assert.equal(decodeHtml(findMeta(html, 'property', 'og:title')?.content || ''), page.title, `${language}:${route} has the wrong Open Graph title`)
  assert.equal(decodeHtml(findMeta(html, 'property', 'og:description')?.content || ''), page.description, `${language}:${route} has the wrong Open Graph description`)
  assert.equal(findMeta(html, 'property', 'og:image')?.content, expectedImage, `${language}:${route} has the wrong Open Graph image`)
  assert.equal(findMeta(html, 'property', 'og:url')?.content, expectedCanonical, `${language}:${route} has the wrong Open Graph URL`)
  assert.equal(decodeHtml(findMeta(html, 'property', 'og:image:alt')?.content || ''), page.imageAlt, `${language}:${route} has the wrong Open Graph image alt text`)
  assert.equal(findMeta(html, 'property', 'og:locale')?.content, language === 'ar' ? 'ar_QA' : 'en_QA', `${language}:${route} has the wrong Open Graph locale`)
  assert.equal(findMeta(html, 'property', 'og:image:width')?.content, String(business.imageDimensions[page.imagePath].width), `${language}:${route} has the wrong Open Graph image width`)
  assert.equal(findMeta(html, 'property', 'og:image:height')?.content, String(business.imageDimensions[page.imagePath].height), `${language}:${route} has the wrong Open Graph image height`)
  assert.equal(decodeHtml(findMeta(html, 'name', 'twitter:title')?.content || ''), page.title, `${language}:${route} has the wrong Twitter title`)
  assert.equal(decodeHtml(findMeta(html, 'name', 'twitter:description')?.content || ''), page.description, `${language}:${route} has the wrong Twitter description`)

  const alternateTags = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(match => htmlAttributes(match[0]))
    .filter(attributes => attributes.rel === 'alternate')
  assert.deepEqual(
    alternateTags.map(attributes => [attributes.hreflang, attributes.href]),
    [
      ['en-QA', englishAlternate],
      ['ar-QA', arabicAlternate],
      ['x-default', englishAlternate],
    ],
    `${language}:${route} has incorrect or non-reciprocal hreflang links`,
  )

  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => textContent(match[1]))
  assert.equal(headings.length, 1, `${language}:${route} must have exactly one H1`)
  assert.equal(headings[0], page.h1, `${language}:${route} has the wrong H1`)
  assert.ok([...html.matchAll(/<h2\b/gi)].length > 0, `${language}:${route} is missing an H2 heading`)
  assert.ok([...html.matchAll(/<h3\b/gi)].length > 0, `${language}:${route} is missing an H3 heading`)
  assert.ok(decodeHtml(html).includes(page.description.slice(0, 40)), `${language}:${route} is missing meaningful initial page content`)

  const jsonLdScripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)]
  assert.equal(jsonLdScripts.length, 1, `${language}:${route} must have exactly one JSON-LD script`)
  const jsonLdSource = jsonLdScripts[0][1]
  const jsonLd = JSON.parse(jsonLdSource)
  const schemaTypes = jsonLd['@graph'].map(node => node['@type'])
  assert.ok(schemaTypes.includes('Organization'), `${language}:${route} is missing Organization structured data`)
  assert.ok(schemaTypes.includes('Florist'), `${language}:${route} is missing Florist structured data`)
  assert.ok(schemaTypes.includes('WebSite'), `${language}:${route} is missing WebSite structured data`)
  const identitySchemas = jsonLd['@graph'].filter(node => ['Organization', 'Florist'].includes(node['@type']))
  assert.ok(identitySchemas.every(node => !('address' in node)), `${language}:${route} must not publish an unconfirmed business address`)
  const websiteSchema = jsonLd['@graph'].find(node => node['@type'] === 'WebSite')
  assert.deepEqual(websiteSchema.inLanguage, ['en-QA', 'ar-QA'], `${language}:${route} has incorrect WebSite languages`)
  const pageSchema = jsonLd['@graph'].find(node => node['@id'] === `${expectedCanonical}#webpage`)
  const pageSchemaTypes = Array.isArray(pageSchema?.['@type']) ? pageSchema['@type'] : [pageSchema?.['@type']]
  assert.ok(pageSchemaTypes.includes(page.schemaType), `${language}:${route} has the wrong page structured data type`)
  assert.equal(pageSchema.inLanguage, expectedLanguage, `${language}:${route} has the wrong structured-data language`)
  assert.equal(pageSchema.url, expectedCanonical, `${language}:${route} has the wrong structured-data URL`)
  assert.equal(pageSchema.name, page.title, `${language}:${route} has the wrong structured-data name`)
  assert.equal(pageSchema.description, page.description, `${language}:${route} has the wrong structured-data description`)
  assert.equal(pageSchema.primaryImageOfPage.url, expectedImage, `${language}:${route} has the wrong structured-data image`)
  assert.equal(pageSchema.primaryImageOfPage.width, business.imageDimensions[page.imagePath].width, `${language}:${route} has the wrong structured-data image width`)
  assert.equal(pageSchema.primaryImageOfPage.height, business.imageDimensions[page.imagePath].height, `${language}:${route} has the wrong structured-data image height`)

  const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => htmlAttributes(match[0]))
  const sourceTags = [...html.matchAll(/<source\b[^>]*>/gi)].map(match => htmlAttributes(match[0]))
  assert.ok(imageTags.every(attributes => attributes.alt !== undefined), `${language}:${route} has an image without an alt attribute`)
  assert.ok(imageTags.every(attributes => Number(attributes.width) > 0 && Number(attributes.height) > 0), `${language}:${route} has an image without intrinsic dimensions`)
  for (const image of imageTags) {
    if (image.src?.startsWith('/images/')) await access(resolve(publicDirectory, image.src.slice(1)))
  }
  for (const source of sourceTags) {
    const imagePath = source.srcset?.split(/\s+/)[0]
    if (imagePath?.startsWith('/images/')) await access(resolve(publicDirectory, imagePath.slice(1)))
  }
  if (page.faqKey) {
    const hasConfiguredImage = imageTags.some(attributes => attributes.src === page.imagePath && attributes.alt === page.imageAlt)
      || (sourceTags.some(attributes => attributes.srcset === page.imagePath)
        && imageTags.some(attributes => attributes.alt === page.imageAlt))
    assert.ok(hasConfiguredImage, `${language}:${route} is missing its configured content image`)
    assert.ok(Array.isArray(page.faqs) && page.faqs.length > 0, `${language}:${route} must have visible FAQ content`)
    assert.ok(pageSchemaTypes.includes('FAQPage'), `${language}:${route} is missing FAQPage structured data`)
    assert.deepEqual(
      pageSchema.mainEntity?.map(item => ({
        question: item.name,
        answer: item.acceptedAnswer?.text,
      })),
      page.faqs.map(faq => ({
        question: faq.question,
        answer: faq.answer,
      })),
      `${language}:${route} FAQ structured data must match visible FAQ content`,
    )
    for (const faq of page.faqs) {
      assert.ok(decodeHtml(html).includes(faq.question), `${language}:${route} is missing visible FAQ question "${faq.question}"`)
      assert.ok(decodeHtml(html).includes(faq.answer), `${language}:${route} is missing visible FAQ answer for "${faq.question}"`)
    }
  } else {
    assert.ok(!pageSchemaTypes.includes('FAQPage'), `${language}:${route} must not include FAQPage structured data without FAQs`)
  }
  if (route !== '/' && page.relatedLinks?.length > 0) {
    assert.ok(html.includes(`aria-label="${page.relatedLinksLabel}"`), `${language}:${route} is missing contextual internal links`)
    for (const link of page.relatedLinks) {
      assert.ok(html.includes(`href="${getLocalizedPath(link.href, language)}"`), `${language}:${route} is missing localized internal link ${link.href}`)
    }
  }

  await access(resolve(publicDirectory, page.imagePath.slice(1)))
  assert.ok(business.imageDimensions[page.imagePath], `${language}:${route} is missing intrinsic image dimensions`)
  titles.push(title)
  descriptions.push(decodeHtml(description.content))
  canonicals.push(canonicalTags[0].href)
}

assert.equal(new Set(titles).size, titles.length, 'Published page titles must be unique')
assert.equal(new Set(descriptions).size, descriptions.length, 'Published page descriptions must be unique')
assert.equal(new Set(canonicals).size, canonicals.length, 'Published canonical URLs must be unique')
assert.ok(!business.publishedRoutes.some(route => route === '*' || route.includes('not-found')), 'Not Found must not be published')

const sitemap = await readFile(resolve(publicDirectory, 'sitemap.xml'), 'utf8')
const sitemapRows = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1])
const sitemapLocations = sitemapRows.map(row => row.match(/<loc>(.*?)<\/loc>/)?.[1] || '')
assert.deepEqual(
  sitemapLocations,
  variants.map(({ route, language }) => canonicalUrl(route, language)),
  'Sitemap must contain exactly the published English and Arabic canonical URLs in route order',
)
assert.ok(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'), 'Sitemap must declare the XHTML namespace')
assert.ok(sitemapRows.every((row, index) => {
  const route = variants[index].route
  const englishUrl = canonicalUrl(route)
  const arabicUrl = canonicalUrl(route, 'ar')
  return row.includes(`hreflang="en-QA" href="${englishUrl}"`)
    && row.includes(`hreflang="ar-QA" href="${arabicUrl}"`)
    && row.includes(`hreflang="x-default" href="${englishUrl}"`)
}), 'Sitemap hreflang alternates must be reciprocal for each translated route')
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

console.info(`Validated static HTML, metadata, language alternates, content, and structured data for ${variants.length} routes.`)
