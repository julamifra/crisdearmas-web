import { useEffect } from 'react'
import { Outlet, useLocation, useMatch, useNavigate, useSearchParams } from 'react-router'
import { brand } from '../../data/site.js'
import { routes } from '../../routes.js'
import { articlePath } from '../../data/blog/blogModel.js'
import { publishedPostFor, useBlogPosts } from '../../data/blog/blogStore.js'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import { siteCopy } from './siteCopy.js'
import './PageLayout.css'

export default function PageLayout() {
  const { pathname } = useLocation()
  const isHome = Boolean(useMatch(routes.home))
  const articleMatch = useMatch(routes.blog + '/:slug')
  const posts = useBlogPosts()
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

  function changeLanguage(nextLanguage) {
    if (language === nextLanguage) return
    const post = articleMatch && publishedPostFor(posts, articleMatch.params.slug, language)
    if (post) {
      navigate(articlePath(post.published.content, nextLanguage))
      return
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
        <Outlet context={{ t, language, suffix }} />
      </main>
      <Footer t={t} language={language} suffix={suffix} />
    </div>
  )
}
