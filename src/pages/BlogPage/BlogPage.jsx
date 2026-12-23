import { Link, useOutletContext, useSearchParams } from 'react-router'
import BlogPhoto from '../../components/BlogArticle/BlogPhoto.jsx'
import BlogPageFrame from '../../components/BlogPageFrame/BlogPageFrame.jsx'
import { blogCopy } from '../../data/blog/blogCopy.js'
import { articlePath } from '../../data/blog/blogModel.js'
import { listPublishedPosts } from '../../data/blog/blogRecords.js'
import { useBlogPosts } from '../../data/blog/blogStore.js'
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
  const published = listPublishedPosts(useBlogPosts())
  const [params, setParams] = useSearchParams()
  const copy = blogCopy[language]
  const requestedCategory = params.get('categoria')
  const category = Object.hasOwn(copy.categories, requestedCategory) ? requestedCategory : 'all'
  const featuredRecord = category === 'all' ? published.find(record => record.published.content.featured) : undefined
  const featured = featuredRecord?.published.content
  const results = published.filter(record => record !== featuredRecord && (category === 'all' || record.published.content.category === category))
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

        <p className="sr-only" role="status">{copy.results(results.length + Number(Boolean(featured)))}</p>

        {featured && <FeaturedArticle article={featured} copy={copy} language={language} />}

        <section className="blog-results" aria-labelledby="blog-results-title">
          <h2 id="blog-results-title">{heading}</h2>
          {results.length ? (
            <ul className="blog-list" role="list">
              {results.map(record => <ArticleListItem key={record.id} article={record.published.content} copy={copy} language={language} />)}
            </ul>
          ) : <p>{copy.empty}</p>}
        </section>
        {published.length > 0 && published.every(record => record.sample) && <p className="blog-sample">{copy.sample}</p>}
      </div>
    </BlogPageFrame>
  )
}
