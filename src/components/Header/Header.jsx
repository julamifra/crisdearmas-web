import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { instagramUrl, linkedinUrl, whatsappUrl } from '../../data/contact.js'
import { brand } from '../../data/site.js'
import { languageOptions } from '../../i18n/languages.js'
import { mainNavigation, routes } from '../../routes.js'
import './Header.css'

export default function Header({ t, suffix, logoSrc, language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  function closeMenu() {
    if (menuOpen) menuButton.current?.focus()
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
        <img className="site-logo" src={logoSrc} alt={brand.wordmark} />
      </Link>
      <button
        ref={menuButton}
        className="site-toggle grid place-items-center"
        aria-label={menuOpen ? t.close : t.open}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(open => !open)}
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
        <a className="site-social grid place-items-center" href={instagramUrl} target="_blank" rel="noopener" aria-label="Instagram">
          <span className="icon instagram-icon" aria-hidden="true" />
        </a>
        <a className="site-social grid place-items-center" href={linkedinUrl} target="_blank" rel="noopener" aria-label="LinkedIn">
          <span className="icon linkedin-icon" aria-hidden="true" />
        </a>
        <a className="site-social grid place-items-center" href={whatsappUrl} target="_blank" rel="noopener" aria-label="WhatsApp">
          <span className="icon whatsapp-icon" aria-hidden="true" />
        </a>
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
