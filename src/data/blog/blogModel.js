import { profile } from '../site.js'
import { routes } from '../../routes.js'
import { articles, featuredSlug } from './articles.js'

export const blogLanguages = ['es', 'en']
export const blogCategories = ['maternidad', 'relaciones', 'bienestar']
export const emptyBody = { type: 'doc', content: [{ type: 'paragraph' }] }

const emptyTranslation = {
  title: '',
  summary: '',
  slug: '',
  seoTitle: '',
  description: '',
  imageAlt: '',
  body: emptyBody,
  references: '',
}

export function newBlogPost() {
  return {
    category: '',
    image: '',
    author: profile.name,
    featured: false,
    es: { ...emptyTranslation },
    en: { ...emptyTranslation },
  }
}

export function slugFromTitle(value) {
  return value.toLowerCase().normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function articlePath(article, language) {
  const suffix = language === 'en' ? '?lang=en' : ''
  return `${routes.blog}/${article[language].slug}${suffix}`
}

export function linkAddress(value) {
  if (typeof value !== 'string') return undefined
  const address = value.trim()
  if (/[\u0000-\u0020\\]/.test(address)) return undefined
  if (/^\/(?!\/)/.test(address) || address.startsWith('#')) return address
  try {
    const url = new URL(address)
    if (['https:', 'http:', 'mailto:'].includes(url.protocol)) return url.href
  } catch {
    return undefined
  }
}

export function imageAddress(value) {
  const address = linkAddress(value)
  if (/^(\/[^/]|https?:\/\/)/.test(address ?? '')) return address
  if (/^data:image\/(?:jpeg|png|webp|gif|avif);base64,[a-z0-9+/=]+$/i.test(value)) return value
}

export function referenceLinks(value) {
  return [...new Set(value.split(/\r?\n/).map(line => line.trim()).filter(Boolean))]
}

function hasText(node) {
  return Boolean(node.text?.trim()) || Boolean(node.content?.some(hasText))
}

export function publicationIssues(post, records, currentId) {
  const shared = []
  if (!blogCategories.includes(post.category)) shared.push('category')
  if (!imageAddress(post.image)) shared.push('image')
  if (!post.author.trim()) shared.push('author')

  const issues = { shared }
  for (const language of blogLanguages) {
    const content = post[language]
    const fields = []
    if (!content.title.trim()) fields.push('title')
    if (!content.summary.trim()) fields.push('summary')
    if (!hasText(content.body)) fields.push('body')
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(content.slug)) fields.push('slug')
    else if (records.some(record => record.id !== currentId && (
      record.draft[language].slug === content.slug ||
      record.published?.content[language].slug === content.slug ||
      record.lastPublishedSlugs[language] === content.slug ||
      record.aliases[language].includes(content.slug)
    ))) fields.push('duplicate')
    if (referenceLinks(content.references).some(link => !/^https?:\/\//.test(linkAddress(link) ?? ''))) {
      fields.push('references')
    }
    issues[language] = fields
  }
  return issues
}

export const sampleBlogPosts = articles.map((article, index) => {
  const content = {
    ...newBlogPost(),
    category: article.category,
    image: article.image ?? '/images/blog/blog-background-desktop.webp',
    featured: article.slug === featuredSlug,
  }
  for (const language of blogLanguages) {
    const { title, summary, paragraphs } = article[language]
    content[language] = {
      ...emptyTranslation,
      title,
      summary,
      slug: language === 'es' ? article.slug : slugFromTitle(title),
      body: {
        type: 'doc',
        content: paragraphs.map(text => ({ type: 'paragraph', content: [{ type: 'text', text }] })),
      },
    }
  }
  return {
    id: `sample-${index + 1}`,
    sample: true,
    draft: content,
    published: { content, publishedAt: null, modifiedAt: null },
    firstPublishedAt: null,
    updatedAt: null,
    lastPublishedSlugs: { es: content.es.slug, en: content.en.slug },
    aliases: { es: [], en: [article.slug] },
  }
})
