import { profile } from './site.js'

export const footerCopy = {
  es: {
    navigation: 'Navegación',
    teaching: 'Docencia universitaria',
    teachingIntro: `${profile.name} es profesora en la Universidad Pontificia Comillas.`,
    personalSkills: 'Habilidades Personales (ADE)',
    coreSkills: 'Programa Comillas Core Skills',
    entrepreneurship: 'Emprendimiento y Desarrollo Profesional en Psicología',
    privacy: 'Privacidad',
  },
  en: {
    navigation: 'Navigation',
    teaching: 'University teaching',
    teachingIntro: `${profile.name} teaches at Comillas Pontifical University.`,
    personalSkills: 'Personal Skills (Business Administration)',
    coreSkills: 'Comillas Core Skills Programme',
    entrepreneurship: 'Entrepreneurship and Professional Development in Psychology',
    privacy: 'Privacy',
  },
}

export const university = {
  logo: '/icons/icon-logo-comillas-light.svg',
  name: 'Universidad Pontificia Comillas',
  coreSkills: {
    school: 'ICADE',
    url: 'https://www.comillas.edu/otros-estudios/programa-comillas-core-skills/',
  },
  entrepreneurship: {
    school: 'CIHS',
    url: 'https://repositorio.comillas.edu/xmlui/bitstream/handle/11531/99142/Gu%C3%ADa%20Docente.pdf?sequence=1&isAllowed=y',
  },
}
