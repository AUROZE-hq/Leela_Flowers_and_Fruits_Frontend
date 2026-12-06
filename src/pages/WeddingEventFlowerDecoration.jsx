import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/wedding-event-flower-decoration')
}

function WeddingEventFlowerDecoration() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.weddingEventDecoration} />
}

export default WeddingEventFlowerDecoration
