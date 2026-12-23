import { useState } from 'react'

export default function AdminMfaForm({ auth, factorId, copy }) {
  const [enrollment, setEnrollment] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const activeFactor = factorId ?? enrollment?.id

  async function enroll() {
    setBusy(true)
    setError('')
    try {
      const { data, error: enrollmentError } = await auth.mfa.enroll({ factorType: 'totp', issuer: 'Psicohabit' })
      if (enrollmentError) throw enrollmentError
      setEnrollment(data)
    } catch {
      setError(copy.setupError)
    } finally {
      setBusy(false)
    }
  }

  async function verify(event) {
    event.preventDefault()
    const form = event.currentTarget
    const code = new FormData(form).get('code')
    setBusy(true)
    setError('')
    try {
      const { error: verificationError } = await auth.mfa.challengeAndVerify({ factorId: activeFactor, code })
      if (verificationError) throw verificationError
    } catch {
      form.reset()
      setError(copy.verificationError)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-mfa">
      <h2>{copy.mfaTitle}</h2>
      {enrollment && (
        <>
          <p>{copy.scanQr}</p>
          <img className="admin-qr" src={enrollment.totp.qr_code} width="160" height="160" alt={copy.qrAlt} />
          <details>
            <summary>{copy.manualKey}</summary>
            <code className="admin-setup-key">{enrollment.totp.secret}</code>
          </details>
        </>
      )}
      {activeFactor ? (
        <form className="admin-form" onSubmit={verify} aria-busy={busy}>
          <p id="admin-code-help">{copy.mfaPrompt}</p>
          <label htmlFor="admin-code">{copy.mfaCode}</label>
          <input
            id="admin-code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength="6"
            aria-describedby="admin-code-help"
            required
          />
          <button type="submit" disabled={busy}>{busy ? copy.verifying : copy.verify}</button>
        </form>
      ) : (
        <>
          <p>{copy.mfaSetup}</p>
          <button type="button" onClick={enroll} disabled={busy}>
            {busy ? copy.startingSetup : copy.startSetup}
          </button>
        </>
      )}
      {error && <p className="admin-error" role="alert">{error}</p>}
    </div>
  )
}
