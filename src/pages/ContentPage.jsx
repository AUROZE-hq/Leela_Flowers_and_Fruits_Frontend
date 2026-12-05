import { Link } from 'react-router'
import PageLayout from './PageLayout'
import './Pages.css'

function ContentPage({ content }) {
  return (
    <PageLayout>
      <article className="content-page">
        <p className="content-page-eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="content-page-description">{content.description}</p>
        {content.points.length > 0 && (
          <ul className="content-page-points">
            {content.points.map(point => <li key={point}>{point}</li>)}
          </ul>
        )}
        <Link className="button-primary content-page-cta" to={content.ctaHref || '/contact'}>
          {content.cta}
        </Link>
      </article>
    </PageLayout>
  )
}

export default ContentPage
