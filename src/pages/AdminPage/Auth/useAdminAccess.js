import { useEffect, useState } from 'react'

const accessStatuses = ['authorized', 'mfa_required', 'denied']

export default function useAdminAccess(client, accessToken) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function checkAccess() {
      try {
        const { data: status, error } = await client.rpc('admin_access').abortSignal(signal)
        if (error || !accessStatuses.includes(status)) throw error ?? new Error('Unexpected admin access status')

        let factorId = null
        if (status === 'mfa_required') {
          const { data, error: factorError } = await client.auth.mfa.listFactors()
          if (factorError) throw factorError
          factorId = data.totp[0]?.id ?? null
        }

        if (!signal.aborted) setResult({ accessToken, attempt, status, factorId })
      } catch {
        if (!signal.aborted) setResult({ accessToken, attempt, status: 'error' })
      }
    }

    checkAccess()
    return () => controller.abort()
  }, [client, accessToken, attempt])

  function retry() {
    setAttempt(previous => previous + 1)
  }

  const access = result && result.accessToken === accessToken && result.attempt === attempt ? result : null
  return { access, retry }
}
