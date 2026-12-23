import { useSearchParams } from 'react-router'
import AdminAuth from '../../components/Admin/AdminAuth.jsx'
import { brand } from '../../data/site.js'
import { adminClient } from './adminClient.js'
import { adminCopy } from './adminCopy.js'
import './AdminPage.css'

export default function AdminPage() {
  const [params] = useSearchParams()
  const language = params.get('lang') === 'en' ? 'en' : 'es'
  const copy = adminCopy[language]

  return (
    <main className="admin-page" lang={language}>
      <title>{`${copy.title} | ${brand.wordmark}`}</title>
      <meta name="robots" content="noindex, nofollow" />
      <div className="admin-layout">
        <img className="admin-wordmark" src={brand.logos.dark} width="5134" height="1030" alt={brand.wordmark} />
        <section className="admin-panel" aria-labelledby="admin-title">
          <h1 id="admin-title">{copy.title}</h1>
          {adminClient ? <AdminAuth client={adminClient} copy={copy} /> : <p role="status">{copy.unavailable}</p>}
        </section>
      </div>
    </main>
  )
}
