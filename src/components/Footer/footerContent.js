import { profile } from '../../data/site.js'

export const footerCopy = {
  es: {
    navigation: 'Navegación',
    teaching: 'Docencia universitaria',
    teachingIntro: `${profile.name} es profesora en la Universidad Pontificia Comillas.`,
    personalSkills: 'Habilidades Personales (ADE)',
    coreSkills: 'Programa Comillas Core Skills',
    entrepreneurship: 'Emprendimiento y Desarrollo Profesional en Psicología',
    psychologyDegree: 'Grado en Psicología',
  },
  en: {
    navigation: 'Navigation',
    teaching: 'University teaching',
    teachingIntro: `${profile.name} teaches at Comillas Pontifical University.`,
    personalSkills: 'Personal Skills (Business Administration)',
    coreSkills: 'Comillas Core Skills Programme',
    entrepreneurship: 'Entrepreneurship and Professional Development in Psychology',
    psychologyDegree: 'Bachelor’s Degree in Psychology',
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
    url: 'https://www.comillas.edu/grados/grado-en-psicologia/',
  },
}
