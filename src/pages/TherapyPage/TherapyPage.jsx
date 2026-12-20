import { Link, useOutletContext } from 'react-router'
import AppointmentButton from '../../components/AppointmentButton/AppointmentButton.jsx'
import { consultationRoutes } from '../../routes.js'
import './TherapyPage.css'

const therapyCopy = {
  es: {
    title: 'Terapia psicológica',
    intro: [
      'Cada persona llega a consulta con una historia y una manera particular de afrontar sus dificultades.',
      'El proceso terapéutico se adapta a tus necesidades y objetivos.',
    ],
    topicsTitle: '¿En qué puedo ayudarte?',
    topics: [
      'Ansiedad, preocupación y pensamientos obsesivos',
      'Autoexigencia y perfeccionismo',
      'Autoestima e inseguridad',
      'Relaciones de pareja, familia y amistad',
      'Duelo, pérdidas y cambios vitales',
      'Crianza y orientación familiar',
    ],
    approachTitle: '¿Cómo trabajamos?',
    approach: 'Desde las primeras sesiones trabajaremos en reducir el malestar que te trae a consulta y en comprender las causas para conseguir que te sientas bien de verdad. Identificaremos patrones y aprenderemos nuevos recursos para gestionar tu vida.',
    modalityDescriptions: {
      onlineTherapy: 'Por videollamada desde una plataforma segura',
      madridConsultation: 'En C/ Alberto Aguilera 8, Chamberí, Madrid.',
    },
    abroad: '¿Vives en el extranjero? Consulta si puedo atenderte online en tu país de residencia.',
  },
  en: {
    title: 'Psychological therapy',
    intro: [
      'Everyone comes to therapy with their own story and their own way of coping with difficulties.',
      'The therapy process is tailored to your needs and goals.',
    ],
    topicsTitle: 'What can I help you with?',
    topics: [
      'Anxiety, worry and obsessive thoughts',
      'High expectations of yourself and perfectionism',
      'Self-esteem and insecurity',
      'Relationships with partners, family and friends',
      'Grief, loss and life changes',
      'Parenting and family guidance',
    ],
    approachTitle: 'How do we work together?',
    approach: 'From the first sessions, we’ll work to ease the distress that brings you to therapy and understand what’s behind it so you can feel better in a lasting way. We’ll identify patterns and build new skills to help you manage everyday life.',
    modalityDescriptions: {
      onlineTherapy: 'By video call on a secure platform',
      madridConsultation: 'At Calle Alberto Aguilera 8, Chamberí, Madrid.',
    },
    abroad: 'Do you live abroad? Ask whether I can see you online in your country of residence.',
  },
}

export default function TherapyPage() {
  const { t, language, suffix } = useOutletContext()
  const copy = therapyCopy[language]

  return (
    <section className="page-content page-centered therapy-page" aria-labelledby="therapy-title">
      <title>{`${copy.title} | psicohabit.`}</title>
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
