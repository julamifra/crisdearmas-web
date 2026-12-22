import { Link, useOutletContext } from 'react-router'
import AppointmentButton from '../../components/AppointmentButton/AppointmentButton.jsx'
import { brand } from '../../data/site.js'
import { therapyCopy } from '../../data/therapy.js'
import { consultationRoutes } from '../../routes.js'
import './TherapyPage.css'

export default function TherapyPage() {
  const { t, language, suffix } = useOutletContext()
  const copy = therapyCopy[language]

  return (
    <section className="page-content page-centered therapy-page" aria-labelledby="therapy-title">
      <title>{`${copy.title} | ${brand.wordmark}`}</title>
      <div className="therapy-content">
        <p className="therapy-label" aria-hidden="true">{t.therapy}</p>
        <h1 id="therapy-title">{copy.title}</h1>
        <div className="therapy-intro">
          {copy.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <section className="therapy-topics" aria-labelledby="therapy-topics-title">
          <h2 id="therapy-topics-title">{copy.topicsTitle}</h2>
          <ul className="therapy-topics-list" role="list">
            {copy.topics.map(topic => <li key={topic}>{topic}</li>)}
          </ul>
        </section>
        <section className="therapy-approach" aria-labelledby="therapy-approach-title">
          <h2 id="therapy-approach-title">{copy.approachTitle}</h2>
          <p>{copy.approach}</p>
        </section>
        <div className="therapy-modalities" role="group" aria-label={t.sections}>
          {consultationRoutes.map(({ path, modality }) => (
            <Link className="therapy-modality" data-modality={modality} key={path} to={path + suffix}>
              <span className="icon therapy-modality-icon" aria-hidden="true" />
              <span className="therapy-modality-copy">
                <span className="therapy-modality-title">{t[modality]}</span>
                <span className="therapy-modality-subtitle">{copy.modalityDescriptions[modality]}</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="therapy-abroad">{copy.abroad}</p>
        <AppointmentButton />
      </div>
    </section>
  )
}
