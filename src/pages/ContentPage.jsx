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
        {content.image && (
          <figure className="content-page-image">
            <img src={content.image.src} alt={content.image.alt} loading="lazy" />
          </figure>
        )}
        {content.points.length > 0 && (
          <ul className="content-page-points">
            {content.points.map(point => <li key={point}>{point}</li>)}
          </ul>
        )}
        {content.sections?.map(section => (
          <section className="content-page-section" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.subsections?.map(subsection => (
              <section className="content-page-subsection" key={subsection.title}>
                <h3>{subsection.title}</h3>
                <p>{subsection.text}</p>
              </section>
            ))}
          </section>
        ))}
        {content.faqs?.length > 0 && (
          <section className="content-page-section content-page-faq">
            <h2>{content.faqTitle}</h2>
            {content.faqs.map(faq => (
              <div className="content-page-subsection" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>
        )}
        {content.relatedLinks?.length > 0 && (
          <nav className="content-page-related" aria-label={content.relatedLinksLabel}>
            <h2>{content.relatedLinksTitle}</h2>
            <ul>
              {content.relatedLinks.map(link => (
                <li key={link.href}><Link to={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </nav>
        )}
        <Link className="button-primary content-page-cta" to={content.ctaHref || '/contact'}>
          {content.cta}
        </Link>
      </article>
    </PageLayout>
  )
}

export default ContentPage
