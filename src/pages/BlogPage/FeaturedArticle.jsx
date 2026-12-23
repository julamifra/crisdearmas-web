import BlogPhoto from '../../components/BlogArticle/BlogPhoto.jsx'
import PageAction from '../../components/PageAction/PageAction.jsx'
import { articlePath } from '../../data/blog/blogModel.js'

export default function FeaturedArticle({ article, copy, language }) {
  const { slug, title, summary, imageAlt } = article[language]

  return (
    <article className="blog-feature" aria-labelledby="blog-feature-title">
      <BlogPhoto src={article.image} alt={imageAlt} />
      <div className="blog-feature-copy">
        <p className="blog-category">{copy.categories[article.category]}</p>
        <h2 id="blog-feature-title">{title}</h2>
        <p className="blog-feature-summary">{summary}</p>
        <PageAction className="blog-read" to={articlePath(slug, language)}>{copy.read}</PageAction>
      </div>
    </article>
  )
}
