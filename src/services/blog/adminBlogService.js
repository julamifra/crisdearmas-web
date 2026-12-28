import { adminRpc } from '../supabase/client.js'
import { collectBlogPages } from './collectBlogPages.js'

export function listAdminArticles(signal) {
  return collectBlogPages(page_offset => adminRpc('blog_admin_list', { page_offset }, signal))
}

export function getAdminArticle(id, signal) {
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return Promise.resolve(null)
  return adminRpc('blog_admin_article', { post_id: id }, signal)
}

export function saveAdminArticle(id, version, article, operation) {
  return adminRpc('blog_save_article', { post_id: id, expected_version: version ?? null, article, operation })
}

export function deleteAdminArticle(id, version) {
  return adminRpc('blog_delete_article', { post_id: id, expected_version: version })
}
