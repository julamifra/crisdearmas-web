import { Link, NavLink } from 'react-router'
import { instagramUrl, legalNavigation, mainNavigation, routes } from '../../routes.js'
import './Footer.css'

const footerCopy = {
  es: {
    navigation: 'Navegación',
    teaching: 'Docencia universitaria',
    teachingIntro: 'Cristina de Armas es profesora en la Universidad Pontificia Comillas.',
    personalSkills: 'Habilidades Personales (ADE)',
    coreSkills: 'Programa Comillas Core Skills',
    entrepreneurship: 'Emprendimiento y Desarrollo Profesional en Psicología',
    privacy: 'Privacidad',
  },
  en: {
    navigation: 'Navigation',
    teaching: 'University teaching',
    teachingIntro: 'Cristina de Armas teaches at Comillas Pontifical University.',
    personalSkills: 'Personal Skills (Business Administration)',
    coreSkills: 'Comillas Core Skills Programme',
    entrepreneurship: 'Entrepreneurship and Professional Development in Psychology',
    privacy: 'Privacy',
  },
}

const linkedinUrl = 'https://www.linkedin.com/in/cristina-de-armas-rodr%C3%ADguez-abb045171/'
const coreSkillsUrl = 'https://www.comillas.edu/otros-estudios/programa-comillas-core-skills/'
const entrepreneurshipUrl = 'https://repositorio.comillas.edu/xmlui/bitstream/handle/11531/99142/Gu%C3%ADa%20Docente.pdf?sequence=1&isAllowed=y'

export default function Footer({ t, language, suffix }) {
  const copy = footerCopy[language]

  return (
    <footer className="site-footer">
      <div className="site-footer-groups">
        <section className="footer-contact" aria-labelledby="footer-contact-name">
          <img
            className="footer-wordmark"
            src="/favicon/logo-psicohabit-light.svg"
            width="5134" height="1030" alt="psicohabit."
          />
          <h2 id="footer-contact-name" className="footer-contact-name">Cristina de Armas</h2>
          <p>{t.role} · M-34292</p>
          <div className="footer-contact-actions">
            <Link className="footer-contact-link" to={routes.contact + suffix}>
              {t.contact}<span className="icon footer-arrow" aria-hidden="true" />
            </Link>
            <a className="footer-social-link" href={instagramUrl} aria-label="Instagram">
              <span className="icon instagram-icon" aria-hidden="true" />
            </a>
            <a className="footer-social-link" href={linkedinUrl} aria-label="LinkedIn">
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
              <div>
                <strong>ICADE</strong> · {copy.personalSkills}
                <br />
                <a href={coreSkillsUrl}>
                  {copy.coreSkills}{' '}<span className="icon footer-arrow footer-arrow-external" aria-hidden="true" />
                </a>
              </div>
            </li>
            <li>
              <a href={entrepreneurshipUrl}>
                <strong>CIHS</strong> · {copy.entrepreneurship}{' '}
                <span className="icon footer-arrow footer-arrow-external" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </section>
        <div className="footer-university">
          <img
            className="footer-university-logo"
            src="/icons/icon-logo-comillas-light.svg"
            width="389" height="261" alt="Universidad Pontificia Comillas"
          />
        </div>
      </div>
      <div className="site-footer-bottom">
        <small>© Psicohabit {new Date().getFullYear()}</small>
        <nav aria-label={t.legal}>
          <ul className="site-footer-legal" role="list">
            {legalNavigation.map(page => (
              <li key={page}>
                <NavLink to={routes[page] + suffix} end>
                  {page === 'privacyPolicy' ? copy.privacy : t[page]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
