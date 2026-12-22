import { useEffect } from 'react'
import { Outlet, useLocation, useMatch, useSearchParams } from 'react-router'
import { brand } from '../../data/site.js'
import { routes } from '../../routes.js'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import { siteCopy } from './siteCopy.js'
import './PageLayout.css'

export default function PageLayout() {
  const { pathname } = useLocation()
  const isHome = Boolean(useMatch(routes.home))
  const theme = isHome ? 'dark' : 'light'
  const logoSrc = isHome ? brand.logos.light : brand.logos.dark
  const [params, setParams] = useSearchParams()
  const language = params.get('lang') === 'en' ? 'en' : 'es'
  const t = siteCopy[language]
  const suffix = language === 'en' ? '?lang=en' : ''

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  function changeLanguage(nextLanguage) {
    if (language === nextLanguage) return

    const next = new URLSearchParams(params)
    if (nextLanguage === 'en') next.set('lang', 'en')
    else next.delete('lang')
    setParams(next)
  }

  return (
    <div className="site relative isolate flex min-h-svh flex-col" lang={language} data-theme={theme}>
      <Header t={t} suffix={suffix} logoSrc={logoSrc} language={language} onLanguageChange={changeLanguage} />
      <main className="site-main relative isolate min-h-svh overflow-clip">
        <Outlet context={{ t, language, suffix }} />
      </main>
      <Footer t={t} language={language} suffix={suffix} />
    </div>
  )
}
