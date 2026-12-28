import { articlePath } from '../../routes.js'
import { getPublicArticle } from '../../services/blog/publicBlogService.js'

export async function translatedArticlePath(slug, currentLanguage, nextLanguage) {
  const record = await getPublicArticle(currentLanguage, slug)
  return record ? articlePath(record.published.content[nextLanguage].slug, nextLanguage) : null
}
