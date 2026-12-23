import { useSearchParams } from 'react-router'
import AdminAuth from '../../components/Admin/AdminAuth.jsx'
import { AdminAccessPanel } from '../../components/Admin/AdminLayout.jsx'
import { brand } from '../../data/site.js'
import { adminClient } from './adminClient.js'
import { adminCopy } from './adminCopy.js'
import AdminContent from './AdminContent.jsx'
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
      {adminClient ? (
        <AdminAuth client={adminClient} copy={copy}>
          <AdminContent copy={copy} suffix={suffix} />
        </AdminAuth>
      ) : (
        <AdminAccessPanel title={copy.title}>
          <p role="status">{copy.unavailable}</p>
        </AdminAccessPanel>
      )}
    </div>
  )
}
