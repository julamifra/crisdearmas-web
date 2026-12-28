import { useCallback } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router'
import BlogPhoto from '../../components/BlogArticle/BlogPhoto.jsx'
import BlogPageFrame from '../../components/BlogPageFrame/BlogPageFrame.jsx'
import { blogCopy } from '../../i18n/blogCopy.js'
import { articlePath } from '../../routes.js'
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
  const { t, language } = useOutletContext()
  const [params, setParams] = useSearchParams()
  const copy = blogCopy[language]
  const requestedCategory = params.get('categoria')
  const category = Object.hasOwn(copy.categories, requestedCategory) ? requestedCategory : 'all'
  const load = useCallback(signal => listPublicArticles(language, category, signal), [language, category])
  const { data: published, loading, error, retry } = useAsyncQuery(load)
  const featuredRecord = category === 'all' ? published?.find(record => record.content.featured) : undefined
  const featured = featuredRecord?.content
  const results = published?.filter(record => record !== featuredRecord) ?? []
  const heading = category === 'all' ? copy.latest : copy.categories[category]

  function filterBy(nextCategory) {
    const next = new URLSearchParams(params)
    if (nextCategory === 'all') next.delete('categoria')
    else next.set('categoria', nextCategory)
    setParams(next)
  }

  return (
    <BlogPageFrame>
      <title>{t.blog + ' | ' + brand.wordmark}</title>
      <div className="blog-layout">
        <div className="blog-heading">
          <h1>{t.blog}</h1>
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

        <section className="blog-results" aria-labelledby="blog-results-title">
          <h2 id="blog-results-title">{heading}</h2>
          {loading && <p role="status">{t.loading}</p>}
          {error && <div><p role="alert">{copy.loadError}</p><button type="button" onClick={retry}>{copy.retry}</button></div>}
          {published && (results.length ? (
            <ul className="blog-list" role="list">
              {results.map(record => <ArticleListItem key={record.id} article={record.content} copy={copy} language={language} />)}
            </ul>
          ) : !featured && <p>{copy.empty}</p>)}
        </section>
      </div>
    </BlogPageFrame>
  )
}
