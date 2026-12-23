import { lazy, Suspense } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router'
import { adminSections, routes } from '../../routes.js'
import { AdminBackLink, AdminHeading } from './Layout/AdminLayout.jsx'

const AdminBlogPage = lazy(() => import('./Blog/AdminBlogPage.jsx'))

const sectionIcons = {
  blog: '/icons/icon-document.svg',
  bookings: '/icons/icon-calendar.svg',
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
      <AdminBackLink to={routes.admin + suffix}>{copy.backToAdmin}</AdminBackLink>
      <AdminHeading>{section.name}</AdminHeading>
      <div className="admin-section-placeholder">
        <p>{section.description}</p>
        <p>{copy.sectionPending}</p>
      </div>
    </>
  )
}

export default function AdminRoutes({ copy, language, suffix }) {
  return (
    <Routes>
      <Route index element={<AdminOverview copy={copy} suffix={suffix} />} />
      <Route
        path={adminSections.blog + '/:id?'}
        element={(
          <Suspense fallback={<p role="status">{copy.loading}</p>}>
            <AdminBlogPage adminCopy={copy} language={language} suffix={suffix} />
          </Suspense>
        )}
      />
      <Route path={adminSections.bookings} element={<AdminSection section={copy.sections.bookings} copy={copy} suffix={suffix} />} />
      <Route path="*" element={<Navigate to={`${routes.admin}${suffix}`} replace />} />
    </Routes>
  )
}
