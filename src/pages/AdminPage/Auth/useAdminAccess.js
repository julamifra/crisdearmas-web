import { useEffect, useState } from 'react'
import { getAdminAccess } from '../../../services/authService.js'

export default function useAdminAccess(accessToken) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function checkAccess() {
      try {
        const access = await getAdminAccess(signal)
        if (!signal.aborted) setResult({ accessToken, attempt, ...access })
      } catch {
        if (!signal.aborted) setResult({ accessToken, attempt, status: 'error' })
      }
    }

    checkAccess()
    return () => controller.abort()
  }, [accessToken, attempt])

  function retry() {
    setAttempt(previous => previous + 1)
  }

  // AdminSession is keyed by user, so a refresh can keep the editor mounted during revalidation.
  const isCurrent = result?.accessToken === accessToken && result?.attempt === attempt
  const access = isCurrent || result?.status === 'authorized' ? result : null
  return { access, retry }
}
