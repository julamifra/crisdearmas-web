import { useOutletContext } from 'react-router'
import PageMessage from '../../components/PageMessage/PageMessage.jsx'
import { appointmentPending } from '../../data/pageMessages.js'
import { brand } from '../../data/site.js'

export default function AppointmentPage() {
  const { t, language } = useOutletContext()

  return (
    <PageMessage pageTitle={`${t.appointment} | ${brand.wordmark}`}>
      <h1>{t.appointment}</h1>
      <p className="mt-4">{appointmentPending[language]}</p>
    </PageMessage>
  )
}
