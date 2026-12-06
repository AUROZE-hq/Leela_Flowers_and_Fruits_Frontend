import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/institutional-flower-decoration-qatar')
}

function InstitutionalFlowerDecorationQatar() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.institutionalDecoration} />
}

export default InstitutionalFlowerDecorationQatar
