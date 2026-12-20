import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { instagramUrl, routes } from '../../routes.js'
import './ContactPage.css'

const contactCopy = {
  es: {
    intro: 'Si tienes dudas sobre la terapia o quieres ponerte en contacto conmigo, puedes escribirme aquí.',
    form: 'Escríbeme un mensaje',
    name: 'Nombre',
    email: 'Correo electrónico',
    subject: 'Asunto',
    optional: 'opcional',
    message: 'Mensaje',
    privacy: 'Por tu privacidad, evita incluir datos de salud en el mensaje.',
    send: 'Enviar mensaje',
    instructions: 'Formulario de prueba. El envío está pendiente de configuración.',
    validated: 'Campos validados. Tu mensaje sigue en el formulario.',
    requiredText: 'Escribe al menos un carácter.',
    consultation: 'Consulta online y en Madrid',
    samples: 'Datos de ejemplo',
    phone: 'Teléfono',
    address: 'Dirección',
    hours: 'Horario',
    sampleHours: 'Lunes a viernes, 10:00–19:00',
  },
  en: {
    intro: 'If you have questions about therapy or would like to get in touch, you can write to me here.',
    form: 'Write me a message',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    optional: 'optional',
    message: 'Message',
    privacy: 'For your privacy, please avoid including health information in your message.',
    send: 'Send message',
    instructions: 'Demo form. Message delivery is pending setup.',
    validated: 'Fields validated. Your message is still in the form.',
    requiredText: 'Enter at least one character.',
    consultation: 'Online and in-person sessions in Madrid',
    samples: 'Example contact details',
    phone: 'Phone',
    address: 'Address',
    hours: 'Hours',
    sampleHours: 'Monday to Friday, 10:00–19:00',
  },
}

export default function ContactPage() {
  const { t, language, suffix } = useOutletContext()
  const copy = contactCopy[language]
  const [validated, setValidated] = useState(false)

  function handleInput(event) {
    event.target.setCustomValidity('')
    setValidated(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const { name, message } = event.currentTarget.elements
    const emptyField = [name, message].find(field => !field.value.trim())
    if (emptyField) {
      emptyField.setCustomValidity(copy.requiredText)
      emptyField.reportValidity()
      return
    }

    setValidated(true)
  }

  return (
    <article className="page-content page-centered contact-page">
      <title>{`${t.contact} | psicohabit.`}</title>
      <div className="contact-layout">
        <section className="contact-compose" aria-labelledby="contact-title">
          <h1 id="contact-title">{t.contact}</h1>
          <p className="contact-intro">{copy.intro}</p>

          <form className="contact-form" aria-labelledby="contact-form-title" onSubmit={handleSubmit} onInput={handleInput}>
            <h2 id="contact-form-title">{copy.form}</h2>
            <div className="contact-fields">
              <label>
                {copy.name}
                <input name="name" autoComplete="name" maxLength={120} required />
              </label>
              <label>
                {copy.email}
                <input name="email" type="email" autoComplete="email" maxLength={254} required />
              </label>
              <label className="contact-field-wide">
                <span>{copy.subject} <span className="contact-optional">({copy.optional})</span></span>
                <input name="subject" maxLength={120} />
              </label>
              <label className="contact-field-wide">
                {copy.message}
                <textarea name="message" rows={4} maxLength={2000} aria-describedby="contact-privacy" required />
              </label>
            </div>
            <p className="contact-privacy" id="contact-privacy">{copy.privacy}</p>
            <div className="contact-form-action">
              <button type="submit" className="contact-submit" aria-describedby="contact-instructions">
                {copy.send}
                <span className="icon contact-arrow" aria-hidden="true" />
              </button>
              <p id="contact-instructions">{copy.instructions}</p>
            </div>
            <p className="contact-feedback" role="status">{validated && copy.validated}</p>
          </form>
        </section>

        <aside className="contact-details" aria-labelledby="contact-name">
          <h2 id="contact-name">Cristina de Armas</h2>
          <p className="contact-role">{t.role} · M-34292</p>
          <ul className="contact-channels" role="list">
            <li>
              <Link to={routes.therapy + suffix}>
                <span className="icon contact-location" aria-hidden="true" />
                <span>{copy.consultation}</span>
              </Link>
            </li>
            <li>
              <a href={instagramUrl}>
                <span className="icon instagram-icon" aria-hidden="true" />
                <span>Instagram @psicohabit</span>
              </a>
            </li>
          </ul>
          <div className="contact-examples">
            <h3>{copy.samples}</h3>
            <dl>
              <div><dt>{copy.email}</dt><dd>contacto@psicohabit.example</dd></div>
              <div><dt>{copy.phone}</dt><dd>+34 9XX XXX XXX</dd></div>
              <div><dt>{copy.address}</dt><dd>Calle de Ejemplo, 12 · Madrid</dd></div>
              <div><dt>{copy.hours}</dt><dd>{copy.sampleHours}</dd></div>
            </dl>
          </div>
        </aside>
      </div>
    </article>
  )
}
