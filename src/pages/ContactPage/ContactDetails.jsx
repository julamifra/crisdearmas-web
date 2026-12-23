import { Link } from 'react-router'
import { contactEmail, contactPhone, instagramHandle, instagramUrl, whatsappUrl } from '../../data/contact.js'
import { profile } from '../../data/site.js'
import { routes } from '../../routes.js'
import { contactAddress } from './contactCopy.js'

export default function ContactDetails({ copy, t, suffix }) {
  return (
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
  )
}
