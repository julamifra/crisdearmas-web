import { articlePath } from './blogModel.js'
import { publishedPostFor } from './blogRecords.js'
import { readBlogPosts } from './blogStore.js'

export function translatedArticlePath(slug, currentLanguage, nextLanguage) {
  const record = publishedPostFor(readBlogPosts(), slug, currentLanguage)
  return record ? articlePath(record.published.content[nextLanguage].slug, nextLanguage) : null
}
