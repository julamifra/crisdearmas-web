import { useEffect, useState } from 'react'

export default function useAsyncQuery(load) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!load) return
    const controller = new AbortController()
    const { signal } = controller
    load(signal).then(
      data => { if (!signal.aborted) setResult({ load, attempt, data }) },
      error => { if (!signal.aborted) setResult({ load, attempt, error }) },
    )
    return () => controller.abort()
  }, [load, attempt])

  const current = result?.load === load && result?.attempt === attempt ? result : null
  return { data: current?.data, error: current?.error, loading: Boolean(load && !current), retry: () => setAttempt(value => value + 1) }
}
