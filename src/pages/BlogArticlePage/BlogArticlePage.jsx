import { useCallback } from 'react'
import { Link, Navigate, useOutletContext, useParams } from 'react-router'
import BlogArticle from '../../components/BlogArticle/BlogArticle.jsx'
import BlogPageFrame from '../../components/BlogPageFrame/BlogPageFrame.jsx'
import PageLoading from '../../components/PageLoading/PageLoading.jsx'
import BlogArticleMetadata from './BlogArticleMetadata.jsx'
import { blogCopy } from '../../i18n/blogCopy.js'
import { getPublicArticle } from '../../services/blog/publicBlogService.js'
import useAsyncQuery from '../../hooks/useAsyncQuery.js'
import { articlePath, routes } from '../../routes.js'
import NotFoundPage from '../NotFoundPage/NotFoundPage.jsx'
import './BlogArticlePage.css'

export default function BlogArticlePage() {
  const { language, suffix } = useOutletContext()
  const { slug } = useParams()
  const load = useCallback(signal => getPublicArticle(language, slug, signal), [language, slug])
  const { data: record, loading, error, retry } = useAsyncQuery(load)
  const copy = blogCopy[language]

  if (loading) return <BlogPageFrame><PageLoading>{copy.loadingArticle}</PageLoading></BlogPageFrame>
  if (error) return (
    <div className="page-content page-centered">
      <p role="alert">{copy.loadError}</p>
      <button type="button" onClick={retry}>{copy.retry}</button>
    </div>
  )
  if (!record) return <NotFoundPage />

  const { content, publishedAt, modifiedAt } = record.published
  if (content[language].slug !== slug) return <Navigate to={articlePath(content[language].slug, language)} replace />

  return (
    <BlogPageFrame>
      <BlogArticleMetadata article={content} language={language} publishedAt={publishedAt} modifiedAt={modifiedAt} />
      <BlogArticle article={content} language={language} publishedAt={publishedAt} modifiedAt={modifiedAt}>
        <Link className="blog-back" to={routes.blog + suffix}>
          <span className="icon blog-arrow" aria-hidden="true" />
          {copy.back}
        </Link>
      </BlogArticle>
    </BlogPageFrame>
  )
}
