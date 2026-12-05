import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/flower-delivery-doha')
}

function FlowerDeliveryDoha() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.flowerDelivery} />
}

export default FlowerDeliveryDoha
