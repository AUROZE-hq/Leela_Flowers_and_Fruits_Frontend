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

export function createHomepageStructuredData(config) {
  const homepageUrl = `${config.siteUrl}/`
  const organizationId = `${homepageUrl}#organization`
  const businessId = `${homepageUrl}#florist`
  const websiteId = `${homepageUrl}#website`
  const imageUrl = absoluteUrl(config.siteUrl, config.socialImagePath)
  const logoUrl = absoluteUrl(config.siteUrl, config.logoPath)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: config.businessName,
        url: homepageUrl,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
        sameAs: [config.instagramUrl],
      },
      {
        '@type': 'Florist',
        '@id': businessId,
        name: config.businessName,
        url: homepageUrl,
        description: config.homepageDescription,
        image: imageUrl,
        logo: logoUrl,
        email: config.emailAddress,
        telephone: config.whatsappNumber,
        address: {
          '@type': 'PostalAddress',
          addressLocality: config.primaryCity,
          addressCountry: config.countryCode,
        },
        sameAs: [config.instagramUrl],
        parentOrganization: { '@id': organizationId },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: homepageUrl,
        name: config.businessName,
        publisher: { '@id': organizationId },
        inLanguage: 'en',
      },
      {
        '@type': 'WebPage',
        '@id': `${homepageUrl}#webpage`,
        url: homepageUrl,
        name: config.homepageTitle,
        description: config.homepageDescription,
        isPartOf: { '@id': websiteId },
        about: { '@id': businessId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
        },
        inLanguage: 'en',
      },
    ],
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

export function createSeoHeadHtml(config, verification = {}) {
  const homepageUrl = `${config.siteUrl}/`
  const imageUrl = absoluteUrl(config.siteUrl, config.socialImagePath)
  const schema = JSON.stringify(createHomepageStructuredData(config)).replace(/</g, '\\u003c')
  const tags = [
    `<title>${escapeHtml(config.homepageTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(config.homepageDescription)}" />`,
    `<link rel="canonical" href="${escapeHtml(homepageUrl)}" />`,
    '<meta name="robots" content="index, follow" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(config.businessName)}" />`,
    `<meta property="og:title" content="${escapeHtml(config.homepageTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(config.homepageDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(homepageUrl)}" />`,
    `<meta property="og:locale" content="en_QA" />`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(config.homepageImageAlt)}" />`,
    '<meta property="og:image:width" content="1365" />',
    '<meta property="og:image:height" content="768" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(config.homepageTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(config.homepageDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(config.homepageImageAlt)}" />`,
  ]

  if (verification.google) {
    tags.push(`<meta name="google-site-verification" content="${escapeHtml(verification.google)}" />`)
  }

  if (verification.bing) {
    tags.push(`<meta name="msvalidate.01" content="${escapeHtml(verification.bing)}" />`)
  }

  tags.push(`<script type="application/ld+json">${schema}</script>`)
  return tags.join('\n    ')
}
