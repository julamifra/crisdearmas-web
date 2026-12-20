import { NavLink, useOutletContext } from 'react-router'
import AppointmentButton from '../../components/AppointmentButton/AppointmentButton.jsx'
import { consultationRoutes, routes } from '../../routes.js'
import './HomePage.css'

const homeOptions = [
  { path: routes.home, modality: 'consultationOverview' },
  ...consultationRoutes,
]

export default function HomePage({ modality = 'consultationOverview' }) {
  const { t, suffix } = useOutletContext()
  const isOverview = modality === 'consultationOverview'

  return (
    <div className={`home-main page-centered items-start${isOverview ? '' : ' page-content'}`}>
      <title>{`Cristina de Armas · ${t.role} | psicohabit.`}</title>
      <img
        src="/images/home/home-cristina.webp"
        width="1312" height="1199"
        fetchPriority="high"
        alt="Cristina de Armas"
        className="portrait pointer-events-none absolute -z-10 max-w-none select-none"
      />
      <div className="home-intro relative">
        <h1>Cristina de Armas</h1>
        <p className="profession">{t.role}</p>
        <p className="modality flex items-center" aria-live="polite">{t[modality]}</p>
        {!isOverview && (
          <nav className="home-options absolute flex flex-col" aria-label={t.sections}>
            {homeOptions.map(({ path, modality: option }) => (
              <NavLink key={path} to={path + suffix} end aria-label={t[option]}>
                <span aria-hidden="true">{t[option]}</span>
              </NavLink>
            ))}
          </nav>
        )}
      </div>

      <AppointmentButton />
    </div>
  )
}
