import { useOutletContext } from 'react-router'
import { contactEmail } from '../../data/contact.js'
import { brand } from '../../data/site.js'
import { professionalsCopy } from './professionalsCopy.js'
import './ProfessionalsPage.css'

export default function ProfessionalsPage() {
  const { t, language } = useOutletContext()
  const { supervision, training } = professionalsCopy[language]

  return (
    <article className="page-content professionals-page">
      <title>{`${t.professionals} | ${brand.wordmark}`}</title>
      <h1 className="sr-only">{t.professionals}</h1>

      <section className="professionals-section" aria-labelledby="supervision-title">
        <p className="professionals-audience">{supervision.audience}</p>
        <h2 id="supervision-title">{supervision.title}</h2>
        <p>{supervision.intro}</p>
        <h3>{supervision.guidanceTitle}</h3>
        <p>{supervision.guidance}</p>
        <a className="professionals-action" href={`mailto:${contactEmail}?subject=${encodeURIComponent(supervision.title)}`}>
          {supervision.action}<span className="icon professionals-arrow" aria-hidden="true" />
        </a>
      </section>

      <section className="professionals-section" aria-labelledby="training-title">
        <p className="professionals-audience">{training.audience}</p>
        <h2 id="training-title">{training.title}</h2>
        <p>{training.intro}</p>
        <p>{training.topicsIntro}</p>
        <ul className="professionals-topics" role="list">
          {training.topics.map(topic => <li key={topic}>{topic}</li>)}
        </ul>
        <p>{training.languages}</p>
        <a className="professionals-action" href={`mailto:${contactEmail}?subject=${encodeURIComponent(training.title)}`}>
          {training.action}<span className="icon professionals-arrow" aria-hidden="true" />
        </a>
      </section>
    </article>
  )
}
