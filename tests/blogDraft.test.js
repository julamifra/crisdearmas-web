import assert from 'node:assert/strict'
import test from 'node:test'
import { newBlogPost } from '../src/data/blog/blogModel.js'
import { readBlogPosts } from '../src/data/blog/blogStore.js'
import { saveBlogDraft } from '../src/pages/AdminPage/Blog/Editor/blogDraft.js'

test('a stale editor cannot overwrite a draft updated by another tab', t => {
  const storage = new Map()
  const previousWindow = globalThis.window
  globalThis.window = Object.assign(new EventTarget(), {
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  })
  t.after(() => {
    if (previousWindow === undefined) delete globalThis.window
    else globalThis.window = previousWindow
  })

  const draft = newBlogPost()
  const opened = saveBlogDraft(draft, undefined, 'draft')
  const otherTab = saveBlogDraft({ ...draft, author: 'Updated author' }, opened, 'draft')

  assert.throws(() => saveBlogDraft({ ...draft, author: 'Stale author' }, opened, 'draft'), /conflict/)
  assert.equal(readBlogPosts().find(post => post.id === opened.id).draft.author, 'Updated author')

  const currentTab = saveBlogDraft({ ...otherTab.draft, author: 'Saved again' }, otherTab, 'draft')
  assert.equal(currentTab.draft.author, 'Saved again')
})
