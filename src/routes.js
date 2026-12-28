export const routes = {
  home: '/',
  about: '/sobre',
  therapy: '/terapia',
  professionals: '/profesionales',
  blog: '/blog',
  contact: '/contacto',
  appointment: '/pedir-cita',
  cookies: '/cookies',
  legalNotice: '/aviso-legal',
  privacyPolicy: '/politica-de-privacidad',
  admin: '/admin',
}

export function articlePath(slug, language) {
  const suffix = language === 'en' ? '?lang=en' : ''
  return `${routes.blog}/${slug}${suffix}`
}

export const adminSections = {
  blog: 'blog',
  bookings: 'reservas',
}

export const mainNavigation = ['home', 'about', 'therapy', 'professionals', 'blog', 'contact']
export const legalNavigation = ['legalNotice', 'privacyPolicy', 'cookies']

export const consultationRoutes = [
  { path: '/terapia-online', modality: 'onlineTherapy' },
  { path: '/consulta-en-madrid', modality: 'madridConsultation' },
]
