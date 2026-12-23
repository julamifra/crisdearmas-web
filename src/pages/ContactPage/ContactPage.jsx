import { useOutletContext } from 'react-router'
import { brand } from '../../data/site.js'
import ContactDetails from './ContactDetails.jsx'
import ContactForm from './ContactForm.jsx'
import { contactCopy } from './contactCopy.js'
import './ContactPage.css'

export default function ContactPage() {
  const { t, language, suffix } = useOutletContext()
  const copy = contactCopy[language]

  return (
    <article className="page-content page-centered contact-page">
      <title>{`${t.contact} | ${brand.wordmark}`}</title>
      <div className="contact-layout">
        <section className="contact-compose" aria-labelledby="contact-title">
          <h1 id="contact-title">{t.contact}</h1>
          <p className="contact-intro">{copy.intro}</p>

          <ContactForm copy={copy} />
        </section>

        <ContactDetails copy={copy} t={t} suffix={suffix} />
      </div>
    </article>
  )
}
