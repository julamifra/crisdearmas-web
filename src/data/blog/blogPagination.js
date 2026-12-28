export const blogPageSizes = [5, 10, 15]
export const defaultBlogPageSize = 10

export function paginateArticles(articles, requestedPage, requestedSize) {
  const totalArticles = articles.length
  const pageSize = blogPageSizes.find(size => String(size) === String(requestedSize)) ?? defaultBlogPageSize
  const pageCount = Math.max(1, Math.ceil(totalArticles / pageSize))
  const pageNumber = Number(requestedPage)
  const page = Number.isSafeInteger(pageNumber) && pageNumber > 0 ? Math.min(pageNumber, pageCount) : 1
  const offset = (page - 1) * pageSize

  return { page, pageSize, pageCount, totalArticles, articles: articles.slice(offset, offset + pageSize) }
}
