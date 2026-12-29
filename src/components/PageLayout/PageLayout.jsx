import { Suspense, useEffect } from 'react'
import { Outlet, useLocation, useMatch, useNavigate, useSearchParams } from 'react-router'
import { brand } from '../../data/site.js'
import { siteCopy } from '../../i18n/siteCopy.js'
import { routes } from '../../routes.js'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import PageLoading from '../PageLoading/PageLoading.jsx'
import './PageLayout.css'

export default function PageLayout() {
  const { pathname } = useLocation()
  const isHome = Boolean(useMatch(routes.home))
  const articleMatch = useMatch(routes.blog + '/:slug')
  const navigate = useNavigate()
  const theme = isHome ? 'dark' : 'light'
  const logoSrc = isHome ? brand.logos.light : brand.logos.dark
  const [params, setParams] = useSearchParams()
  const language = params.get('lang') === 'en' ? 'en' : 'es'
  const t = siteCopy[language]
  const suffix = language === 'en' ? '?lang=en' : ''

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  async function changeLanguage(nextLanguage) {
    if (language === nextLanguage) return
    if (articleMatch) {
      const currentUrl = window.location.href
      const { translatedArticlePath } = await import('./blogNavigation.js')
      const destination = await translatedArticlePath(articleMatch.params.slug, language, nextLanguage).catch(() => null)
      if (window.location.href !== currentUrl) return
      if (destination) {
        navigate(destination)
        return
      }
    }

    const next = new URLSearchParams(params)
    if (nextLanguage === 'en') next.set('lang', 'en')
    else next.delete('lang')
    setParams(next)
  }

  return (
    <div className="site relative isolate flex min-h-svh flex-col" lang={language} data-theme={theme}>
      <Header t={t} suffix={suffix} logoSrc={logoSrc} language={language} onLanguageChange={changeLanguage} />
      <main className="site-main relative isolate min-h-svh overflow-clip">
        <Suspense fallback={<div className="page-content page-centered"><PageLoading>{t.loading}</PageLoading></div>}>
          <Outlet context={{ t, language, suffix }} />
        </Suspense>
      </main>
      <Footer t={t} language={language} suffix={suffix} />
    </div>
  )
}
