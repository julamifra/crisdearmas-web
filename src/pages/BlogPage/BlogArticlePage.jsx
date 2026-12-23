import { Link, Navigate, useOutletContext, useParams } from 'react-router'
import BlogArticle from '../../components/BlogArticle/BlogArticle.jsx'
import BlogArticleMetadata from '../../components/BlogArticle/BlogArticleMetadata.jsx'
import { blogCopy } from '../../data/blog/blogCopy.js'
import { articlePath } from '../../data/blog/blogModel.js'
import { publishedPostFor, useBlogPosts } from '../../data/blog/blogStore.js'
import { routes } from '../../routes.js'
import NotFoundPage from '../NotFoundPage/NotFoundPage.jsx'
import './BlogPage.css'

export default function BlogArticlePage() {
  const { language, suffix } = useOutletContext()
  const { slug } = useParams()
  const records = useBlogPosts()
  const record = publishedPostFor(records, slug, language)
  const copy = blogCopy[language]

  if (!record) return <NotFoundPage />

  const { content, publishedAt, modifiedAt } = record.published
  if (content[language].slug !== slug) return <Navigate to={articlePath(content, language)} replace />

  return (
    <div className="page-content page-centered blog-page">
      <BlogArticleMetadata article={content} language={language} publishedAt={publishedAt} modifiedAt={modifiedAt} />
      <BlogArticle article={content} language={language} publishedAt={publishedAt} modifiedAt={modifiedAt} sample={record.sample}>
        <Link className="blog-back" to={routes.blog + suffix}>
          <span className="icon blog-arrow" aria-hidden="true" />
          {copy.back}
        </Link>
      </BlogArticle>
    </div>
  )
}
