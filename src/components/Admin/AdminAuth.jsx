import { useEffect, useState } from 'react'
import AdminSession from './AdminSession.jsx'
import AdminSignInForm from './AdminSignInForm.jsx'

export default function AdminAuth({ client, copy }) {
  const [session, setSession] = useState(undefined)
  const { auth } = client

  useEffect(() => {
    const { data: { subscription } } = auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    return () => subscription.unsubscribe()
  }, [auth])

  if (session === undefined) return <p role="status">{copy.loading}</p>
  if (!session) return <AdminSignInForm auth={auth} copy={copy} />

  return <AdminSession key={session.user.id} client={client} copy={copy} accessToken={session.access_token} />
}
