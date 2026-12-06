import { Link, useLocation } from 'react-router'
import { getLocaleRoute, getLocalizedPath } from '../i18n/localeRouting'
import { siteConfig } from '../config/siteConfig'
import PageLayout from './PageLayout'
import './Pages.css'

function ContentPage({ content }) {
  const { pathname } = useLocation()
  const { language } = getLocaleRoute(pathname)
  const localizedPath = path => getLocalizedPath(path, language)

  return (
    <PageLayout>
      <article className="content-page">
        <p className="content-page-eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="content-page-description">{content.description}</p>
        {content.image && (
          <figure className="content-page-image">
            <picture>
              {content.image.fallbackSrc && <source type="image/webp" srcSet={content.image.src} />}
              <img
                src={content.image.fallbackSrc || content.image.src}
                alt={content.image.alt}
                width={siteConfig.imageDimensions[content.image.src].width}
                height={siteConfig.imageDimensions[content.image.src].height}
                loading="eager"
                fetchPriority="high"
              />
            </picture>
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
                <li key={link.href}><Link to={localizedPath(link.href)}>{link.label}</Link></li>
              ))}
            </ul>
          </nav>
        )}
        <Link className="button-primary content-page-cta" to={localizedPath(content.ctaHref || '/contact')}>
          {content.cta}
        </Link>
      </article>
    </PageLayout>
  )
}

export default ContentPage
