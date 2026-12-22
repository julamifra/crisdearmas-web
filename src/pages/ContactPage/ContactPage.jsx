import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { contactEmail, contactPhone, instagramHandle, instagramUrl, whatsappUrl } from '../../data/contact.js'
import { brand, profile } from '../../data/site.js'
import { routes } from '../../routes.js'
import { contactAddress, contactCopy } from './contactCopy.js'
import './ContactPage.css'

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
      <title>{`${t.contact} | ${brand.wordmark}`}</title>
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
          <h2 id="contact-name">{profile.name}</h2>
          <p className="contact-role">{t.role}{` · ${profile.licenseNumber}`}</p>
          <ul className="contact-channels" role="list">
            <li>
              <Link to={routes.appointment + suffix}>
                <span className="icon contact-video" aria-hidden="true" />
                <span>{copy.onlineConsultation}</span>
              </Link>
            </li>
            <li>
              <Link to={routes.appointment + suffix}>
                <span className="icon contact-location" aria-hidden="true" />
                <span>{t.madridConsultation}</span>
              </Link>
            </li>
            <li>
              <a href={`mailto:${contactEmail}`}>
                <span className="icon contact-email" aria-hidden="true" />
                <span>{contactEmail}</span>
              </a>
            </li>
            <li>
              <a href={instagramUrl} target="_blank" rel="noopener">
                <span className="icon instagram-icon" aria-hidden="true" />
                <span>{`Instagram ${instagramHandle}`}</span>
              </a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener">
                <span className="icon whatsapp-icon" aria-hidden="true" />
                <span>WhatsApp {contactPhone}</span>
              </a>
            </li>
          </ul>
          <dl className="contact-info">
            <div>
              <dt>{copy.addressLabel}</dt>
              <dd>{contactAddress}</dd>
            </div>
            <div>
              <dt>{copy.hoursLabel}</dt>
              <dd>{copy.hours}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </article>
  )
}
