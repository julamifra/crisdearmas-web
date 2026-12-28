export default function BlogStatus({ published, copy }) {
  return (
    <span className="admin-blog-status" data-published={Boolean(published)}>
      {published ? copy.published : copy.draft}
    </span>
  )
}
