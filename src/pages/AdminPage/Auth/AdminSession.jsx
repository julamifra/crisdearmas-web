import { useState } from 'react'
import { signOutAdmin } from '../../../services/authService.js'
import { AdminAccessPanel, AdminWorkspace } from '../Layout/AdminLayout.jsx'
import AdminMfaForm from './AdminMfaForm.jsx'
import useAdminAccess from './useAdminAccess.js'

function AdminAccessStatus({ access, copy, onRetry }) {
  switch (access?.status) {
    case 'denied':
      return <p className="admin-error" role="alert">{copy.denied}</p>
    case 'mfa_required':
      return <AdminMfaForm factorId={access.factorId} copy={copy} />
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

export default function AdminSession({ accessToken, copy, children }) {
  const { access, retry } = useAdminAccess(accessToken)
  const [signingOut, setSigningOut] = useState(false)
  const [signOutFailed, setSignOutFailed] = useState(false)

  async function signOut() {
    setSigningOut(true)
    setSignOutFailed(false)
    try {
      await signOutAdmin()
    } catch {
      setSignOutFailed(true)
    } finally {
      setSigningOut(false)
    }
  }

  const sessionActions = (
    <div className="admin-session-actions">
      <button className="admin-secondary" type="button" onClick={signOut} disabled={signingOut}>
        {signingOut ? copy.signingOut : copy.signOut}
      </button>
      {signOutFailed && <p className="admin-error" role="alert">{copy.signOutError}</p>}
    </div>
  )

  if (access?.status === 'authorized') {
    return <AdminWorkspace sessionActions={sessionActions}>{children}</AdminWorkspace>
  }

  return (
    <AdminAccessPanel title={copy.title}>
      <AdminAccessStatus access={access} copy={copy} onRetry={retry} />
      {sessionActions}
    </AdminAccessPanel>
  )
}
