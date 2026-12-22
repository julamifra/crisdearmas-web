import { Link, useLocation, useOutletContext, useParams, useSearchParams } from 'react-router'
import PageAction from '../../components/PageAction/PageAction.jsx'
import { brand } from '../../data/site.js'
import { routes } from '../../routes.js'
import NotFoundPage from '../NotFoundPage/NotFoundPage.jsx'
import { articles, featuredSlug } from './articles.js'
import { blogCopy } from './blogCopy.js'
import './BlogPage.css'

function BlogPhoto({ src }) {
  return (
    <img
      className="blog-photo"
      src={src}
      alt=""
      decoding="async"
    />
  )
}

function ArticleListItem({ article, copy, language, search }) {
  const { title, summary } = article[language]

  return (
    <li>
      <article>
        <Link className="blog-list-link" to={`${routes.blog}/${article.slug}${search}`} aria-label={title}>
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
  const { search } = useLocation()
  const [params, setParams] = useSearchParams()
  const copy = blogCopy[language]
  const requestedCategory = params.get('categoria')
  const category = Object.hasOwn(copy.categories, requestedCategory) ? requestedCategory : 'all'
  const featured = category === 'all' ? articles.find(article => article.slug === featuredSlug) : undefined
  const results = articles.filter(article => article !== featured && (category === 'all' || article.category === category))
  const heading = category === 'all' ? copy.latest : copy.categories[category]

  function filterBy(nextCategory) {
    const next = new URLSearchParams(params)
    if (nextCategory === 'all') next.delete('categoria')
    else next.set('categoria', nextCategory)
    setParams(next)
  }

  return (
    <div className="page-content page-centered blog-page">
      <title>{`${t.blog} | ${brand.wordmark}`}</title>
      <div className="blog-layout">
        <div className="blog-heading">
          <h1>{t.blog}</h1>
          <div className="blog-filters" role="group" aria-label={copy.filters}>
            {Object.entries(copy.categories).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === category}
                onClick={() => {
                  if (key !== category) filterBy(key)
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">{copy.results(results.length + Number(Boolean(featured)))}</p>

        {featured && (
          <article className="blog-feature" aria-labelledby="blog-feature-title">
            {featured.image && <BlogPhoto src={featured.image} />}
            <div className="blog-feature-copy">
              <p className="blog-category">{copy.categories[featured.category]}</p>
              <h2 id="blog-feature-title">{featured[language].title}</h2>
              <p className="blog-feature-summary">{featured[language].summary}</p>
              <PageAction className="blog-read" to={`${routes.blog}/${featured.slug}${search}`}>
                {copy.read}
              </PageAction>
            </div>
          </article>
        )}

        <section className="blog-results" aria-labelledby="blog-results-title">
          <h2 id="blog-results-title">{heading}</h2>
          {results.length ? (
            <ul className="blog-list" role="list">
              {results.map(article => (
                <ArticleListItem key={article.slug} article={article} copy={copy} language={language} search={search} />
              ))}
            </ul>
          ) : <p>{copy.empty}</p>}
        </section>
        <p className="blog-sample">{copy.sample}</p>
      </div>
    </div>
  )
}

export function BlogArticlePage() {
  const { language } = useOutletContext()
  const { search } = useLocation()
  const { slug } = useParams()
  const article = articles.find(item => item.slug === slug)
  const copy = blogCopy[language]

  if (!article) return <NotFoundPage />

  const { title, summary, paragraphs } = article[language]

  return (
    <div className="page-content page-centered blog-page">
      <title>{`${title} | ${brand.wordmark}`}</title>
      <article className="blog-article">
        <Link className="blog-back" to={routes.blog + search}>
          <span className="icon blog-arrow" aria-hidden="true" />
          {copy.back}
        </Link>
        <header className="blog-article-header">
          <p className="blog-category">{copy.categories[article.category]}</p>
          <h1>{title}</h1>
          <p className="blog-article-summary">{summary}</p>
          <p className="blog-sample">{copy.sample}</p>
        </header>
        {article.image && <BlogPhoto src={article.image} />}
        <div className="blog-article-body">
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>
    </div>
  )
}
