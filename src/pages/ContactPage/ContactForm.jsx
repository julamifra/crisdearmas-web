import { useState } from 'react'

export default function ContactForm({ copy }) {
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
  )
}
