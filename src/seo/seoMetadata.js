import business from '../config/businessConfig.json' with { type: 'json' }
import { messages } from '../i18n/messages.js'

function absoluteUrl(siteUrl, path) {
  return new URL(path, `${siteUrl}/`).toString()
}

export function normalizeSiteUrl(value) {
  let url

  try {
    url = new URL(value)
  } catch {
    throw new Error(`Invalid production site URL: ${value}`)
  }

  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Production site URL must be an http(s) origin without a path, query, or fragment.')
  }

  return url.origin
}

function getSiteUrl() {
  const configuredUrl = import.meta.env.VITE_SITE_URL?.trim() || business.siteUrl
  return normalizeSiteUrl(configuredUrl)
}

function getPageData(path) {
  if (path === '/') {
    return {
      title: business.homepageTitle,
      description: business.homepageDescription,
      h1: business.homepageH1,
      schemaType: 'WebPage',
      imagePath: business.socialImagePath,
      imageAlt: business.homepageImageAlt,
    }
  }

  const page = business.seoPages[path]
  if (!page) throw new Error(`SEO metadata is missing for published route: ${path}`)
  if (!page.faqKey) return page

  const faqs = messages.en.pages[page.faqKey]?.faqs
  if (!Array.isArray(faqs) || faqs.length === 0) {
    throw new Error(`FAQ content is missing for SEO page: ${path}`)
  }

  return { ...page, faqs }
}

function canonicalRouteUrl(siteUrl, route) {
  if (typeof route !== 'string' || !route.startsWith('/') || route.startsWith('//') || route.includes('?') || route.includes('#')) {
    throw new Error(`Invalid canonical route: ${route}`)
  }

  const canonicalPath = route === '/'
    ? '/'
    : `/${route.split('/').filter(Boolean).join('/')}/`

  return absoluteUrl(siteUrl, canonicalPath)
}

function createStructuredData(siteUrl, page, canonicalUrl, imageUrl) {
  const homepageUrl = `${siteUrl}/`
  const organizationId = `${homepageUrl}#organization`
  const floristId = `${homepageUrl}#florist`
  const websiteId = `${homepageUrl}#website`
  const pageSchema = {
    '@type': page.faqs?.length ? [page.schemaType, 'FAQPage'] : page.schemaType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': floristId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: imageUrl,
    },
    inLanguage: 'en',
  }

  if (page.faqs?.length) {
    pageSchema.mainEntity = page.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    }))
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: business.businessName,
        url: homepageUrl,
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl(siteUrl, business.logoPath),
        },
        sameAs: [business.instagramUrl],
      },
      {
        '@type': 'Florist',
        '@id': floristId,
        name: business.businessName,
        url: homepageUrl,
        description: business.homepageDescription,
        image: absoluteUrl(siteUrl, business.socialImagePath),
        logo: absoluteUrl(siteUrl, business.logoPath),
        email: business.emailAddress,
        telephone: business.whatsappNumber,
        address: {
          '@type': 'PostalAddress',
          addressLocality: business.primaryCity,
          addressCountry: business.countryCode,
        },
        sameAs: [business.instagramUrl],
        parentOrganization: { '@id': organizationId },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: homepageUrl,
        name: business.businessName,
        publisher: { '@id': organizationId },
        inLanguage: 'en',
      },
      pageSchema,
    ],
  }
}

export function createPageMeta(route) {
  const page = getPageData(route)
  const siteUrl = getSiteUrl()
  const canonicalUrl = canonicalRouteUrl(siteUrl, route)
  const imageUrl = absoluteUrl(siteUrl, page.imagePath)
  const structuredData = createStructuredData(siteUrl, page, canonicalUrl, imageUrl)
  const tags = [
    { title: page.title },
    { name: 'description', content: page.description },
    { tagName: 'link', rel: 'canonical', href: canonicalUrl },
    { name: 'robots', content: 'index, follow' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: business.businessName },
    { property: 'og:title', content: page.title },
    { property: 'og:description', content: page.description },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:locale', content: 'en_QA' },
    { property: 'og:image', content: imageUrl },
    { property: 'og:image:alt', content: page.imageAlt },
    { property: 'og:image:width', content: '1365' },
    { property: 'og:image:height', content: '768' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: page.title },
    { name: 'twitter:description', content: page.description },
    { name: 'twitter:image', content: imageUrl },
    { name: 'twitter:image:alt', content: page.imageAlt },
    { 'script:ld+json': structuredData },
  ]

  const verification = {
    google: import.meta.env.VITE_GOOGLE_SITE_VERIFICATION?.trim(),
    bing: import.meta.env.VITE_BING_SITE_VERIFICATION?.trim(),
  }

  if (verification.google) {
    tags.push({ name: 'google-site-verification', content: verification.google })
  }

  if (verification.bing) {
    tags.push({ name: 'msvalidate.01', content: verification.bing })
  }

  return tags
}

export function createNotFoundMeta() {
  return [
    { title: `Page Not Found | ${business.businessName}` },
    { name: 'robots', content: 'noindex, nofollow' },
  ]
}
