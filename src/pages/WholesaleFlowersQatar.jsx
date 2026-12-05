import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/wholesale-flowers-qatar')
}

function WholesaleFlowersQatar() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.wholesaleFlowers} />
}

export default WholesaleFlowersQatar
