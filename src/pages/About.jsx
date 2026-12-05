import { createPageMeta } from '../seo/seoMetadata'
import useLanguage from '../i18n/useLanguage'
import ContentPage from './ContentPage'

export function meta() {
  return createPageMeta('/about')
}

function About() {
  const { copy } = useLanguage()
  return <ContentPage content={copy.pages.about} />
}

export default About
