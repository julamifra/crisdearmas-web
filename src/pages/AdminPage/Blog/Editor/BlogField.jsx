export default function BlogField({ label, hint, children }) {
  return (
    <label className="admin-blog-field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  )
}
