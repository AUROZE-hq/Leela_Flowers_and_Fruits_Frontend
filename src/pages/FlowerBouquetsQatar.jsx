import BouquetLanding from '../components/bouquets/BouquetLanding'
import { createPageMeta } from '../seo/seoMetadata'

export function meta() {
  return createPageMeta('/flower-bouquets-qatar')
}

function FlowerBouquetsQatar() {
  return <BouquetLanding />
}

export default FlowerBouquetsQatar
