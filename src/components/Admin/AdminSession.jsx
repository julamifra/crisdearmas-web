import { useState } from 'react'
import AdminMfaForm from './AdminMfaForm.jsx'
import useAdminAccess from './useAdminAccess.js'

function AdminAccessStatus({ access, auth, copy, onRetry }) {
  switch (access?.status) {
    case 'authorized':
      return <p role="status">{copy.authorized}</p>
    case 'denied':
      return <p className="admin-error" role="alert">{copy.denied}</p>
    case 'mfa_required':
      return <AdminMfaForm auth={auth} factorId={access.factorId} copy={copy} />
    case 'error':
      return (
        <div className="admin-feedback">
          <p className="admin-error" role="alert">{copy.accessError}</p>
          <button type="button" onClick={onRetry}>{copy.retry}</button>
        </div>
      )
    default:
      return <p role="status">{copy.loading}</p>
  }
}

export default function AdminSession({ client, accessToken, copy }) {
  const { access, retry } = useAdminAccess(client, accessToken)
  const [signingOut, setSigningOut] = useState(false)
  const [signOutFailed, setSignOutFailed] = useState(false)
  const { auth } = client

  async function signOut() {
    setSigningOut(true)
    setSignOutFailed(false)
    try {
      const { error } = await auth.signOut({ scope: 'local' })
      if (error) throw error
    } catch {
      setSignOutFailed(true)
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <>
      <AdminAccessStatus access={access} auth={auth} copy={copy} onRetry={retry} />
      <div className="admin-session-actions">
        <button className="admin-secondary" type="button" onClick={signOut} disabled={signingOut}>
          {signingOut ? copy.signingOut : copy.signOut}
        </button>
        {signOutFailed && <p className="admin-error" role="alert">{copy.signOutError}</p>}
      </div>
    </>
  )
}
