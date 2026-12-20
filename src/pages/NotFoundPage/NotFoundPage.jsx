import { useOutletContext } from 'react-router'
import PageMessage from '../../components/PageMessage/PageMessage.jsx'
import './NotFoundPage.css'

export default function NotFoundPage() {
  const { language } = useOutletContext()
  const title = language === 'en' ? 'Page not found' : 'Página no encontrada'

  return (
    <PageMessage pageTitle={`404 · ${title} | psicohabit.`}>
      <p className="error-code mb-4">404</p>
      <h1>{title}</h1>
    </PageMessage>
  )
}
