import { memo } from 'react'
import { articlePath } from '../../../../data/blog/blogModel.js'
import { brand } from '../../../../data/site.js'
import BlogField from './BlogField.jsx'
import RichTextEditor from './RichTextEditor.jsx'

function BlogTranslationFields({ content, locale, onChange, copy }) {
  const title = content.seoTitle || (content.title ? content.title + ' | ' + brand.wordmark : brand.wordmark)
  const path = articlePath(content.slug, locale)
  const bodyId = 'admin-blog-body-' + locale

  function changeField(field, value) {
    onChange(locale, field, value)
  }

  return (
    <>
      <div className="admin-blog-panel admin-blog-writing-panel">
        <BlogField label={copy.titleField}>
          <input className="admin-blog-title-input" value={content.title} onChange={event => changeField('title', event.target.value)} />
        </BlogField>
        <BlogField label={copy.summary}>
          <textarea rows="3" value={content.summary} onChange={event => changeField('summary', event.target.value)} />
        </BlogField>
        <div className="admin-blog-field">
          <span id={bodyId}>{copy.body}</span>
          <RichTextEditor value={content.body} onChange={value => changeField('body', value)} copy={copy} id={bodyId} locale={locale} />
        </div>
        <BlogField label={copy.references} hint={copy.referencesHint}>
          <textarea rows="2" value={content.references} onChange={event => changeField('references', event.target.value)} />
        </BlogField>
        <BlogField label={copy.imageAlt} hint={copy.imageHint}>
          <input value={content.imageAlt} onChange={event => changeField('imageAlt', event.target.value)} />
        </BlogField>
      </div>
      <details className="admin-blog-panel admin-blog-seo" open>
        <summary>{copy.seo}</summary>
        <div className="admin-blog-seo-fields">
          <BlogField label={copy.slug} hint={copy.slugHint}>
            <div className="admin-blog-slug">
              <span aria-hidden="true">/blog/</span>
              <input value={content.slug} onChange={event => changeField('slug', event.target.value)} />
              {locale === 'en' && <span aria-hidden="true">?lang=en</span>}
            </div>
          </BlogField>
          <BlogField label={copy.seoTitle + ' · ' + copy.optional}>
            <input value={content.seoTitle} placeholder={title} onChange={event => changeField('seoTitle', event.target.value)} />
          </BlogField>
          <BlogField label={copy.descriptionField + ' · ' + copy.optional}>
            <textarea rows="2" value={content.description} placeholder={content.summary} onChange={event => changeField('description', event.target.value)} />
          </BlogField>
          <div className="admin-blog-search-preview">
            <h3>{copy.searchPreview}</h3>
            <p>{window.location.host + path}</p>
            <strong>{title}</strong>
            <p>{content.description || content.summary}</p>
          </div>
        </div>
      </details>
    </>
  )
}

export default memo(BlogTranslationFields)
