import { useOutletContext } from 'react-router'
import PageMessage from '../../components/PageMessage/PageMessage.jsx'
import { brand } from '../../data/site.js'
import './NotFoundPage.css'

const notFoundTitle = {
  es: 'Página no encontrada',
  en: 'Page not found',
}

export default function NotFoundPage() {
  const { language } = useOutletContext()
  const title = notFoundTitle[language]

  return (
    <PageMessage pageTitle={`404 · ${title} | ${brand.wordmark}`}>
      <p className="error-code mb-4">404</p>
      <h1>{title}</h1>
    </PageMessage>
  )
}
