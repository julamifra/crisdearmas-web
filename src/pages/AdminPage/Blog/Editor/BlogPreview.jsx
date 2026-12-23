import BlogArticle from '../../../../components/BlogArticle/BlogArticle.jsx'
import { blogLanguages } from '../../../../data/blog/blogModel.js'
import BlogDialog from '../BlogDialog.jsx'
import { languageNames } from '../adminBlogCopy.js'

export default function BlogPreview({ draft, locale, published, copy, onLocaleChange, onClose }) {
  return (
    <BlogDialog title={copy.preview} className="admin-blog-dialog-wide" onClose={onClose}>
      <div className="admin-blog-preview-toolbar">
        <h2>{copy.preview}</h2>
        <div className="admin-blog-actions">
          {blogLanguages.map(language => (
            <button
              key={language}
              className="admin-blog-button"
              type="button"
              lang={language}
              aria-pressed={language === locale}
              onClick={() => onLocaleChange(language)}
            >
              {languageNames[language]}
            </button>
          ))}
          <button className="admin-blog-button" type="button" onClick={onClose} autoFocus>{copy.close}</button>
        </div>
      </div>
      <BlogArticle
        article={draft}
        language={locale}
        publishedAt={published?.publishedAt}
        modifiedAt={published?.modifiedAt}
      />
    </BlogDialog>
  )
}
