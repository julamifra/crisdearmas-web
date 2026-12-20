import { useOutletContext } from 'react-router'
import { routes } from '../../routes.js'
import PageAction from '../PageAction/PageAction.jsx'
import './AppointmentButton.css'

export default function AppointmentButton() {
  const { t, suffix } = useOutletContext()

  return (
    <PageAction to={routes.appointment + suffix} className="appointment-button">
      {t.appointment}
    </PageAction>
  )
}
