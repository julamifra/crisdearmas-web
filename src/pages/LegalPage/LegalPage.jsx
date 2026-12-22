import { useOutletContext } from 'react-router'
import PageMessage from '../../components/PageMessage/PageMessage.jsx'
import { legalPending } from '../../data/pageMessages.js'
import { brand } from '../../data/site.js'

export default function LegalPage({ document }) {
  const { t, language } = useOutletContext()
  const title = t[document]

  return (
    <PageMessage pageTitle={`${title} | ${brand.wordmark}`}>
      <h1>{title}</h1>
      <p className="mt-4">{legalPending[language]}</p>
    </PageMessage>
  )
}
