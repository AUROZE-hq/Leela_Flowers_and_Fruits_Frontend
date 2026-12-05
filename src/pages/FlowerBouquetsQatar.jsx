import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/flower-bouquets-qatar')
}

function FlowerBouquetsQatar() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.flowerBouquets} />
}

export default FlowerBouquetsQatar
