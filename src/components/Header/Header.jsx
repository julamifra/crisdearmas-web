import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { instagramUrl, mainNavigation, routes } from '../../routes.js'
import './Header.css'

const languageOptions = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
]

export default function Header({ t, suffix, logoSrc, language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  function closeMenu() {
    if (menuOpen) menuButton.current.focus()
    setMenuOpen(false)
  }

  return (
    <header
      id="top" tabIndex={-1}
      className="site-header absolute inset-x-0 top-0 z-10 flex items-center justify-between"
      onKeyDown={event => {
        if (event.key === 'Escape') closeMenu()
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
    >
      <Link className="site-brand" to={routes.home + suffix} onClick={closeMenu}>
        <img className="site-logo" src={logoSrc} alt="psicohabit." />
      </Link>
      <button
        ref={menuButton}
        className="site-toggle grid place-items-center"
        aria-label={menuOpen ? t.close : t.open}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className={menuOpen ? 'icon close-icon' : 'icon menu-icon'} />
      </button>
      <nav
        id="site-navigation"
        aria-label={t.navigation}
        className="site-nav items-center"
        data-open={menuOpen}
        onClick={closeMenu}
      >
        {mainNavigation.map(page => (
          <NavLink key={page} to={routes[page] + suffix} end>{t[page]}</NavLink>
        ))}
      </nav>
      <div className="site-actions flex items-center">
        <a className="site-social grid place-items-center" href={instagramUrl} aria-label="Instagram">
          <span className="icon instagram-icon" aria-hidden="true" />
        </a>
        <span className="site-social grid place-items-center" role="img" aria-label="LinkedIn">
          <span className="icon linkedin-icon" aria-hidden="true" />
        </span>
        <span className="site-social grid place-items-center" role="img" aria-label="WhatsApp">
          <span className="icon whatsapp-icon" aria-hidden="true" />
        </span>
        <div className="language-picker flex items-center" role="group" aria-label={t.language}>
          {languageOptions.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              className="language-option grid place-items-center"
              lang={code}
              aria-label={label}
              aria-pressed={language === code}
              onClick={() => {
                closeMenu()
                onLanguageChange(code)
              }}
            >
              <span>{code.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
