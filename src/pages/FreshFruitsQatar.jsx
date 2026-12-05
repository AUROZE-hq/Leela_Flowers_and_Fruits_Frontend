import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/fresh-fruits-qatar')
}

function FreshFruitsQatar() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.freshFruits} />
}

export default FreshFruitsQatar
