import { blogPageSizes } from '../../data/blog/blogPagination.js'
import { blogCopy } from '../../i18n/blogCopy.js'
import './BlogPagination.css'

export default function BlogPagination({ language, page, pageSize, pageCount, totalArticles, onPageChange, onPageSizeChange }) {
  if (totalArticles <= blogPageSizes[0]) return null

  const copy = blogCopy[language].pagination

  return (
    <div className="blog-pagination">
      <label className="blog-pagination-size">
        {copy.perPage}
        <select value={pageSize} onChange={event => onPageSizeChange(Number(event.target.value))}>
          {blogPageSizes.map(size => <option key={size} value={size}>{size}</option>)}
        </select>
      </label>
      {pageCount > 1 && (
        <nav className="blog-pagination-nav" aria-label={copy.label}>
          <button type="button" aria-label={copy.previous} disabled={page === 1} onClick={() => onPageChange(page - 1)}>
            <span className="icon blog-pagination-arrow-left" aria-hidden="true" />
          </button>
          <span role="status">{copy.position(page, pageCount)}</span>
          <button type="button" aria-label={copy.next} disabled={page === pageCount} onClick={() => onPageChange(page + 1)}>
            <span className="icon blog-pagination-arrow-right" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  )
}
