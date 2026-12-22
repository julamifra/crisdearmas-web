import { consultationRoutes, routes } from '../../routes.js'

export const homePortrait = '/images/home/home-cristina.webp'

export const homeOptions = [
  { path: routes.home, modality: 'consultationOverview' },
  ...consultationRoutes,
]
