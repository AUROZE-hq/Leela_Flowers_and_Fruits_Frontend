import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/home-flower-decoration')
}

function HomeFlowerDecoration() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.homeDecoration} />
}

export default HomeFlowerDecoration
