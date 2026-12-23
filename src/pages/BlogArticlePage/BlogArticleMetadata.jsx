import { articlePath, blogLanguages, imageAddress } from '../../data/blog/blogModel.js'
import { brand, profile } from '../../data/site.js'
import { routes } from '../../routes.js'

export default function BlogArticleMetadata({ article, language, publishedAt, modifiedAt }) {
  const content = article[language]
  const origin = import.meta.env.VITE_SITE_URL || window.location.origin
  const canonical = new URL(articlePath(content.slug, language), origin).href
  const description = content.description || content.summary
  const title = content.seoTitle || content.title + ' | ' + brand.wordmark
  const source = imageAddress(article.image)
  const image = source && !source.startsWith('data:') ? new URL(source, origin).href : undefined
  const authorPath = routes.about + (language === 'en' ? '?lang=en' : '')
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: content.title,
    description: content.summary,
    image,
    datePublished: publishedAt ?? undefined,
    dateModified: modifiedAt ?? undefined,
    author: {
      '@type': 'Person',
      name: article.author,
      url: article.author === profile.name ? new URL(authorPath, origin).href : undefined,
    },
    inLanguage: language,
    mainEntityOfPage: canonical,
  }

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      {image && <meta property="og:image" content={image} />}
      {image && content.imageAlt && <meta property="og:image:alt" content={content.imageAlt} />}
      <link rel="canonical" href={canonical} />
      {blogLanguages.map(locale => (
        <link key={locale} rel="alternate" hrefLang={locale} href={new URL(articlePath(article[locale].slug, locale), origin).href} />
      ))}
      <script type="application/ld+json">{JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
    </>
  )
}
