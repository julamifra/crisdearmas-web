import { AdminHeading } from '../Layout/AdminLayout.jsx'

export default function BlogHeader({ title, description, details, children }) {
  return (
    <div className="admin-blog-header">
      <div>
        <AdminHeading>{title}</AdminHeading>
        {description && <p>{description}</p>}
        {details}
      </div>
      {children}
    </div>
  )
}
