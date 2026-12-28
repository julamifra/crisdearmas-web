import { useSearchParams } from 'react-router'
import AdminAuth from './Auth/AdminAuth.jsx'
import { AdminAccessPanel } from './Layout/AdminLayout.jsx'
import { brand } from '../../data/site.js'
import { isAdminAuthConfigured } from '../../services/authService.js'
import { adminCopy } from './adminCopy.js'
import AdminRoutes from './AdminRoutes.jsx'
import './AdminPage.css'

export default function AdminPage() {
  const [params] = useSearchParams()
  const language = params.get('lang') === 'en' ? 'en' : 'es'
  const copy = adminCopy[language]
  const suffix = language === 'en' ? '?lang=en' : ''

  return (
    <div className="admin-page" lang={language}>
      <title>{`${copy.title} | ${brand.wordmark}`}</title>
      <meta name="robots" content="noindex, nofollow" />
      {isAdminAuthConfigured ? (
        <AdminAuth copy={copy}>
          <AdminRoutes copy={copy} language={language} suffix={suffix} />
        </AdminAuth>
      ) : (
        <AdminAccessPanel title={copy.title}>
          <p role="status">{copy.unavailable}</p>
        </AdminAccessPanel>
      )}
    </div>
  )
}
