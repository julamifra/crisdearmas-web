import { useOutletContext } from 'react-router'
import PageMessage from '../../components/PageMessage/PageMessage.jsx'
import { brand } from '../../data/site.js'

const appointmentPending = {
  es: 'La reserva de citas aún no está disponible en esta web.',
  en: 'Booking is not yet available on this website.',
}

export default function AppointmentPage() {
  const { t, language } = useOutletContext()

  return (
    <PageMessage pageTitle={`${t.appointment} | ${brand.wordmark}`}>
      <h1>{t.appointment}</h1>
      <p className="mt-4">{appointmentPending[language]}</p>
    </PageMessage>
  )
}
