import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import PageLayout from './components/PageLayout/PageLayout.jsx'
import HomePage from './pages/HomePage/HomePage.jsx'
import AppointmentPage from './pages/AppointmentPage/AppointmentPage.jsx'
import AboutPage from './pages/AboutPage/AboutPage.jsx'
import TherapyPage from './pages/TherapyPage/TherapyPage.jsx'
import ProfessionalsPage from './pages/ProfessionalsPage/ProfessionalsPage.jsx'
import BlogPage from './pages/BlogPage/BlogPage.jsx'
import BlogArticlePage from './pages/BlogPage/BlogArticlePage.jsx'
import ContactPage from './pages/ContactPage/ContactPage.jsx'
import LegalPage from './pages/LegalPage/LegalPage.jsx'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage.jsx'
import { consultationRoutes, legalNavigation, routes } from './routes.js'

const AdminPage = lazy(() => import('./pages/AdminPage/AdminPage.jsx'))

export default function App() {
  return (
    <Routes>
      <Route path={`${routes.admin}/*`} element={<Suspense><AdminPage /></Suspense>} />
      <Route element={<PageLayout />}>
        <Route index element={<HomePage />} />
        <Route path={routes.about} element={<AboutPage />} />
        <Route path={routes.therapy} element={<TherapyPage />} />
        <Route path={routes.professionals} element={<ProfessionalsPage />} />
        <Route path={routes.blog} element={<BlogPage />} />
        <Route path={`${routes.blog}/:slug`} element={<BlogArticlePage />} />
        <Route path={routes.contact} element={<ContactPage />} />
        {consultationRoutes.map(({ path, modality }) => (
          <Route key={path} path={path} element={<HomePage modality={modality} />} />
        ))}
        <Route path={routes.appointment} element={<AppointmentPage />} />
        {legalNavigation.map(document => (
          <Route key={document} path={routes[document]} element={<LegalPage document={document} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
