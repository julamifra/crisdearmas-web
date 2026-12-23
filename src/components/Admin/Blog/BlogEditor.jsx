import { useRef, useState } from 'react'
import { Link, useBeforeUnload, useLocation, useNavigate } from 'react-router'
import { blogCopy } from '../../../data/blog/blogCopy.js'
import { articlePath, blogCategories, blogLanguages, newBlogPost, publicationIssues, slugFromTitle } from '../../../data/blog/blogModel.js'
import { changeBlogPosts, saveBlogPost } from '../../../data/blog/blogStore.js'
import BlogArticle from '../../BlogArticle/BlogArticle.jsx'
import { AdminBackLink, AdminHeading } from '../AdminLayout.jsx'
import BlogCoverField from './BlogCoverField.jsx'
import BlogDialog, { BlogConfirmation } from './BlogDialog.jsx'
import BlogField from './BlogField.jsx'
import BlogTranslationFields from './BlogTranslationFields.jsx'
import { languageNames } from './adminBlogCopy.js'

export default function BlogEditor({ records, record, copy, language, base, suffix }) {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [draft, setDraft] = useState(() => record?.draft ?? newBlogPost())
  const [baseline, setBaseline] = useState(draft)
  const [locale, setLocale] = useState(language)
  const [feedback, setFeedback] = useState(state?.message ? { message: state.message } : null)
  const [showIssues, setShowIssues] = useState(false)
  const [coverBroken, setCoverBroken] = useState(false)
  const [dialog, setDialog] = useState(null)
  const issueList = useRef(null)
  const dirty = JSON.stringify(draft) !== JSON.stringify(baseline)
  const issues = publicationIssues(draft, records, record?.id)
  if (coverBroken && !issues.shared.includes('image')) issues.shared.push('image')
  const labels = {
    title: copy.titleField, summary: copy.summary, body: copy.body, slug: copy.slug, duplicate: copy.duplicate,
    category: copy.category, image: copy.cover, author: copy.author, references: copy.references,
  }

  useBeforeUnload(event => {
    if (dirty) { event.preventDefault(); event.returnValue = '' }
  })

  function updateShared(field, value) {
    setDraft(current => ({ ...current, [field]: value }))
  }

  function updateTranslation(nextLanguage, field, value) {
    setDraft(current => {
      const previous = current[nextLanguage]
      const translation = { ...previous, [field]: value }
      if (field === 'title' && !record?.lastPublishedSlugs[nextLanguage] && (!previous.slug || previous.slug === slugFromTitle(previous.title))) {
        translation.slug = slugFromTitle(value)
      }
      return { ...current, [nextLanguage]: translation }
    })
  }

  function save(action) {
    const id = record?.id ?? crypto.randomUUID()
    const content = {
      ...draft,
      author: draft.author.trim(),
      image: draft.image.trim(),
      ...Object.fromEntries(blogLanguages.map(key => [
        key, Object.fromEntries(Object.entries(draft[key]).map(([field, value]) => [field, typeof value === 'string' ? value.trim() : value])),
      ])),
    }

    try {
      changeBlogPosts(current => {
        if (record && JSON.stringify(current.find(post => post.id === id)) !== JSON.stringify(record)) throw new Error('conflict')
        if (action === 'publish' && Object.values(publicationIssues(content, current, id)).some(fields => fields.length)) {
          throw new Error('invalid')
        }
        return saveBlogPost(current, id, content, action)
      })
    } catch (error) {
      setFeedback({ error: true, message: error.message === 'conflict' ? copy.conflict : error.message === 'invalid' ? copy.publishIssues : copy.saveError })
      setDialog(null)
      return
    }

    const message = { draft: copy.saved, publish: copy.publishedNotice, withdraw: copy.withdrawn }[action]
    if (!record) navigate(base + '/' + id + suffix, { replace: true, state: { message } })
    setBaseline(content)
    setDraft(content)
    setShowIssues(false)
    setDialog(null)
    setFeedback({ message })
  }

  function requestPublication() {
    if (Object.values(issues).some(fields => fields.length)) {
      setFeedback(null)
      setShowIssues(true)
      if (issues[locale].length === 0) setLocale(blogLanguages.find(key => issues[key].length) ?? locale)
      requestAnimationFrame(() => issueList.current?.focus())
      return
    }
    if (record && blogLanguages.some(key => record.lastPublishedSlugs[key] && record.lastPublishedSlugs[key] !== draft[key].slug)) {
      setDialog('publish')
      return
    }
    save('publish')
  }

  const confirmation = dialog === 'withdraw'
    ? { title: copy.withdrawConfirm, description: copy.withdrawBody, confirmLabel: copy.withdraw }
    : { title: copy.confirmSlugs, description: copy.slugChange, confirmLabel: copy.publishUpdate }

  return (
    <>
      <AdminBackLink to={base + suffix} onClick={event => {
        if (dirty && !window.confirm(copy.unsaved)) event.preventDefault()
      }}>
        {copy.back}
      </AdminBackLink>
      <div className="admin-blog-header">
        <div>
          <AdminHeading>{record ? copy.editPost : copy.newPost}</AdminHeading>
          <p>{dirty ? copy.unsaved : copy.local}</p>
        </div>
        <div className="admin-blog-actions">
          <button type="button" className="admin-blog-button" onClick={() => setDialog('preview')}>{copy.preview}</button>
          <button type="button" className="admin-blog-button" onClick={() => save('draft')}>{copy.save}</button>
          <button type="button" className="admin-blog-button primary" onClick={requestPublication}>{record?.published ? copy.publishUpdate : copy.publish}</button>
        </div>
      </div>
      {feedback && <p className={'admin-blog-feedback' + (feedback.error ? ' admin-blog-error' : '')} role={feedback.error ? 'alert' : 'status'}>{feedback.message}</p>}
      {showIssues && Object.values(issues).some(fields => fields.length) && (
        <div className="admin-blog-feedback admin-blog-error" role="alert" ref={issueList} tabIndex={-1}>
          <strong>{copy.publishIssues}</strong>
          {Object.entries(issues).map(([key, fields]) => fields.length > 0 && (
            <p key={key}>{(languageNames[key] ?? copy.general) + ' · ' + fields.map(field => labels[field]).join(', ')}</p>
          ))}
        </div>
      )}

      <div className="admin-blog-editor-layout">
        <div className="admin-blog-editor-main">
          <div className="admin-blog-languages" role="group" aria-label="Español / English">
            {blogLanguages.map(key => (
              <button type="button" key={key} lang={key} aria-pressed={key === locale} onClick={() => setLocale(key)}>{languageNames[key]}</button>
            ))}
          </div>
          {blogLanguages.map(key => (
            <div key={key} hidden={key !== locale}>
              <BlogTranslationFields article={draft} locale={key} onChange={(field, value) => updateTranslation(key, field, value)} copy={copy} />
            </div>
          ))}
        </div>
        <aside className="admin-blog-editor-sidebar">
          <section className="admin-blog-panel">
            <h2>{copy.general}</h2>
            <BlogField label={copy.author}><input value={draft.author} onChange={event => updateShared('author', event.target.value)} /></BlogField>
            <BlogField label={copy.category}>
              <select value={draft.category} onChange={event => updateShared('category', event.target.value)}>
                <option value="">{copy.selectCategory}</option>
                {blogCategories.map(key => <option key={key} value={key}>{blogCopy[language].categories[key]}</option>)}
              </select>
            </BlogField>
            <label className="admin-blog-checkbox">
              <input type="checkbox" checked={draft.featured} onChange={event => updateShared('featured', event.target.checked)} />
              {copy.feature}
            </label>
            {record?.published && (
              <div className="admin-blog-public-actions">
                <Link to={articlePath(record.published.content, locale)} target="_blank" rel="noopener">{copy.publicLink}</Link>
                <button className="admin-blog-button danger" type="button" onClick={() => setDialog('withdraw')}>{copy.withdraw}</button>
              </div>
            )}
          </section>
          <section className="admin-blog-panel">
            <h2>{copy.cover}</h2>
            <BlogCoverField image={draft.image} onChange={value => updateShared('image', value)} onImageError={setCoverBroken} copy={copy} />
          </section>
        </aside>
      </div>

      {dialog === 'preview' && (
        <BlogDialog title={copy.preview} wide onClose={() => setDialog(null)}>
          <div className="admin-blog-preview-toolbar">
            <h2>{copy.preview}</h2>
            <div className="admin-blog-actions">
              {blogLanguages.map(key => <button key={key} className="admin-blog-button" type="button" lang={key} aria-pressed={key === locale} onClick={() => setLocale(key)}>{languageNames[key]}</button>)}
              <button className="admin-blog-button" type="button" onClick={() => setDialog(null)} autoFocus>{copy.close}</button>
            </div>
          </div>
          <BlogArticle article={draft} language={locale} publishedAt={record?.published?.publishedAt} modifiedAt={record?.published?.modifiedAt} />
        </BlogDialog>
      )}
      {(dialog === 'publish' || dialog === 'withdraw') && (
        <BlogConfirmation
          {...confirmation}
          cancelLabel={copy.cancel}
          onCancel={() => setDialog(null)}
          onConfirm={() => save(dialog)}
        />
      )}
    </>
  )
}
