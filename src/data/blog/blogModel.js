import { profile } from '../site.js'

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
}

export function referenceLinks(value) {
  return [...new Set(value.split(/\r?\n/).map(line => line.trim()).filter(Boolean))]
}

function hasText(node) {
  return Boolean(node.text?.trim()) || Boolean(node.content?.some(hasText))
}

export function publicationIssues(post) {
  const shared = []
  if (!blogCategories.includes(post.category)) shared.push('category')
  if (!post.coverPath && !imageAddress(post.image)) shared.push('image')
  if (!post.author.trim()) shared.push('author')

  const issues = { shared }
  for (const language of blogLanguages) {
    const content = post[language]
    const fields = []
    if (!content.title.trim()) fields.push('title')
    if (!content.summary.trim()) fields.push('summary')
    if (!hasText(content.body)) fields.push('body')
    if (content.slug.length > 200 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(content.slug)) fields.push('slug')
    if (referenceLinks(content.references).some(link => !/^https?:\/\//.test(linkAddress(link) ?? ''))) {
      fields.push('references')
    }
    issues[language] = fields
  }
  return issues
}
