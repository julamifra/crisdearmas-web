import { contactEmail, contactPhone } from '../../data/contact.js'
import { brand, profile } from '../../data/site.js'

const holderName = 'Cristina de Armas Rodríguez'

export const legalDraftStatus = {
  es: 'Borrador pendiente de validación.',
  en: 'Draft pending review.',
}

export const legalDocuments = {
  legalNotice: {
    es: [
      {
        heading: 'Titular y contacto',
        paragraphs: [
          `${brand.name} es la web profesional de ${holderName}, psicóloga sanitaria con número de colegiación ${profile.licenseNumber}. Puedes contactar por correo en ${contactEmail} o por teléfono en el ${contactPhone}.`,
          'Quedan por confirmar el NIF, el domicilio profesional, el colegio profesional y la normativa aplicable al ejercicio de la actividad. También queda por comprobar qué datos registrales o de autorización sanitaria corresponde incluir.',
        ],
      },
      {
        heading: 'Finalidad de la web',
        paragraphs: [
          'La web informa sobre la actividad profesional y las modalidades de consulta online y en Madrid. Su contenido es de carácter general. La atención psicológica individual requiere una consulta profesional.',
        ],
      },
      {
        heading: 'Contenidos y enlaces externos',
        paragraphs: [
          'El uso de los textos, imágenes y elementos de marca de esta web está sujeto a los derechos de sus respectivos titulares y a las excepciones previstas en la legislación aplicable. Los sitios enlazados se rigen por sus propias condiciones.',
        ],
      },
    ],
    en: [
      {
        heading: 'Website owner and contact details',
        paragraphs: [
          `${brand.name} is the professional website of ${holderName}, a health psychologist with professional registration number ${profile.licenseNumber}. You can get in touch by email at ${contactEmail} or by phone at ${contactPhone}.`,
          'The tax identification number, professional address, professional body and rules governing the practice are pending confirmation. Any registration or healthcare authorisation details that need to be listed are also pending confirmation.',
        ],
      },
      {
        heading: 'Purpose of this website',
        paragraphs: [
          'The website describes the practice and its online and in-person consultation options in Madrid. Its content is for general information. Individual psychological care requires a professional consultation.',
        ],
      },
      {
        heading: 'Content and external links',
        paragraphs: [
          'Use of the text, images and branding on this website is subject to the rights of their respective owners and any exceptions under applicable law. Linked websites have their own terms.',
        ],
      },
    ],
  },
  privacyPolicy: {
    es: [
      {
        heading: 'Responsable del tratamiento',
        paragraphs: [
          `Este borrador identifica a ${holderName} como responsable del tratamiento de los datos de las consultas recibidas por ${brand.name}. Para consultas de privacidad o para ejercer tus derechos, puedes escribir a ${contactEmail}. El domicilio queda por confirmar.`,
        ],
      },
      {
        heading: 'Datos y finalidad',
        paragraphs: [
          'Si escribes por uno de los canales de contacto, se tratarán tus datos de contacto y lo que compartas en el mensaje para responder a tu consulta o coordinar una cita que hayas solicitado. Las solicitudes de un servicio pueden requerir el tratamiento de datos para aplicar medidas precontractuales a petición tuya. La base jurídica de las demás consultas queda por confirmar.',
          'El formulario actual funciona en modo de prueba y la web no envía los datos que introduces. Evita incluir información de salud al hacer una consulta general. Este documento se refiere a la web y a las consultas de contacto. La información sobre el tratamiento de datos durante la atención clínica debe facilitarse por separado.',
        ],
      },
      {
        heading: 'Proveedores y conservación',
        paragraphs: [
          'Si utilizas WhatsApp o Instagram, el proveedor del servicio trata datos de acuerdo con su propia política de privacidad. El alojamiento puede registrar datos técnicos de acceso, como la dirección IP. Quedan por confirmar los datos registrados, los proveedores con acceso a datos, las posibles transferencias internacionales y los plazos o criterios de conservación.',
        ],
      },
      {
        heading: 'Tus derechos',
        paragraphs: [
          'Puedes solicitar acceso, rectificación o supresión de tus datos, oponerte a su tratamiento y solicitar su limitación o portabilidad cuando proceda. Cuando un tratamiento se base en tu consentimiento, puedes retirarlo. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).',
        ],
      },
    ],
    en: [
      {
        heading: 'Data controller',
        paragraphs: [
          `This draft identifies ${holderName} as the controller of personal data from enquiries received by ${brand.name}. You can email ${contactEmail} with privacy questions or to exercise your rights. The postal address is pending confirmation.`,
        ],
      },
      {
        heading: 'Data and purposes',
        paragraphs: [
          'If you get in touch through one of the contact channels, your contact details and the information in your message will be used to answer your enquiry or arrange an appointment you have requested. Requests for a service may require processing to take pre-contractual steps at your request. The legal basis for other enquiries is pending confirmation.',
          'The current form is in test mode and the website does not send the information you enter. Please avoid including health information in general enquiries. This policy covers the website and contact enquiries. Information about data processing during clinical care must be provided separately.',
        ],
      },
      {
        heading: 'Service providers and retention',
        paragraphs: [
          'If you use WhatsApp or Instagram, the service provider handles data under its own privacy policy. The hosting provider may record technical access data, such as your IP address. The data recorded, providers with access, any international transfers and the retention periods or criteria are pending confirmation.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You may request access to, correction or deletion of your data, object to processing and request restriction or portability where applicable. You may withdraw consent where processing relies on it. You can also lodge a complaint with the Spanish Data Protection Agency (AEPD).',
        ],
      },
    ],
  },
  cookies: {
    es: [
      {
        heading: 'Cookies en esta web',
        paragraphs: [
          'Las cookies son pequeños archivos que un sitio puede guardar en tu navegador. La versión actual de la aplicación no instala cookies ni incorpora herramientas de analítica o publicidad. La elección de idioma se mantiene en la dirección de la página.',
          'Queda por verificar si el alojamiento o los servicios asociados añaden cookies en el dominio de publicación.',
        ],
      },
      {
        heading: 'Sitios externos',
        paragraphs: [
          'Si sigues un enlace a otra web, ese servicio puede usar cookies propias. Allí podrás consultar su política de cookies y gestionar las preferencias que ofrezca.',
        ],
      },
      {
        heading: 'Cómo gestionar las cookies',
        paragraphs: [
          'Puedes consultar, borrar o bloquear cookies desde los ajustes de privacidad de tu navegador. Algunas funciones de los sitios que las utilizan pueden depender de estos ajustes.',
        ],
      },
    ],
    en: [
      {
        heading: 'Cookies on this website',
        paragraphs: [
          'Cookies are small files that a website can store in your browser. The current version of the application sets no cookies and includes no analytics or advertising tools. Your language choice is kept in the page URL.',
          'Whether the hosting provider or related services set cookies on the live domain is pending verification.',
        ],
      },
      {
        heading: 'External websites',
        paragraphs: [
          'If you follow a link to another website, that service may use its own cookies. You can read its cookie policy and manage any preferences it offers on that website.',
        ],
      },
      {
        heading: 'Managing cookies',
        paragraphs: [
          'You can review, clear or block cookies in your browser’s privacy settings. Some features on websites that use cookies may depend on these settings.',
        ],
      },
    ],
  },
}
