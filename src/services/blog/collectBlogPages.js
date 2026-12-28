const pageSize = 100

export async function collectBlogPages(loadPage) {
  const records = []
  for (let offset = 0; ; offset += pageSize) {
    const page = await loadPage(offset)
    records.push(...page)
    if (page.length < pageSize) return records
  }
}
