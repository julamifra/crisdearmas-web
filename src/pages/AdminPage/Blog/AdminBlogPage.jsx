import { lazy, Suspense } from 'react'
import { useParams } from 'react-router'
import { AdminBackLink, AdminHeading } from '../Layout/AdminLayout.jsx'
import BlogList from './BlogList.jsx'
import { adminBlogCopy } from './adminBlogCopy.js'
import { useBlogPosts } from '../../../data/blog/blogStore.js'
import { adminSections, routes } from '../../../routes.js'
import './AdminBlog.css'

const BlogEditor = lazy(() => import('./Editor/BlogEditor.jsx'))
const blogPath = routes.admin + '/' + adminSections.blog

export default function AdminBlogPage({ adminCopy, language, suffix }) {
  const { id } = useParams()
  const records = useBlogPosts()
  const copy = adminBlogCopy[language]
  const record = records.find(item => item.id === id)

  return (
    <div className="admin-blog">
      {!id ? (
        <BlogList
          records={records}
          copy={copy}
          language={language}
          base={blogPath}
          suffix={suffix}
          backToAdmin={adminCopy.backToAdmin}
        />
      ) : !record && id !== 'nuevo' ? (
        <>
          <AdminBackLink to={blogPath + suffix}>{copy.back}</AdminBackLink>
          <AdminHeading>{copy.missing}</AdminHeading>
        </>
      ) : (
        <Suspense fallback={<p role="status">{copy.loading}</p>}>
          <BlogEditor key={id} records={records} record={record} copy={copy} language={language} base={blogPath} suffix={suffix} />
        </Suspense>
      )}
    </div>
  )
}
