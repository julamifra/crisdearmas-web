import { useCallback, useRef } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router'
import BlogPagination from '../../components/BlogPagination/BlogPagination.jsx'
import BlogPhoto from '../../components/BlogArticle/BlogPhoto.jsx'
import BlogPageFrame from '../../components/BlogPageFrame/BlogPageFrame.jsx'
import PageAction from '../../components/PageAction/PageAction.jsx'
import PageLoading from '../../components/PageLoading/PageLoading.jsx'
import { defaultBlogPageSize, paginateArticles } from '../../data/blog/blogPagination.js'
import { blogCopy } from '../../i18n/blogCopy.js'
import { articlePath, routes } from '../../routes.js'
import { listPublicArticles } from '../../services/blog/publicBlogService.js'
import useAsyncQuery from '../../hooks/useAsyncQuery.js'
import { brand } from '../../data/site.js'
import FeaturedArticle from './FeaturedArticle.jsx'
import './BlogPage.css'

function ArticleListItem({ article, copy, language }) {
  const { slug, title, summary } = article[language]

  return (
    <li>
      <article>
        <Link className="blog-list-link" to={articlePath(slug, language)}>
          <BlogPhoto src={article.image} className="blog-list-photo" />
          <div>
            <p className="blog-category">{copy.categories[article.category]}</p>
            <h3>{title}</h3>
            <p className="blog-list-summary">{summary}</p>
          </div>
          <span className="icon blog-arrow" aria-hidden="true" />
        </Link>
      </article>
    </li>
  )
}

export default function BlogPage() {
  const { t, language, suffix } = useOutletContext()
  const [params, setParams] = useSearchParams()
  const headingRef = useRef(null)
  const copy = blogCopy[language]
  const requestedCategory = params.get('categoria')
  const category = Object.hasOwn(copy.categories, requestedCategory) ? requestedCategory : 'all'
  const load = useCallback(signal => listPublicArticles(language, category, signal), [language, category])
  const { data: published, loading, error, retry } = useAsyncQuery(load)
  const featuredRecord = category === 'all' ? published?.find(record => record.content.featured) : undefined
  const orderedArticles = featuredRecord
    ? [featuredRecord, ...published.filter(record => record !== featuredRecord)]
    : published ?? []
  const { articles: pageArticles, ...pagination } = paginateArticles(
    orderedArticles, params.get('pagina'), params.get('por-pagina'),
  )
  const featured = pagination.page === 1 ? featuredRecord?.content : undefined
  const results = featured ? pageArticles.slice(1) : pageArticles
  const empty = published?.length === 0
  const emptyBlog = empty && category === 'all'
  const heading = category === 'all' ? copy.latest : copy.categories[category]

  function filterBy(nextCategory) {
    const next = new URLSearchParams(params)
    if (nextCategory === 'all') next.delete('categoria')
    else next.set('categoria', nextCategory)
    next.delete('pagina')
    setParams(next)
  }

  function changePage(nextPage, nextSize = pagination.pageSize) {
    const next = new URLSearchParams(params)
    if (nextPage === 1) next.delete('pagina')
    else next.set('pagina', String(nextPage))
    if (nextSize === defaultBlogPageSize) next.delete('por-pagina')
    else next.set('por-pagina', String(nextSize))
    setParams(next)
    headingRef.current?.focus()
  }

  return (
    <BlogPageFrame>
      <title>{t.blog + ' | ' + brand.wordmark}</title>
      <div className="blog-layout">
        <div className="blog-heading">
          <h1 ref={headingRef} tabIndex={-1}>{t.blog}</h1>
          <div className="blog-filters" role="group" aria-label={copy.filters}>
            {Object.entries(copy.categories).map(([key, label]) => (
              <button key={key} type="button" aria-pressed={key === category} onClick={() => key !== category && filterBy(key)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {published && <p className="sr-only" role="status">{copy.results(published.length)}</p>}

        {featured && <FeaturedArticle article={featured} copy={copy} language={language} />}

        {loading && <div className="blog-state"><PageLoading>{copy.loadingArticles}</PageLoading></div>}
        {error && (
          <div className="blog-state">
            <p role="alert">{copy.loadError}</p>
            <button type="button" className="blog-state-button" onClick={retry}>{copy.retry}</button>
          </div>
        )}
        {empty && (
          <section className="blog-state" aria-labelledby="blog-empty-title">
            <div className="blog-empty-mark" aria-hidden="true">
              <span className="icon" />
            </div>
            <h2 id="blog-empty-title">{emptyBlog ? copy.emptyBlogTitle : copy.empty}</h2>
            {emptyBlog ? (
              <>
                <p className="blog-empty-intro">{copy.emptyBlogIntro}</p>
                <PageAction className="blog-empty-action" to={routes.about + suffix}>{copy.emptyBlogAction}</PageAction>
              </>
            ) : (
              <button type="button" className="blog-state-button" onClick={() => filterBy('all')}>{copy.clearFilter}</button>
            )}
          </section>
        )}
        {published?.length > 0 && (
          <section className="blog-results" aria-labelledby="blog-results-title">
            <h2 id="blog-results-title">{heading}</h2>
            {results.length > 0 && (
              <ul className="blog-list" role="list">
                {results.map(record => <ArticleListItem key={record.id} article={record.content} copy={copy} language={language} />)}
              </ul>
            )}
            <BlogPagination
              {...pagination}
              language={language}
              onPageChange={changePage}
              onPageSizeChange={size => changePage(1, size)}
            />
          </section>
        )}
      </div>
    </BlogPageFrame>
  )
}
