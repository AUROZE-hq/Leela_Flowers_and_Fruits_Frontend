import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/wholesale-fruits-qatar')
}

function WholesaleFruitsQatar() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.wholesaleFruits} />
}

export default WholesaleFruitsQatar
