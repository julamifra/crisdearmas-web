import { useOutletContext } from 'react-router'
import PageAction from '../../components/PageAction/PageAction.jsx'
import { brand } from '../../data/site.js'
import { routes } from '../../routes.js'
import { legalDocuments, legalDraftStatus } from './legalCopy.js'
import './LegalPage.css'

export default function LegalPage({ document }) {
  const { t, language, suffix } = useOutletContext()
  const title = t[document]
  const sections = legalDocuments[document][language]

  return (
    <article className="page-content page-centered legal-page" aria-labelledby="legal-page-title">
      <title>{`${title} | ${brand.wordmark}`}</title>
      <header className="legal-page-heading">
        <h1 id="legal-page-title">{title}</h1>
        <p>{legalDraftStatus[language]}</p>
      </header>
      {sections.map(({ heading, paragraphs }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      <PageAction to={routes.home + suffix}>{t.back}</PageAction>
    </article>
  )
}
