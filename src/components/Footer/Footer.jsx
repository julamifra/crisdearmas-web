import { Link, NavLink } from 'react-router'
import { instagramUrl, linkedinUrl } from '../../data/contact.js'
import { brand, profile } from '../../data/site.js'
import { legalNavigation, mainNavigation, routes } from '../../routes.js'
import { footerCopy, university } from './footerContent.js'
import './Footer.css'

export default function Footer({ t, language, suffix }) {
  const copy = footerCopy[language]

  return (
    <footer className="site-footer">
      <div className="site-footer-groups">
        <section className="footer-contact" aria-labelledby="footer-contact-name">
          <img
            className="footer-wordmark"
            src={brand.logos.light}
            width="5134" height="1030" alt={brand.wordmark}
          />
          <h2 id="footer-contact-name" className="footer-contact-name">{profile.name}</h2>
          <p>{t.role}{` · ${profile.licenseNumber}`}</p>
          <div className="footer-contact-actions">
            <Link className="footer-contact-link" to={routes.contact + suffix}>
              {t.contact}<span className="icon footer-arrow" aria-hidden="true" />
            </Link>
            <a className="footer-social-link" href={instagramUrl} target="_blank" rel="noopener" aria-label="Instagram">
              <span className="icon instagram-icon" aria-hidden="true" />
            </a>
            <a className="footer-social-link" href={linkedinUrl} target="_blank" rel="noopener" aria-label="LinkedIn">
              <span className="icon linkedin-icon" aria-hidden="true" />
            </a>
          </div>
        </section>
        <nav className="footer-navigation" aria-labelledby="footer-nav-title">
          <h2 id="footer-nav-title" className="footer-heading">{copy.navigation}</h2>
          <ul role="list">
            {mainNavigation.map(page => (
              <li key={page}><NavLink to={routes[page] + suffix} end>{t[page]}</NavLink></li>
            ))}
          </ul>
        </nav>
        <section className="footer-teaching" aria-labelledby="footer-teaching-title">
          <h2 id="footer-teaching-title" className="footer-heading">{copy.teaching}</h2>
          <p>{copy.teachingIntro}</p>
          <ul className="footer-courses" role="list">
            <li>
              <a href={university.coreSkills.url} target="_blank" rel="noopener">
                <strong>{university.coreSkills.school}</strong> · {copy.personalSkills}
                <span className="footer-course-program">
                  {copy.coreSkills}{' '}<span className="icon footer-arrow footer-arrow-external" aria-hidden="true" />
                </span>
              </a>
            </li>
            <li>
              <a href={university.entrepreneurship.url} target="_blank" rel="noopener">
                <strong>{university.entrepreneurship.school}</strong> · {copy.entrepreneurship}
                <span className="footer-course-program">
                  {copy.psychologyDegree}{' '}<span className="icon footer-arrow footer-arrow-external" aria-hidden="true" />
                </span>
              </a>
            </li>
          </ul>
        </section>
        <div className="footer-university">
          <img
            className="footer-university-logo"
            src={university.logo}
            width="389" height="261" alt={university.name}
          />
        </div>
      </div>
      <div className="site-footer-bottom">
        <small>{`© ${brand.name} `}{new Date().getFullYear()}</small>
        <nav aria-label={t.legal}>
          <ul className="site-footer-legal" role="list">
            {legalNavigation.map(page => (
              <li key={page}>
                <NavLink to={routes[page] + suffix} end>
                  {t[page]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
