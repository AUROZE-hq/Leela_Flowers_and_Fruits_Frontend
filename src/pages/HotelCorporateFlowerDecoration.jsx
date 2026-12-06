import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/hotel-corporate-flower-decoration')
}

function HotelCorporateFlowerDecoration() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.hotelCorporateDecoration} />
}

export default HotelCorporateFlowerDecoration
