import { useOutletContext } from 'react-router'
import PageMessage from '../../components/PageMessage/PageMessage.jsx'

const pendingMessage = {
  es: 'Este documento está pendiente de publicación.',
  en: 'This document is pending publication.',
}

export default function LegalPage({ document }) {
  const { t, language } = useOutletContext()
  const title = t[document]

  return (
    <PageMessage pageTitle={`${title} | psicohabit.`}>
      <h1>{title}</h1>
      <p className="mt-4">{pendingMessage[language]}</p>
    </PageMessage>
  )
}
