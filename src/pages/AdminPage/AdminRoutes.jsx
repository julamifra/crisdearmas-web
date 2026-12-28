import { lazy, Suspense } from 'react'
import { Link, Navigate, Outlet, Route, Routes } from 'react-router'
import { adminSections, routes } from '../../routes.js'
import { AdminBackLink, AdminHeading } from './Layout/AdminLayout.jsx'

const AdminBlogListPage = lazy(() => import('./Blog/AdminBlogListPage.jsx'))
const AdminBlogEditorPage = lazy(() => import('./Blog/AdminBlogEditorPage.jsx'))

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
  const blogPageProps = { adminCopy: copy, language, suffix, base: `${routes.admin}/${adminSections.blog}` }
  return (
    <Routes>
      <Route index element={<AdminOverview copy={copy} suffix={suffix} />} />
      <Route
        path={adminSections.blog}
        element={(
          <Suspense fallback={<p role="status">{copy.loading}</p>}>
            <Outlet />
          </Suspense>
        )}
      >
        <Route index element={<AdminBlogListPage {...blogPageProps} />} />
        <Route path="nuevo" element={<AdminBlogEditorPage {...blogPageProps} />} />
        <Route path=":id" element={<AdminBlogEditorPage {...blogPageProps} />} />
      </Route>
      <Route path={adminSections.bookings} element={<AdminSection section={copy.sections.bookings} copy={copy} suffix={suffix} />} />
      <Route path="*" element={<Navigate to={`${routes.admin}${suffix}`} replace />} />
    </Routes>
  )
}
