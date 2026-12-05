import { data } from 'react-router'
import { createNotFoundMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function loader() {
  return data(null, { status: 404 })
}

export function meta() {
  return createNotFoundMeta()
}

function NotFound() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.notFound} />
}

export default NotFound
