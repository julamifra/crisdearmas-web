import useAsyncQuery from '../../../hooks/useAsyncQuery.js'
import { routes } from '../../../routes.js'
import { listAdminArticles } from '../../../services/blog/adminBlogService.js'
import { cleanUnusedBlogCovers, loadBlogCoverPreviews } from '../../../services/blog/blogCoverService.js'
import { AdminBackLink } from '../Layout/AdminLayout.jsx'
import { adminBlogCopy } from './adminBlogCopy.js'
import BlogList from './BlogList.jsx'
import './AdminBlog.css'

async function loadArticlesWithPreviews(signal) {
  const records = await listAdminArticles(signal)
  if (signal.aborted) return records

  void cleanUnusedBlogCovers().catch(() => {})
  const paths = [...new Set(records.map(record => record.draft.coverPath).filter(Boolean))]
  if (!paths.length) return records

  const previews = await loadBlogCoverPreviews(paths)
  return records.map(record => ({
    ...record,
    thumbnail: previews.get(record.draft.coverPath) ?? record.draft.image,
  }))
}

export default function AdminBlogListPage({ adminCopy, language, base, suffix }) {
  const copy = adminBlogCopy[language]
  const { data: records, loading, error, retry } = useAsyncQuery(loadArticlesWithPreviews)

  return (
    <div className="admin-blog">
      {loading && <p role="status">{copy.loading}</p>}
      {error && (
        <>
          <AdminBackLink to={routes.admin + suffix}>{adminCopy.backToAdmin}</AdminBackLink>
          <p className="admin-blog-error" role="alert">{copy.loadError}</p>
          <button className="admin-blog-button" type="button" onClick={retry}>{adminCopy.retry}</button>
        </>
      )}
      {records && (
        <BlogList
          records={records}
          copy={copy}
          language={language}
          base={base}
          suffix={suffix}
          backToAdmin={adminCopy.backToAdmin}
        />
      )}
    </div>
  )
}
