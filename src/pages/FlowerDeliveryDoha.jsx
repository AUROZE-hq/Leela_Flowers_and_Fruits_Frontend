import FlowerDeliveryLanding from '../components/flowerDelivery/FlowerDeliveryLanding'
import { createPageMeta } from '../seo/seoMetadata'

export function meta() {
  return createPageMeta('/flower-delivery-doha')
}

function FlowerDeliveryDoha() {
  return <FlowerDeliveryLanding />
}

export default FlowerDeliveryDoha
