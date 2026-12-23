import { blogLanguages, publicationIssues, slugFromTitle } from '../../../../data/blog/blogModel.js'
import { saveBlogPost } from '../../../../data/blog/blogRecords.js'
import { changeBlogPosts } from '../../../../data/blog/blogStore.js'

export function updateDraftTranslation(draft, savedRecord, language, field, value) {
  const previous = draft[language]
  const translation = { ...previous, [field]: value }
  if (
    field === 'title' &&
    !savedRecord?.lastPublishedSlugs?.[language] &&
    (!previous.slug || previous.slug === slugFromTitle(previous.title))
  ) {
    translation.slug = slugFromTitle(value)
  }
  return { ...draft, [language]: translation }
}

export function draftIssues(draft, records, id, coverBroken) {
  const issues = publicationIssues(draft, records, id)
  if (coverBroken && !issues.shared.includes('image')) issues.shared.push('image')
  return issues
}

export function hasPublicationIssues(issues) {
  return Object.values(issues).some(fields => fields.length > 0)
}

export function saveBlogDraft(draft, savedRecord, action) {
  const id = savedRecord?.id ?? crypto.randomUUID()
  const content = { ...draft, author: draft.author.trim(), image: draft.image.trim() }

  for (const language of blogLanguages) {
    content[language] = Object.fromEntries(
      Object.entries(draft[language]).map(([field, value]) => [field, typeof value === 'string' ? value.trim() : value]),
    )
  }

  const records = changeBlogPosts(current => {
    const storedRecord = current.find(post => post.id === id)
    if (JSON.stringify(storedRecord) !== JSON.stringify(savedRecord)) throw new Error('conflict')
    if (action === 'publish' && hasPublicationIssues(publicationIssues(content, current, id))) {
      throw new Error('invalid')
    }
    return saveBlogPost(current, id, content, action)
  })

  return records.find(post => post.id === id)
}
