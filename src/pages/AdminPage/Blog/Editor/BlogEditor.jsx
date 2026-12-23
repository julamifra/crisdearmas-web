import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { blogLanguages } from '../../../../data/blog/blogModel.js'
import { AdminBackLink } from '../../Layout/AdminLayout.jsx'
import { BlogConfirmation } from '../BlogDialog.jsx'
import BlogHeader from '../BlogHeader.jsx'
import { languageNames } from '../adminBlogCopy.js'
import BlogEditorSidebar from './BlogEditorSidebar.jsx'
import BlogLanguageFields from './BlogLanguageFields.jsx'
import BlogPreview from './BlogPreview.jsx'
import { draftIssues, hasPublicationIssues } from './blogDraft.js'
import useBlogDraft from './useBlogDraft.js'

function PublicationIssues({ issues, copy, ref }) {
  const labels = {
    title: copy.titleField,
    summary: copy.summary,
    body: copy.body,
    slug: copy.slug,
    duplicate: copy.duplicate,
    category: copy.category,
    image: copy.cover,
    author: copy.author,
    references: copy.references,
  }

  return (
    <div className="admin-blog-feedback admin-blog-error" role="alert" ref={ref} tabIndex={-1}>
      <strong>{copy.publishIssues}</strong>
      {Object.entries(issues).filter(([, fields]) => fields.length).map(([group, fields]) => (
        <p key={group}>{(languageNames[group] ?? copy.general) + ' · ' + fields.map(field => labels[field]).join(', ')}</p>
      ))}
    </div>
  )
}

export default function BlogEditor({ records, record, copy, language, base, suffix }) {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { draft, dirty, savedRecord, updateShared, updateTranslation, save } = useBlogDraft(record)
  const [locale, setLocale] = useState(language)
  const [feedback, setFeedback] = useState(() => state?.message ? { message: state.message } : null)
  const [showIssues, setShowIssues] = useState(false)
  const [coverBroken, setCoverBroken] = useState(false)
  const [dialog, setDialog] = useState(null)
  const issueList = useRef(null)
  const issues = showIssues ? draftIssues(draft, records, savedRecord?.id, coverBroken) : null

  function closeDialog() {
    setDialog(null)
  }

  function saveArticle(action) {
    try {
      const saved = save(action)
      const message = { draft: copy.saved, publish: copy.publishedNotice, withdraw: copy.withdrawn }[action]
      if (!savedRecord) navigate(base + '/' + saved.id + suffix, { replace: true, state: { message } })
      setShowIssues(false)
      setFeedback({ message })
    } catch (error) {
      const failureMessages = { conflict: copy.conflict, invalid: copy.publishIssues }
      setFeedback({ error: true, message: failureMessages[error.message] ?? copy.saveError })
    }
    closeDialog()
  }

  function requestPublication() {
    const currentIssues = issues ?? draftIssues(draft, records, savedRecord?.id, coverBroken)
    if (hasPublicationIssues(currentIssues)) {
      setFeedback(null)
      setShowIssues(true)
      if (currentIssues[locale].length === 0) {
        setLocale(blogLanguages.find(key => currentIssues[key].length) ?? locale)
      }
      requestAnimationFrame(() => issueList.current?.focus())
      return
    }

    const lastSlugs = savedRecord?.lastPublishedSlugs
    if (lastSlugs && blogLanguages.some(key => lastSlugs[key] && lastSlugs[key] !== draft[key].slug)) {
      setDialog('publish')
      return
    }
    saveArticle('publish')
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
      <BlogHeader title={record ? copy.editPost : copy.newPost} description={dirty ? copy.unsaved : copy.local}>
        <div className="admin-blog-actions">
          <button type="button" className="admin-blog-button" onClick={() => setDialog('preview')}>{copy.preview}</button>
          <button type="button" className="admin-blog-button" onClick={() => saveArticle('draft')}>{copy.save}</button>
          <button type="button" className="admin-blog-button primary" onClick={requestPublication}>
            {record?.published ? copy.publishUpdate : copy.publish}
          </button>
        </div>
      </BlogHeader>
      {feedback && (
        <p className={'admin-blog-feedback' + (feedback.error ? ' admin-blog-error' : '')} role={feedback.error ? 'alert' : 'status'}>
          {feedback.message}
        </p>
      )}
      {issues && hasPublicationIssues(issues) && <PublicationIssues issues={issues} copy={copy} ref={issueList} />}

      <div className="admin-blog-editor-layout">
        <BlogLanguageFields draft={draft} locale={locale} onLocaleChange={setLocale} onChange={updateTranslation} copy={copy} />
        <BlogEditorSidebar
          draft={draft}
          published={record?.published}
          language={language}
          locale={locale}
          copy={copy}
          onChange={updateShared}
          onCoverError={setCoverBroken}
          onWithdraw={() => setDialog('withdraw')}
        />
      </div>

      {dialog === 'preview' && (
        <BlogPreview draft={draft} locale={locale} published={record?.published} copy={copy} onLocaleChange={setLocale} onClose={closeDialog} />
      )}
      {(dialog === 'publish' || dialog === 'withdraw') && (
        <BlogConfirmation {...confirmation} cancelLabel={copy.cancel} onCancel={closeDialog} onConfirm={() => saveArticle(dialog)} />
      )}
    </>
  )
}
