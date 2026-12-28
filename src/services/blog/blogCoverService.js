import { adminClient, adminRpc } from '../supabase/client.js'

const coverExtensions = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
}

const covers = () => adminClient.storage.from('blog-covers')
const previewLifetime = 3600

export async function uploadBlogCover(file) {
  const extension = coverExtensions[file.type]
  if (!extension || file.size === 0 || file.size > 1_500_000) throw new Error('blog_invalid_cover')
  const path = `${crypto.randomUUID()}.${extension}`
  const { error } = await covers().upload(path, file, { contentType: file.type })
  if (error) throw error
  return path
}

export async function loadBlogCover(path) {
  const { data, error } = await covers().createSignedUrl(path, previewLifetime)
  if (error) throw error
  return data.signedUrl
}

export async function loadBlogCoverPreviews(paths) {
  const { data } = await covers().createSignedUrls(paths, previewLifetime)
  return new Map(data?.map(file => [file.path, file.signedUrl]))
}

export async function cleanUnusedBlogCovers() {
  const paths = await adminRpc('blog_claim_unused_covers')
  if (!paths.length) return
  const { error } = await covers().remove(paths)
  if (error) throw error
}
