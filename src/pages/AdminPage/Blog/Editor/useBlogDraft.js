import { useCallback, useEffect, useState } from 'react'
import { newBlogPost } from '../../../../data/blog/blogModel.js'
import { saveBlogDraft, updateDraftTranslation } from './blogDraft.js'

export default function useBlogDraft(record) {
  const [editor, setEditor] = useState(() => {
    const initialDraft = record?.draft ?? newBlogPost()
    return { draft: initialDraft, baseline: initialDraft, savedRecord: record }
  })
  const { draft, baseline, savedRecord } = editor
  const dirty = draft !== baseline && JSON.stringify(draft) !== JSON.stringify(baseline)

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

  const updateTranslation = useCallback((language, field, value) => {
    setEditor(current => ({
      ...current,
      draft: updateDraftTranslation(current.draft, current.savedRecord, language, field, value),
    }))
  }, [])

  function save(action) {
    const saved = saveBlogDraft(draft, savedRecord, action)
    setEditor({ draft: saved.draft, baseline: saved.draft, savedRecord: saved })
    return saved
  }

  return { draft, dirty, savedRecord, updateShared, updateTranslation, save }
}
