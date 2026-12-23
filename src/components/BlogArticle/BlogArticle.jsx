import { createElement, Fragment } from 'react'
import { Link } from 'react-router'
import { blogCopy } from '../../data/blog/blogCopy.js'
import { linkAddress, referenceLinks } from '../../data/blog/blogModel.js'
import { profile } from '../../data/site.js'
import { routes } from '../../routes.js'
import BlogPhoto from './BlogPhoto.jsx'
import './BlogArticle.css'

const elements = { paragraph: 'p', bulletList: 'ul', orderedList: 'ol', listItem: 'li', blockquote: 'blockquote' }
const marks = { bold: 'strong', italic: 'em', underline: 'u' }

function renderNode(node, index) {
  if (node.type === 'text') {
    const text = (node.marks ?? []).reduce((value, mark) => {
      if (mark.type === 'link') {
        const href = linkAddress(mark.attrs?.href)
        return href ? <a href={href}>{value}</a> : value
      }
      const element = Object.hasOwn(marks, mark.type) && marks[mark.type]
      return element ? createElement(element, null, value) : value
    }, node.text)
    return <Fragment key={index}>{text}</Fragment>
  }
  if (node.type === 'hardBreak') return <br key={index} />
  const element = node.type === 'heading'
    ? (node.attrs?.level === 3 ? 'h3' : 'h2')
    : Object.hasOwn(elements, node.type) && elements[node.type]
  if (!element) return null
  const start = node.type === 'orderedList' && Number.isSafeInteger(node.attrs?.start) ? node.attrs.start : undefined
  return createElement(element, { key: index, start }, node.content?.map(renderNode))
}

export default function BlogArticle({ article, language, children, publishedAt, modifiedAt, sample }) {
  const copy = blogCopy[language]
  const content = article[language]
  const authorPath = routes.about + (language === 'en' ? '?lang=en' : '')
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'long' })
  const references = referenceLinks(content.references).map(linkAddress).filter(url => /^https?:\/\//.test(url ?? ''))

  return (
    <article className="blog-article" lang={language}>
      {children}
      <header className="blog-article-header">
        <p className="blog-category">{copy.categories[article.category]}</p>
        <h1>{content.title || copy.untitled}</h1>
        {content.summary && <p className="blog-article-summary">{content.summary}</p>}
        <div className="blog-byline">
          {article.author === profile.name ? <Link to={authorPath}>{article.author}</Link> : <span>{article.author}</span>}
          {publishedAt && <time dateTime={publishedAt}>{dateFormat.format(new Date(publishedAt))}</time>}
          {modifiedAt && <span>{copy.updated} <time dateTime={modifiedAt}>{dateFormat.format(new Date(modifiedAt))}</time></span>}
        </div>
        {sample && <p className="blog-sample">{copy.sample}</p>}
      </header>
      <BlogPhoto src={article.image} alt={content.imageAlt} />
      <div className="blog-article-body blog-rich-text">{content.body.content?.map(renderNode)}</div>
      {references.length > 0 && (
        <section className="blog-article-body blog-rich-text">
          <h2>{copy.references}</h2>
          <ul>{references.map(url => <li key={url}><a href={url}>{url}</a></li>)}</ul>
        </section>
      )}
    </article>
  )
}
