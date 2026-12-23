import { lazy, Suspense } from 'react'
import { useParams } from 'react-router'
import { AdminBackLink, AdminHeading } from '../../components/Admin/AdminLayout.jsx'
import BlogList from '../../components/Admin/Blog/BlogList.jsx'
import { adminBlogCopy } from '../../components/Admin/Blog/adminBlogCopy.js'
import { useBlogPosts } from '../../data/blog/blogStore.js'
import { adminSections, routes } from '../../routes.js'
import '../../components/Admin/Blog/AdminBlog.css'

const BlogEditor = lazy(() => import('../../components/Admin/Blog/BlogEditor.jsx'))
const blogPath = routes.admin + '/' + adminSections.blog

export default function AdminBlogPage({ adminCopy, suffix }) {
  const { id } = useParams()
  const records = useBlogPosts()
  const language = suffix ? 'en' : 'es'
  const copy = adminBlogCopy[language]
  const record = records.find(item => item.id === id)

  if (!id) {
    return (
      <div className="admin-blog">
        <BlogList
          records={records}
          copy={copy}
          language={language}
          base={blogPath}
          suffix={suffix}
          backToAdmin={adminCopy.backToAdmin}
        />
      </div>
    )
  }

  if (!record && id !== 'nuevo') {
    return (
      <div className="admin-blog">
        <AdminBackLink to={blogPath + suffix}>{copy.back}</AdminBackLink>
        <AdminHeading>{copy.missing}</AdminHeading>
      </div>
    )
  }

  return (
    <div className="admin-blog">
      <Suspense fallback={<p role="status">{copy.loading}</p>}>
        <BlogEditor key={id} records={records} record={record} copy={copy} language={language} base={blogPath} suffix={suffix} />
      </Suspense>
    </div>
  )
}
