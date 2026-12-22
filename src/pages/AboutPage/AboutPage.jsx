import { useOutletContext } from 'react-router'
import AppointmentButton from '../../components/AppointmentButton/AppointmentButton.jsx'
import { brand, profile } from '../../data/site.js'
import { aboutPortrait, biography } from './aboutContent.js'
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
        <p className="about-bio">{bio.intro}</p>
        {bio.sections.map(({ title, paragraphs }) => (
          <section className="about-section" key={title}>
            <h2 className="about-label">{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <AppointmentButton />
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
