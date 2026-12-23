import { blogLanguages } from '../../../../data/blog/blogModel.js'
import { languageNames } from '../adminBlogCopy.js'
import BlogTranslationFields from './BlogTranslationFields.jsx'

export default function BlogLanguageFields({ draft, locale, onLocaleChange, onChange, copy }) {
  return (
    <div className="admin-blog-editor-main">
      <div className="admin-blog-languages" role="group" aria-label="Español / English">
        {blogLanguages.map(language => (
          <button type="button" key={language} lang={language} aria-pressed={language === locale} onClick={() => onLocaleChange(language)}>
            {languageNames[language]}
          </button>
        ))}
      </div>
      {blogLanguages.map(language => (
        <div key={language} hidden={language !== locale}>
          <BlogTranslationFields
            content={draft[language]}
            locale={language}
            onChange={onChange}
            copy={copy}
          />
        </div>
      ))}
    </div>
  )
}
