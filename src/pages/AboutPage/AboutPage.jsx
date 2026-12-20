import { useOutletContext } from 'react-router'
import AppointmentButton from '../../components/AppointmentButton/AppointmentButton.jsx'
import './AboutPage.css'

const biography = {
  es: {
    intro: 'Soy fundadora de Psicohabit. Me interesa comprender cómo pensamos, sentimos y construimos nuestras relaciones.',
    teaching: 'Acompaño la práctica clínica con la docencia en ICADE.',
    approach: 'Mi enfoque',
    therapy: 'Trabajo desde la empatía y el respeto, teniendo en cuenta tu historia, tus circunstancias y tus vínculos. La terapia es un espacio para comprender lo que te ocurre y desarrollar recursos para afrontar tus dificultades.',
    training: 'Formación en psicología sanitaria, intervención sistémica y EMDR.',
  },
  en: {
    intro: 'I founded Psicohabit. I’m interested in understanding how we think, feel and build relationships.',
    teaching: 'Alongside my clinical practice, I teach at ICADE.',
    approach: 'My approach',
    therapy: 'I work with empathy and respect, taking your history, circumstances and relationships into account. Therapy is a space to understand what you’re going through and develop the tools to face your difficulties.',
    training: 'Training in health psychology, systemic intervention and EMDR.',
  },
}

export default function AboutPage() {
  const { t, language } = useOutletContext()
  const bio = biography[language]

  return (
    <article className="page-content page-centered about-page">
      <title>{`${t.about} · Cristina de Armas | psicohabit.`}</title>
      <div className="about-copy flex flex-col items-start">
        <p className="about-label">{t.about}</p>
        <h1>Cristina de Armas</h1>
        <p className="about-role">{t.role} · M-34292</p>
        <AppointmentButton />
        <p className="about-bio">{bio.intro} <span>{bio.teaching}</span></p>
        <h2 className="about-label">{bio.approach}</h2>
        <p className="about-therapy">{bio.therapy}</p>
        <p className="about-training">{bio.training}</p>
      </div>
      <img
        className="about-portrait pointer-events-none"
        src="/images/sobre-mi/about-cristina.webp"
        alt="Cristina de Armas"
        width="1312" height="1199"
        fetchPriority="high"
      />
    </article>
  )
}
