import business from './businessConfig.json'
import { normalizeSiteUrl } from '../seo/seoMetadata'

const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim() || business.siteUrl

export const siteConfig = {
  businessName: business.businessName,
  wordmark: 'LEELA',
  tagline: business.tagline,
  location: `${business.primaryCity}, ${business.country}`,
  siteUrl: normalizeSiteUrl(configuredSiteUrl),
  socialImagePath: business.socialImagePath,
  imageDimensions: business.imageDimensions,
  logoPath: business.logoPath,
  videoPath: '/videos/Deco1-web.mp4',
  posterPath: '/images/loading-pencil-background.webp',
  homeDecorationImagePath: '/images/home-decoration-living-room.webp',
  wholesaleImagePath: '/images/Leela-Flowers-Fruits-Doha.png',
  instagramUsername: business.instagramUsername,
  instagramUrl: business.instagramUrl,
  facebookUrl: business.facebookUrl,
  whatsappUrl: business.whatsappUrl,
  whatsappNumber: business.whatsappNumber,
  secondaryPhoneNumber: business.secondaryPhoneNumber,
  emailAddress: business.emailAddress,
  enquiryApiEndpoint: import.meta.env.VITE_ENQUIRY_API_URL?.trim() || '',
  serviceValues: {
    homeDecoration: 'home-decoration',
    wholesale: 'bulk-wholesale',
    hotelsEvents: 'hotels-events',
    freshFruit: 'fresh-fruit',
  },
}
