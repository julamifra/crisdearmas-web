import { useState } from 'react'

function getSignInErrorMessage(error, copy) {
  if (error.status === 429) return copy.tooManyAttempts
  if (error.code === 'invalid_credentials') return copy.invalidCredentials
  return copy.signInError
}

export default function AdminSignInForm({ auth, copy }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)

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
      <div className="admin-password-field">
        <input
          id="admin-password"
          name="password"
          type={passwordVisible ? 'text' : 'password'}
          autoComplete="current-password"
          autoCapitalize="none"
          spellCheck={false}
          required
        />
        <button
          className="admin-password-toggle"
          type="button"
          aria-controls="admin-password"
          aria-label={passwordVisible ? copy.hidePassword : copy.showPassword}
          onClick={() => setPasswordVisible((visible) => !visible)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {passwordVisible ? (
              <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M6.2 6.2A18 18 0 0 0 2 12s3.6 6 10 6a9.9 9.9 0 0 0 5.8-1.8M10 6.2a9.5 9.5 0 0 1 2-.2c6.4 0 10 6 10 6a17 17 0 0 1-2 2.5" />
            ) : (
              <>
                <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" />
                <circle cx="12" cy="12" r="2.5" />
              </>
            )}
          </svg>
        </button>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <button type="submit" disabled={busy}>{busy ? copy.signingIn : copy.signIn}</button>
    </form>
  )
}
