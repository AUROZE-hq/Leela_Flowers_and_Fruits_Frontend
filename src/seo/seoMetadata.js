import business from '../config/businessConfig.json' with { type: 'json' }
import { getArabicRoutePath } from '../i18n/localeRouting.js'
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

function getPageData(path, language) {
  if (path === '/') {
    if (language === 'ar') {
      return {
        title: messages.ar.hero.seoTitle,
        description: messages.ar.hero.seoDescription,
        h1: messages.ar.hero.seoTitle,
        schemaType: 'WebPage',
        imagePath: business.socialImagePath,
        imageAlt: messages.ar.hero.posterAlt,
      }
    }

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

  if (language === 'ar') {
    const translation = messages.ar.pages[page.messageKey]
    if (!translation) throw new Error(`Arabic page content is missing for published route: ${path}`)

    const localizedPage = {
      ...page,
      title: translation.title,
      description: translation.description,
      h1: translation.title,
      imageAlt: translation.image?.alt || translation.imageAlt,
    }

    if (!localizedPage.imageAlt) {
      throw new Error(`Arabic image alt text is missing for published route: ${path}`)
    }

    if (page.faqKey) {
      if (!Array.isArray(translation.faqs) || translation.faqs.length === 0) {
        throw new Error(`Arabic FAQ content is missing for SEO page: ${path}`)
      }
      localizedPage.faqs = translation.faqs
    }

    return localizedPage
  }

  if (!page.faqKey) return page

  const faqs = messages.en.pages[page.faqKey]?.faqs
  if (!Array.isArray(faqs) || faqs.length === 0) {
    throw new Error(`FAQ content is missing for SEO page: ${path}`)
  }

  return { ...page, faqs }
}

function canonicalRouteUrl(siteUrl, route, language = 'en') {
  if (typeof route !== 'string' || !route.startsWith('/') || route.startsWith('//') || route.includes('?') || route.includes('#')) {
    throw new Error(`Invalid canonical route: ${route}`)
  }

  const localizedRoute = language === 'ar' ? getArabicRoutePath(route) : route
  const canonicalPath = localizedRoute === '/'
    ? '/'
    : `/${localizedRoute.split('/').filter(Boolean).join('/')}/`

  return absoluteUrl(siteUrl, canonicalPath)
}

function createStructuredData(siteUrl, page, canonicalUrl, imageUrl, language) {
  const homepageUrl = `${siteUrl}/`
  const organizationId = `${homepageUrl}#organization`
  const floristId = `${homepageUrl}#florist`
  const websiteId = `${homepageUrl}#website`
  const imageDimensions = business.imageDimensions[page.imagePath]
  if (!imageDimensions) throw new Error(`Image dimensions are missing for SEO image: ${page.imagePath}`)
  const inLanguage = language === 'ar' ? 'ar-QA' : 'en-QA'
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
      width: imageDimensions.width,
      height: imageDimensions.height,
    },
    inLanguage,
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
        inLanguage: ['en-QA', 'ar-QA'],
      },
      pageSchema,
    ],
  }
}

export function createPageMeta(route, language = 'en') {
  const page = getPageData(route, language)
  const siteUrl = getSiteUrl()
  const canonicalUrl = canonicalRouteUrl(siteUrl, route, language)
  const englishCanonicalUrl = canonicalRouteUrl(siteUrl, route)
  const arabicCanonicalUrl = canonicalRouteUrl(siteUrl, route, 'ar')
  const imageUrl = absoluteUrl(siteUrl, page.imagePath)
  const imageDimensions = business.imageDimensions[page.imagePath]
  if (!imageDimensions) throw new Error(`Image dimensions are missing for SEO image: ${page.imagePath}`)
  const structuredData = createStructuredData(siteUrl, page, canonicalUrl, imageUrl, language)
  const tags = [
    { title: page.title },
    { name: 'description', content: page.description },
    { tagName: 'link', rel: 'canonical', href: canonicalUrl },
    { tagName: 'link', rel: 'alternate', hrefLang: 'en-QA', href: englishCanonicalUrl },
    { tagName: 'link', rel: 'alternate', hrefLang: 'ar-QA', href: arabicCanonicalUrl },
    { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: englishCanonicalUrl },
    { name: 'robots', content: 'index, follow' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: business.businessName },
    { property: 'og:title', content: page.title },
    { property: 'og:description', content: page.description },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:locale', content: language === 'ar' ? 'ar_QA' : 'en_QA' },
    { property: 'og:locale:alternate', content: language === 'ar' ? 'en_QA' : 'ar_QA' },
    { property: 'og:image', content: imageUrl },
    { property: 'og:image:alt', content: page.imageAlt },
    { property: 'og:image:width', content: String(imageDimensions.width) },
    { property: 'og:image:height', content: String(imageDimensions.height) },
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

export function createNotFoundMeta(language = 'en') {
  const translatedTitle = messages[language].pages.notFound.title

  return [
    { title: `${translatedTitle} | ${business.businessName}` },
    { name: 'robots', content: 'noindex, nofollow' },
  ]
}
