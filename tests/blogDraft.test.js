import assert from 'node:assert/strict'
import test from 'node:test'
import { newBlogPost } from '../src/data/blog/blogModel.js'
import { draftIssues, normalizeBlogDraft, updateDraftTranslation } from '../src/pages/AdminPage/Blog/Editor/blogDraft.js'

test('draft normalization preserves the uploaded cover and both rich-text documents', () => {
  const draft = newBlogPost()
  const es = updateDraftTranslation(draft, null, 'es', 'title', '  Primera edición  ')
  const bilingual = updateDraftTranslation(es, null, 'en', 'title', '  First edition  ')
  const coverPath = 'a3eb178b-f870-42af-a857-e4af0ec91501.webp'
  const payload = normalizeBlogDraft({ ...bilingual, coverPath })

  assert.equal(payload.es.title, 'Primera edición')
  assert.equal(payload.en.slug, 'first-edition')
  assert.equal(payload.coverPath, coverPath)
  assert.deepEqual(payload.es.body, draft.es.body)
  assert.deepEqual(payload.en.body, draft.en.body)
  assert.ok(!draftIssues(payload, false).shared.includes('image'))
  assert.ok(draftIssues(payload, true).shared.includes('image'))
})
