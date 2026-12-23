import { useState } from 'react'

function getSignInErrorMessage(error, copy) {
  if (error.status === 429) return copy.tooManyAttempts
  if (error.code === 'invalid_credentials') return copy.invalidCredentials
  return copy.signInError
}

export default function AdminSignInForm({ auth, copy }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function signIn(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setError('')
    setBusy(true)
    try {
      const { error: signInError } = await auth.signInWithPassword({
        email: fields.get('email').trim(),
        password: fields.get('password'),
      })
      if (signInError) setError(getSignInErrorMessage(signInError, copy))
    } catch {
      setError(copy.signInError)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="admin-form" onSubmit={signIn} aria-busy={busy}>
      <label htmlFor="admin-email">{copy.email}</label>
      <input id="admin-email" name="email" type="email" autoComplete="username" autoCapitalize="none" required />
      <label htmlFor="admin-password">{copy.password}</label>
      <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
      {error && <p className="admin-error" role="alert">{error}</p>}
      <button type="submit" disabled={busy}>{busy ? copy.signingIn : copy.signIn}</button>
    </form>
  )
}
