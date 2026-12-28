import { useEffect, useState } from 'react'
import { subscribeToAdminSession } from '../../../services/authService.js'
import { AdminAccessPanel } from '../Layout/AdminLayout.jsx'
import AdminSession from './AdminSession.jsx'
import AdminSignInForm from './AdminSignInForm.jsx'

export default function AdminAuth({ copy, children }) {
  const [session, setSession] = useState(undefined)
  useEffect(() => subscribeToAdminSession(setSession), [])

  if (!session) {
    return (
      <AdminAccessPanel title={copy.title}>
        {session === undefined ? <p role="status">{copy.loading}</p> : <AdminSignInForm copy={copy} />}
      </AdminAccessPanel>
    )
  }

  return (
    <AdminSession key={session.user.id} copy={copy} accessToken={session.access_token}>
      {children}
    </AdminSession>
  )
}
