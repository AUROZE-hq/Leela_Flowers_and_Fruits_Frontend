import { data, useLocation } from 'react-router'
import business from '../config/businessConfig.json'
import { getLocaleRoute } from '../i18n/localeRouting'
import About from './About'
import Contact from './Contact'
import FreshFruitsQatar from './FreshFruitsQatar'
import FlowerBouquetsQatar from './FlowerBouquetsQatar'
import FlowerDeliveryDoha from './FlowerDeliveryDoha'
import Home from './Home'
import HomeFlowerDecoration from './HomeFlowerDecoration'
import HotelCorporateFlowerDecoration from './HotelCorporateFlowerDecoration'
import InstitutionalFlowerDecorationQatar from './InstitutionalFlowerDecorationQatar'
import NotFound from './NotFound'
import WeddingEventFlowerDecoration from './WeddingEventFlowerDecoration'
import WholesaleFlowersQatar from './WholesaleFlowersQatar'
import WholesaleFruitsQatar from './WholesaleFruitsQatar'
import { createNotFoundMeta, createPageMeta } from '../seo/seoMetadata'

const pageComponents = {
  '/': Home,
  '/about': About,
  '/contact': Contact,
  '/flower-delivery-doha': FlowerDeliveryDoha,
  '/flower-bouquets-qatar': FlowerBouquetsQatar,
  '/home-flower-decoration': HomeFlowerDecoration,
  '/wholesale-flowers-qatar': WholesaleFlowersQatar,
  '/fresh-fruits-qatar': FreshFruitsQatar,
  '/hotel-corporate-flower-decoration': HotelCorporateFlowerDecoration,
  '/wedding-event-flower-decoration': WeddingEventFlowerDecoration,
  '/institutional-flower-decoration-qatar': InstitutionalFlowerDecorationQatar,
  '/wholesale-fruits-qatar': WholesaleFruitsQatar,
}

function getPublishedRoute(pathname) {
  const { language, route } = getLocaleRoute(pathname)
  return language === 'ar' && business.publishedRoutes.includes(route) ? route : null
}

export function loader({ request }) {
  return getPublishedRoute(new URL(request.url).pathname)
    ? null
    : data(null, { status: 404 })
}

export function meta({ location }) {
  const route = getPublishedRoute(location.pathname)
  return route ? createPageMeta(route, 'ar') : createNotFoundMeta('ar')
}

function ArabicPage() {
  const { pathname } = useLocation()
  const { route } = getLocaleRoute(pathname)
  const Page = pageComponents[route]

  return Page ? <Page /> : <NotFound />
}

export default ArabicPage
