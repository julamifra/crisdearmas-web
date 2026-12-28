import { useRef, useState } from 'react'
import { Link } from 'react-router'
import BlogPagination from '../../../components/BlogPagination/BlogPagination.jsx'
import { blogCategories } from '../../../data/blog/blogModel.js'
import { defaultBlogPageSize, paginateArticles } from '../../../data/blog/blogPagination.js'
import { blogCopy } from '../../../i18n/blogCopy.js'
import { deleteAdminArticle } from '../../../services/blog/adminBlogService.js'
import { routes } from '../../../routes.js'
import BlogPhoto from '../../../components/BlogArticle/BlogPhoto.jsx'
import { AdminBackLink } from '../Layout/AdminLayout.jsx'
import { BlogConfirmation } from './BlogDialog.jsx'
import BlogHeader from './BlogHeader.jsx'
import BlogStatus from './BlogStatus.jsx'

function BlogListRow({ record, copy, language, dateFormat, editPath, onDelete }) {
  const post = record.draft
  const title = post[language].title || post.es.title || post.en.title || copy.untitled
  const thumbnail = record.thumbnail ?? post.image
  const subtitle = blogCopy[language].categories[post.category]

  return (
    <li className="admin-blog-row">
      <div className="admin-blog-thumb">
        {thumbnail
          ? <BlogPhoto src={thumbnail} />
          : <img src="/icons/icon-document.svg" width="24" height="24" alt="" />}
      </div>
      <div className="admin-blog-row-title">
        <Link to={editPath}>{title}</Link>
        <p>{subtitle}</p>
      </div>
      <div className="admin-blog-row-state">
        <BlogStatus published={record.published} copy={copy} />
        {record.pending && <small>{copy.pending}</small>}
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
  const [category, setCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(defaultBlogPageSize)
  const [deleting, setDeleting] = useState(null)
  const [deletePending, setDeletePending] = useState(false)
  const [deletedIds, setDeletedIds] = useState([])
  const [feedback, setFeedback] = useState(null)
  const countRef = useRef(null)
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium' })
  const normalizedQuery = query.trim().toLocaleLowerCase(language)
  const remaining = records.filter(record => !deletedIds.includes(record.id))
  const results = remaining.filter(record => {
    const status = record.published ? 'published' : 'draft'
    const titles = [record.draft.es.title, record.draft.en.title]
    return (filter === 'all' || filter === status)
      && (category === 'all' || category === record.draft.category)
      && titles.some(title => title.toLocaleLowerCase(language).includes(normalizedQuery))
  })
  const { articles: pageArticles, ...pagination } = paginateArticles(results, page, pageSize)

  function changePage(nextPage) {
    setPage(nextPage)
    countRef.current?.focus()
  }

  async function deletePost() {
    if (deletePending) return
    setDeletePending(true)
    try {
      await deleteAdminArticle(deleting.id, deleting.version)
      setDeletedIds(ids => [...ids, deleting.id])
      setFeedback({ message: copy.removed })
    } catch (error) {
      setFeedback({ message: error.message === 'blog_conflict' ? copy.conflict : copy.deleteError, error: true })
    } finally {
      setDeletePending(false)
      setDeleting(null)
    }
  }

  return (
    <>
      <AdminBackLink to={routes.admin + suffix}>{backToAdmin}</AdminBackLink>
      <BlogHeader title={copy.title} description={copy.description}>
        <Link className="admin-blog-button primary" to={base + '/nuevo' + suffix}>{copy.newPost}</Link>
      </BlogHeader>
      <section className="admin-blog-list" aria-label={copy.article}>
        <div className="admin-blog-filters">
          <label>
            <span>{copy.search}</span>
            <input type="search" value={query} onChange={event => {
              setQuery(event.target.value)
              setPage(1)
            }} />
          </label>
          <label>
            <span>{copy.filter}</span>
            <select value={filter} onChange={event => {
              setFilter(event.target.value)
              setPage(1)
            }}>
              {['all', 'draft', 'published'].map(key => <option key={key} value={key}>{copy[key]}</option>)}
            </select>
          </label>
          <label>
            <span>{copy.category}</span>
            <select value={category} onChange={event => {
              setCategory(event.target.value)
              setPage(1)
            }}>
              <option value="all">{copy.allCategories}</option>
              {blogCategories.map(key => (
                <option key={key} value={key}>{blogCopy[language].categories[key]}</option>
              ))}
              <option value="">{copy.uncategorized}</option>
            </select>
          </label>
        </div>
        <p className="admin-blog-count" ref={countRef} tabIndex={-1} role="status">{copy.count(results.length)}</p>
        {feedback && <p className="admin-blog-feedback" role={feedback.error ? 'alert' : 'status'}>{feedback.message}</p>}
        {results.length ? (
          <>
            <ul className="admin-blog-rows" role="list">
              {pageArticles.map(record => (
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
            <BlogPagination
              {...pagination}
              language={language}
              onPageChange={changePage}
              onPageSizeChange={size => {
                setPageSize(size)
                changePage(1)
              }}
            />
          </>
        ) : <p className="admin-blog-empty">{remaining.length ? copy.noResults : copy.empty}</p>}
      </section>
      {deleting && (
        <BlogConfirmation
          title={copy.removeTitle}
          description={deleting.published ? copy.removePublished : copy.removeDraft}
          cancelLabel={copy.cancel}
          confirmLabel={copy.remove}
          confirmClassName="danger filled"
          onCancel={() => { if (!deletePending) setDeleting(null) }}
          onConfirm={deletePost}
          pending={deletePending}
        />
      )}
    </>
  )
}
