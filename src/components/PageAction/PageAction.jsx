import { Link } from 'react-router'
import './PageAction.css'

export default function PageAction({ to, children, className = '' }) {
  return (
    <Link to={to} className={`page-action inline-flex items-center justify-center rounded-full ${className}`}>
      {children}
      <svg
        className="page-action-arrow"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12h17M14 6l6 6-6 6" />
      </svg>
    </Link>
  )
}
