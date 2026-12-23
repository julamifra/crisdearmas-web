import { blogLanguages } from './blogModel.js'

export function saveBlogPost(records, id, content, action) {
  const existing = records.find(record => record.id === id)
  const now = new Date().toISOString()
  const record = {
    id,
    sample: false,
    published: null,
    firstPublishedAt: null,
    lastPublishedSlugs: {},
    aliases: { es: [], en: [] },
    ...existing,
    draft: content,
    updatedAt: now,
  }
  if (action === 'publish') {
    record.firstPublishedAt ??= now
    record.published = {
      content,
      publishedAt: record.firstPublishedAt,
      modifiedAt: existing?.published && JSON.stringify(existing.published.content) !== JSON.stringify(content)
        ? now
        : existing?.published?.modifiedAt ?? null,
    }
    record.sample = false
    record.aliases = { ...record.aliases }
    record.lastPublishedSlugs = {}
    for (const language of blogLanguages) {
      const previous = existing?.lastPublishedSlugs?.[language]
      const next = content[language].slug
      const aliases = new Set(record.aliases[language])
      if (previous && previous !== next) aliases.add(previous)
      aliases.delete(next)
      record.aliases[language] = [...aliases]
      record.lastPublishedSlugs[language] = next
    }
  } else if (action === 'withdraw') {
    record.published = null
  }

  const others = records.filter(post => post.id !== id).map(post => {
    if (action !== 'publish' || !content.featured || !post.published?.content.featured) return post
    return {
      ...post,
      draft: { ...post.draft, featured: false },
      published: { ...post.published, content: { ...post.published.content, featured: false } },
    }
  })
  return [record, ...others]
}

export function publishedPostFor(records, slug, language) {
  return records.find(record => record.published?.content[language].slug === slug)
    ?? records.find(record => record.published && record.aliases[language].includes(slug))
}

export function listPublishedPosts(records) {
  return records.filter(record => record.published).sort((first, second) => (
    (second.published.publishedAt ?? '').localeCompare(first.published.publishedAt ?? '') || first.id.localeCompare(second.id)
  ))
}
