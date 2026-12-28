import { supabasePublishableKey, supabaseUrl } from '../supabase/config.js'
import { collectBlogPages } from './collectBlogPages.js'

async function publicRequest(name, params, signal) {
  if (!supabaseUrl || !supabasePublishableKey) throw new Error('blog_unavailable')
  const query = new URLSearchParams(params)
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/${name}?${query}`, {
    headers: { apikey: supabasePublishableKey },
    signal,
  })
  if (!response.ok) throw new Error('blog_unavailable')
  return response.json()
}

function publicCoverUrl(path) {
  return `${supabaseUrl}/functions/v1/blog-cover?${new URLSearchParams({ file: path })}`
}

function withPublicCover(content) {
  return content.coverPath ? { ...content, image: publicCoverUrl(content.coverPath) } : content
}

export async function listPublicArticles(language, category, signal) {
  const records = await collectBlogPages(page_offset => publicRequest('blog_list', { locale: language, category, page_offset }, signal))
  return records.map(record => ({ ...record, content: withPublicCover(record.content) }))
}

export async function getPublicArticle(language, slug, signal) {
  const record = await publicRequest('blog_article', { locale: language, article_slug: slug }, signal)
  if (!record) return null
  return { ...record, published: { ...record.published, content: withPublicCover(record.published.content) } }
}
