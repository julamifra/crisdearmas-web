import { useOutletContext } from 'react-router'
import PageMessage from '../../components/PageMessage/PageMessage.jsx'

export default function AppointmentPage() {
  const { t, language } = useOutletContext()

  return (
    <PageMessage pageTitle={`${t.appointment} | psicohabit.`}>
      <h1>{t.appointment}</h1>
      <p className="mt-4">
        {language === 'en'
          ? 'Booking is not yet available on this website.'
          : 'La reserva de citas aún no está disponible en esta web.'}
      </p>
    </PageMessage>
  )
}
