import { Link, useSearchParams } from 'react-router'
import { brand } from '../../data/site.js'
import { routes } from '../../routes.js'

function AdminHomeLink({ logo }) {
  const [params] = useSearchParams()
  const suffix = params.get('lang') === 'en' ? '?lang=en' : ''

  return (
    <Link className="admin-wordmark" to={`${routes.home}${suffix}`}>
      <img src={logo} width="5134" height="1030" alt={brand.wordmark} />
    </Link>
  )
}

export function AdminAccessPanel({ title, children }) {
  return (
    <main className="admin-access">
      <div className="admin-layout">
        <AdminHomeLink logo={brand.logos.dark} />
        <section className="admin-panel" aria-labelledby="admin-title">
          <h1 id="admin-title">{title}</h1>
          {children}
        </section>
      </div>
    </main>
  )
}

export function AdminWorkspace({ sessionActions, children }) {
  return (
    <>
      <header className="admin-header">
        <div className="admin-container admin-header-inner">
          <AdminHomeLink logo={brand.logos.light} />
          {sessionActions}
        </div>
      </header>
      <main className="admin-container admin-workspace">{children}</main>
    </>
  )
}
