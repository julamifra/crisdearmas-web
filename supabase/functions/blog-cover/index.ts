const supabaseUrl = Deno.env.get('SUPABASE_URL')
const publishableKey = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') ?? '{}').default
const legacyAnonKey = Deno.env.get('SUPABASE_ANON_KEY')
const apiKey = publishableKey ?? legacyAnonKey
const coverPath = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.(jpg|png|webp|gif|avif)$/
const imageTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'])

Deno.serve(async request => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
  }

  const path = new URL(request.url).searchParams.get('file') ?? ''
  if (!coverPath.test(path)) return new Response(null, { status: 404 })
  if (!supabaseUrl || !apiKey) return new Response(null, { status: 503 })

  // Storage evaluates the public publication policy using only the anonymous role.
  const image = await fetch(`${supabaseUrl}/storage/v1/object/blog-covers/${path}`, {
    headers: publishableKey ? { apikey: apiKey } : { apikey: apiKey, Authorization: `Bearer ${apiKey}` },
    signal: request.signal,
  }).catch(() => null)

  if (!image || image.status >= 500) return new Response(null, { status: 502 })
  const type = image.headers.get('content-type')?.split(';')[0] ?? ''
  if (!image.ok || !imageTypes.has(type)) {
    await image.body?.cancel()
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }

  if (request.method === 'HEAD') await image.body?.cancel()
  return new Response(request.method === 'HEAD' ? null : image.body, {
    headers: { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' },
  })
})
