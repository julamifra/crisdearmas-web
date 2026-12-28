import { blogLanguages, publicationIssues, slugFromTitle } from '../../../../data/blog/blogModel.js'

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

export function draftIssues(draft, coverBroken) {
  const issues = publicationIssues(draft)
  if (coverBroken && !issues.shared.includes('image')) issues.shared.push('image')
  return issues
}

export function hasPublicationIssues(issues) {
  return Object.values(issues).some(fields => fields.length > 0)
}

export function normalizeBlogDraft(draft) {
  const content = { ...draft, author: draft.author.trim(), image: draft.image.trim() }

  for (const language of blogLanguages) {
    content[language] = Object.fromEntries(
      Object.entries(draft[language]).map(([field, value]) => [field, typeof value === 'string' ? value.trim() : value]),
    )
  }

  return content
}
