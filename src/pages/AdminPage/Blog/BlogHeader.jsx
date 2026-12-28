import { AdminHeading } from '../Layout/AdminLayout.jsx'

export default function BlogHeader({ title, description, children }) {
  return (
    <div className="admin-blog-header">
      <div>
        <AdminHeading>{title}</AdminHeading>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  )
}
