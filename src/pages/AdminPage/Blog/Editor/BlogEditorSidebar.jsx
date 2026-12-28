import { Link } from 'react-router'
import { blogCategories } from '../../../../data/blog/blogModel.js'
import { blogCopy } from '../../../../i18n/blogCopy.js'
import { articlePath } from '../../../../routes.js'
import BlogCoverField from './BlogCoverField.jsx'
import BlogField from './BlogField.jsx'

export default function BlogEditorSidebar({
  draft, published, language, locale, copy, onChange, coverSource, coverError,
  onRetryCover, onChangeCover, onUploading, onCoverError, onWithdraw,
}) {
  return (
    <aside className="admin-blog-editor-sidebar">
      <section className="admin-blog-panel">
        <h2>{copy.general}</h2>
        <BlogField label={copy.author}>
          <input value={draft.author} onChange={event => onChange('author', event.target.value)} />
        </BlogField>
        <BlogField label={copy.category}>
          <select value={draft.category} onChange={event => onChange('category', event.target.value)}>
            <option value="">{copy.selectCategory}</option>
            {blogCategories.map(category => (
              <option key={category} value={category}>{blogCopy[language].categories[category]}</option>
            ))}
          </select>
        </BlogField>
        <label className="admin-blog-checkbox">
          <input type="checkbox" checked={draft.featured} onChange={event => onChange('featured', event.target.checked)} />
          {copy.feature}
        </label>
        {published && (
          <div className="admin-blog-public-actions">
            <Link to={articlePath(published.content[locale].slug, locale)} target="_blank" rel="noopener">{copy.publicLink}</Link>
            <button type="button" className="admin-blog-button danger" onClick={onWithdraw}>{copy.withdraw}</button>
          </div>
        )}
      </section>
      <section className="admin-blog-panel">
        <h2>{copy.cover}</h2>
        <BlogCoverField
          image={draft.image} source={coverSource} uploaded={Boolean(draft.coverPath)} coverError={coverError} onRetryCover={onRetryCover}
          onChange={onChangeCover} onUploading={onUploading} onImageError={onCoverError} copy={copy}
        />
      </section>
    </aside>
  )
}
