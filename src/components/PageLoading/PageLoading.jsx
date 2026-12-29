import './PageLoading.css'

export default function PageLoading({ children }) {
  return (
    <p className="page-loading" role="status">
      <span className="page-loading-indicator" aria-hidden="true" />
      {children}
    </p>
  )
}
