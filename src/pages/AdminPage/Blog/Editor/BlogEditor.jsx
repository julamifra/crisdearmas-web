import { useCallback, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { blogLanguages } from '../../../../data/blog/blogModel.js'
import { articlePath } from '../../../../routes.js'
import { AdminBackLink } from '../../Layout/AdminLayout.jsx'
import { BlogConfirmation } from '../BlogDialog.jsx'
import BlogHeader from '../BlogHeader.jsx'
import BlogStatus from '../BlogStatus.jsx'
import { languageNames } from '../adminBlogCopy.js'
import BlogEditorSidebar from './BlogEditorSidebar.jsx'
import BlogLanguageFields from './BlogLanguageFields.jsx'
import BlogPreview from './BlogPreview.jsx'
import { draftIssues, hasPublicationIssues } from './blogDraft.js'
import useBlogDraft from './useBlogDraft.js'
import { loadBlogCover } from '../../../../services/blog/blogCoverService.js'
import useAsyncQuery from '../../../../hooks/useAsyncQuery.js'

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

export default function BlogEditor({ record, copy, language, base, suffix }) {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { draft, dirty, savedRecord, updateShared, updateTranslation, updateCover, save } = useBlogDraft(record)
  const [locale, setLocale] = useState(language)
  const [feedback, setFeedback] = useState(() => state?.message ? { message: state.message } : null)
  const [showIssues, setShowIssues] = useState(false)
  const [serverIssue, setServerIssue] = useState(null)
  const [coverBroken, setCoverBroken] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [dialog, setDialog] = useState(null)
  const issueList = useRef(null)
  const loadCover = useCallback(() => loadBlogCover(draft.coverPath), [draft.coverPath])
  const cover = useAsyncQuery(draft.coverPath ? loadCover : null)
  const coverSource = draft.coverPath ? cover.data : draft.image
  const blocked = saving || uploading
  const clientIssues = showIssues ? draftIssues(draft, coverBroken || Boolean(cover.error)) : null
  const issues = serverIssue ?? clientIssues
  const published = savedRecord?.published
  const pending = useMemo(() => {
    // Both snapshots come from the same JSONB response, with the same key ordering.
    return Boolean(published && JSON.stringify(savedRecord.draft) !== JSON.stringify(published.content))
  }, [published, savedRecord])
  const draftStatus = dirty ? copy.unsaved : pending ? copy.pending : null

  function changeCover(image, path) {
    setCoverBroken(false)
    updateCover(image, path)
  }

  function closeDialog() {
    if (!saving) setDialog(null)
  }

  async function saveArticle(action) {
    if (blocked) return
    setSaving(true)
    setServerIssue(null)
    try {
      const saved = await save(action)
      const message = { draft: copy.saved, publish: copy.publishedNotice, withdraw: copy.withdrawn }[action]
      if (!savedRecord) navigate(base + '/' + saved.id + suffix, { replace: true, state: { message } })
      setShowIssues(false)
      setFeedback({ message })
    } catch (error) {
      const [group, field] = error.details?.split('.') ?? []
      if (field && ['shared', ...blogLanguages].includes(group) && ['blog_invalid', 'blog_duplicate_slug'].includes(error.message)) {
        setFeedback(null)
        setServerIssue({ [group]: [field] })
        if (group !== 'shared') setLocale(group)
        requestAnimationFrame(() => issueList.current?.focus())
      } else {
        setFeedback({ error: true, message: error.message === 'blog_conflict' ? copy.conflict : copy.saveError })
      }
    } finally {
      setSaving(false)
      setDialog(null)
    }
  }

  function requestPublication() {
    setServerIssue(null)
    const currentIssues = clientIssues ?? draftIssues(draft, coverBroken || Boolean(cover.error))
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
    : { title: copy.confirmSlugs, description: copy.slugChange, confirmLabel: published ? copy.publishUpdate : copy.publish }

  return (
    <>
      <AdminBackLink to={base + suffix} onClick={event => {
        if (saving || (dirty && !window.confirm(copy.unsaved))) event.preventDefault()
      }}>
        {copy.back}
      </AdminBackLink>
      <BlogHeader
        title={record ? copy.editPost : copy.newPost}
        details={(
          <div className="admin-blog-editor-status">
            <div className="admin-blog-public-actions">
              <BlogStatus published={Boolean(published)} copy={copy} />
              {published && (
                <>
                  <Link to={articlePath(published.content[locale].slug, locale)} target="_blank" rel="noopener">{copy.publicLink}</Link>
                  <button type="button" className="admin-blog-withdraw" disabled={blocked} onClick={() => setDialog('withdraw')}>{copy.withdraw}</button>
                </>
              )}
            </div>
            {draftStatus && <p className="admin-blog-draft-status">{draftStatus}</p>}
          </div>
        )}
      >
        <div className="admin-blog-actions admin-blog-editor-actions">
          <button type="button" className="admin-blog-button" disabled={blocked} onClick={() => setDialog('preview')}>{copy.preview}</button>
          <button type="button" className="admin-blog-button" disabled={blocked} onClick={() => saveArticle('draft')}>{copy.save}</button>
          <button type="button" className="admin-blog-button primary" disabled={blocked || cover.loading} onClick={requestPublication}>
            {published ? copy.publishUpdate : copy.publish}
          </button>
        </div>
      </BlogHeader>
      {feedback && (
        <p className={'admin-blog-feedback' + (feedback.error ? ' admin-blog-error' : '')} role={feedback.error ? 'alert' : 'status'}>
          {feedback.message}
        </p>
      )}
      {saving && <p role="status">{copy.saving}</p>}
      {issues && hasPublicationIssues(issues) && <PublicationIssues issues={issues} copy={copy} ref={issueList} />}

      <div className="admin-blog-editor-layout" inert={saving}>
        <BlogLanguageFields draft={draft} locale={locale} onLocaleChange={setLocale} onChange={updateTranslation} copy={copy} />
        <BlogEditorSidebar
          draft={draft}
          language={language}
          copy={copy}
          onChange={updateShared}
          coverSource={coverSource}
          coverError={Boolean(cover.error)}
          onRetryCover={cover.retry}
          onChangeCover={changeCover}
          onUploading={setUploading}
          onCoverError={setCoverBroken}
        />
      </div>

      {dialog === 'preview' && (
        <BlogPreview draft={{ ...draft, image: coverSource ?? '' }} locale={locale} published={published} copy={copy} onLocaleChange={setLocale} onClose={closeDialog} />
      )}
      {(dialog === 'publish' || dialog === 'withdraw') && (
        <BlogConfirmation {...confirmation} cancelLabel={copy.cancel} onCancel={closeDialog} onConfirm={() => saveArticle(dialog)} pending={saving} />
      )}
    </>
  )
}
