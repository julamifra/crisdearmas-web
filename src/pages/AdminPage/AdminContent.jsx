import { useEffect, useRef } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router'
import { adminSections, routes } from '../../routes.js'

const sectionIcons = {
  blog: '/icons/icon-document.svg',
  bookings: '/icons/icon-calendar.svg',
}

function AdminHeading({ children }) {
  const heading = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    heading.current.focus()
  }, [pathname])

  return <h1 className="admin-heading" ref={heading} tabIndex={-1}>{children}</h1>
}

function AdminOverview({ copy, suffix }) {
  return (
    <>
      <AdminHeading>{copy.title}</AdminHeading>
      <nav aria-label={copy.sectionNavigation}>
        <ul className="admin-sections">
          {Object.entries(adminSections).map(([section, path]) => {
            const { name, description } = copy.sections[section]

            return (
              <li key={section}>
                <Link
                  className="admin-section-link"
                  to={`${routes.admin}/${path}${suffix}`}
                  aria-labelledby={`admin-${section}-name`}
                  aria-describedby={`admin-${section}-description`}
                >
                  <img className="admin-section-icon" src={sectionIcons[section]} width="24" height="24" alt="" />
                  <div className="admin-section-copy">
                    <h2 id={`admin-${section}-name`}>{name}</h2>
                    <p id={`admin-${section}-description`}>{description}</p>
                  </div>
                  <span className="admin-section-arrow">
                    <img src="/icons/icon-arrow-right.svg" width="20" height="20" alt="" />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

function AdminSection({ section, copy, suffix }) {
  return (
    <>
      <Link className="admin-back" to={`${routes.admin}${suffix}`}>
        <img src="/icons/icon-arrow-left.svg" width="20" height="20" alt="" />
        {copy.backToAdmin}
      </Link>
      <AdminHeading>{section.name}</AdminHeading>
      <div className="admin-section-placeholder">
        <p>{section.description}</p>
        <p>{copy.sectionPending}</p>
      </div>
    </>
  )
}

export default function AdminContent({ copy, suffix }) {
  return (
    <Routes>
      <Route index element={<AdminOverview copy={copy} suffix={suffix} />} />
      {Object.entries(adminSections).map(([section, path]) => (
        <Route key={section} path={path} element={<AdminSection section={copy.sections[section]} copy={copy} suffix={suffix} />} />
      ))}
      <Route path="*" element={<Navigate to={`${routes.admin}${suffix}`} replace />} />
    </Routes>
  )
}
