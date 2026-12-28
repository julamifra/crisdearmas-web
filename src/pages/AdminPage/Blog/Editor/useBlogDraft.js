import { useCallback, useEffect, useRef, useState } from 'react'
import { newBlogPost } from '../../../../data/blog/blogModel.js'
import { saveAdminArticle } from '../../../../services/blog/adminBlogService.js'
import { normalizeBlogDraft, updateDraftTranslation } from './blogDraft.js'

export default function useBlogDraft(record) {
  const [editor, setEditor] = useState(() => {
    const initialDraft = record?.draft ?? newBlogPost()
    return { draft: initialDraft, baseline: initialDraft, savedRecord: record }
  })
  const { draft, baseline, savedRecord } = editor
  const dirty = draft !== baseline && JSON.stringify(draft) !== JSON.stringify(baseline)
  const newId = useRef(null)

  useEffect(() => {
    if (!dirty) return

    function preventUnload(event) {
      event.preventDefault()
      event.returnValue = ''
    }

    window.addEventListener('beforeunload', preventUnload)
    return () => window.removeEventListener('beforeunload', preventUnload)
  }, [dirty])

  function updateShared(field, value) {
    setEditor(current => ({ ...current, draft: { ...current.draft, [field]: value } }))
  }

  function updateCover(image, coverPath) {
    setEditor(current => {
      const draft = { ...current.draft, image }
      if (coverPath) draft.coverPath = coverPath
      else delete draft.coverPath
      return { ...current, draft }
    })
  }

  const updateTranslation = useCallback((language, field, value) => {
    setEditor(current => ({
      ...current,
      draft: updateDraftTranslation(current.draft, current.savedRecord, language, field, value),
    }))
  }, [])

  async function save(action) {
    const id = savedRecord?.id ?? (newId.current ??= crypto.randomUUID())
    const saved = await saveAdminArticle(id, savedRecord?.version, normalizeBlogDraft(draft), action)
    setEditor({ draft: saved.draft, baseline: saved.draft, savedRecord: saved })
    return saved
  }

  return { draft, dirty, savedRecord, updateShared, updateTranslation, updateCover, save }
}
