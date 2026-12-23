import { useState } from 'react'
import { Link } from 'react-router'
import { blogCopy } from '../../../data/blog/blogCopy.js'
import { changeBlogPosts } from '../../../data/blog/blogStore.js'
import { routes } from '../../../routes.js'
import BlogPhoto from '../../BlogArticle/BlogPhoto.jsx'
import { AdminBackLink, AdminHeading } from '../AdminLayout.jsx'
import { BlogConfirmation } from './BlogDialog.jsx'

function BlogListRow({ record, copy, language, dateFormat, editPath, onDelete }) {
  const post = record.draft
  const title = post[language].title || post.es.title || post.en.title || copy.untitled
  const hasDraftChanges = record.published && JSON.stringify(post) !== JSON.stringify(record.published.content)
  const subtitle = [blogCopy[language].categories[post.category], record.sample && copy.sample].filter(Boolean).join(' · ')

  return (
    <li className="admin-blog-row">
      <div className="admin-blog-thumb">
        {post.image
          ? <BlogPhoto src={post.image} />
          : <img src="/icons/icon-document.svg" width="24" height="24" alt="" />}
      </div>
      <div className="admin-blog-row-title">
        <Link to={editPath}>{title}</Link>
        <p>{subtitle}</p>
      </div>
      <div className="admin-blog-row-state">
        <span className="admin-blog-status" data-published={Boolean(record.published)}>
          {record.published ? copy.published : copy.draft}
        </span>
        {hasDraftChanges && <small>{copy.pending}</small>}
      </div>
      <div className="admin-blog-row-date">
        {record.updatedAt && (
          <time dateTime={record.updatedAt} aria-label={copy.updated}>{dateFormat.format(new Date(record.updatedAt))}</time>
        )}
      </div>
      <div className="admin-blog-row-actions">
        <Link className="admin-blog-button" to={editPath} aria-label={copy.edit + ' · ' + title}>{copy.edit}</Link>
        <button className="admin-blog-button danger" type="button" onClick={onDelete} aria-label={copy.remove + ' · ' + title}>
          {copy.remove}
        </button>
      </div>
    </li>
  )
}

export default function BlogList({ records, copy, language, base, suffix, backToAdmin }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [deleting, setDeleting] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium' })
  const normalizedQuery = query.trim().toLocaleLowerCase(language)
  const results = records.filter(record => {
    const status = record.published ? 'published' : 'draft'
    const titles = [record.draft.es.title, record.draft.en.title]
    return (filter === 'all' || filter === status) && titles.some(title => title.toLocaleLowerCase(language).includes(normalizedQuery))
  })

  function deletePost() {
    try {
      changeBlogPosts(posts => posts.filter(post => post.id !== deleting.id))
      setFeedback({ message: copy.removed })
    } catch {
      setFeedback({ message: copy.saveError, error: true })
    }
    setDeleting(null)
  }

  return (
    <>
      <AdminBackLink to={routes.admin + suffix}>{backToAdmin}</AdminBackLink>
      <div className="admin-blog-header">
        <div>
          <AdminHeading>{copy.title}</AdminHeading>
          <p>{copy.description}</p>
        </div>
        <Link className="admin-blog-button primary" to={base + '/nuevo' + suffix}>{copy.newPost}</Link>
      </div>
      <p className="admin-blog-local">{copy.local}</p>
      <section className="admin-blog-list" aria-label={copy.article}>
        <div className="admin-blog-filters">
          <label>
            <span>{copy.search}</span>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <label>
            <span>{copy.filter}</span>
            <select value={filter} onChange={event => setFilter(event.target.value)}>
              {['all', 'draft', 'published'].map(key => <option key={key} value={key}>{copy[key]}</option>)}
            </select>
          </label>
        </div>
        <p className="admin-blog-count" role="status">{copy.count(results.length)}</p>
        {feedback && <p className="admin-blog-feedback" role={feedback.error ? 'alert' : 'status'}>{feedback.message}</p>}
        {results.length ? (
          <ul className="admin-blog-rows" role="list">
            {results.map(record => (
              <BlogListRow
                key={record.id}
                record={record}
                copy={copy}
                language={language}
                dateFormat={dateFormat}
                editPath={base + '/' + record.id + suffix}
                onDelete={() => setDeleting(record)}
              />
            ))}
          </ul>
        ) : <p className="admin-blog-empty">{records.length ? copy.noResults : copy.empty}</p>}
      </section>
      {deleting && (
        <BlogConfirmation
          title={copy.removeTitle}
          description={deleting.published ? copy.removePublished : copy.removeDraft}
          cancelLabel={copy.cancel}
          confirmLabel={copy.remove}
          confirmClassName="danger filled"
          onCancel={() => setDeleting(null)}
          onConfirm={deletePost}
        />
      )}
    </>
  )
}
