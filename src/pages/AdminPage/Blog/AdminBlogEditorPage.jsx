import { useCallback } from 'react'
import { useParams } from 'react-router'
import useAsyncQuery from '../../../hooks/useAsyncQuery.js'
import { getAdminArticle } from '../../../services/blog/adminBlogService.js'
import { AdminBackLink, AdminHeading } from '../Layout/AdminLayout.jsx'
import { adminBlogCopy } from './adminBlogCopy.js'
import BlogEditor from './Editor/BlogEditor.jsx'
import './AdminBlog.css'

export default function AdminBlogEditorPage({ adminCopy, language, base, suffix }) {
  const { id } = useParams()
  const copy = adminBlogCopy[language]
  const loadArticle = useCallback(signal => getAdminArticle(id, signal), [id])
  const { data: record, loading, error, retry } = useAsyncQuery(id ? loadArticle : null)
  const missing = record === null

  return (
    <div className="admin-blog">
      {loading && <p role="status">{copy.loading}</p>}
      {(error || missing) && <AdminBackLink to={base + suffix}>{copy.back}</AdminBackLink>}
      {error && (
        <>
          <p className="admin-blog-error" role="alert">{copy.loadError}</p>
          <button className="admin-blog-button" type="button" onClick={retry}>{adminCopy.retry}</button>
        </>
      )}
      {missing && <AdminHeading>{copy.missing}</AdminHeading>}
      {(!id || record) && (
        <BlogEditor key={id ?? 'nuevo'} record={record} copy={copy} language={language} base={base} suffix={suffix} />
      )}
    </div>
  )
}
