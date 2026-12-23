import { useEffect, useState } from 'react'
import { AdminAccessPanel } from '../Layout/AdminLayout.jsx'
import AdminSession from './AdminSession.jsx'
import AdminSignInForm from './AdminSignInForm.jsx'

export default function AdminAuth({ client, copy, children }) {
  const [session, setSession] = useState(undefined)
  const { auth } = client

  useEffect(() => {
    const { data: { subscription } } = auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    return () => subscription.unsubscribe()
  }, [auth])

  if (!session) {
    return (
      <AdminAccessPanel title={copy.title}>
        {session === undefined ? <p role="status">{copy.loading}</p> : <AdminSignInForm auth={auth} copy={copy} />}
      </AdminAccessPanel>
    )
  }

  return (
    <AdminSession key={session.user.id} client={client} copy={copy} accessToken={session.access_token}>
      {children}
    </AdminSession>
  )
}
