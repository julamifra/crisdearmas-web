import { useOutletContext } from 'react-router'
import AppointmentButton from '../../components/AppointmentButton/AppointmentButton.jsx'
import { aboutPortrait, biography } from '../../data/about.js'
import { brand, profile } from '../../data/site.js'
import './AboutPage.css'

export default function AboutPage() {
  const { t, language } = useOutletContext()
  const bio = biography[language]

  return (
    <article className="page-content page-centered about-page">
      <title>{`${t.about} · ${profile.name} | ${brand.wordmark}`}</title>
      <div className="about-copy flex flex-col items-start">
        <p className="about-label">{t.about}</p>
        <h1>{profile.name}</h1>
        <p className="about-role">{t.role}{` · ${profile.licenseNumber}`}</p>
        <AppointmentButton />
        <p className="about-bio">{bio.intro} <span>{bio.teaching}</span></p>
        <h2 className="about-label">{bio.approach}</h2>
        <p className="about-therapy">{bio.therapy}</p>
        <p className="about-training">{bio.training}</p>
      </div>
      <img
        className="about-portrait pointer-events-none"
        src={aboutPortrait}
        alt={profile.name}
        width="1312" height="1199"
        fetchPriority="high"
      />
    </article>
  )
}
