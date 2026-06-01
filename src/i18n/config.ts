import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enCommon from '../locales/en/common.json'
import enAuth from '../locales/en/auth.json'
import enCars from '../locales/en/cars.json'
import enReservations from '../locales/en/reservations.json'
import enAdmin from '../locales/en/admin.json'
import enErrors from '../locales/en/errors.json'
import frCommon from '../locales/fr/common.json'
import frAuth from '../locales/fr/auth.json'
import frCars from '../locales/fr/cars.json'
import frReservations from '../locales/fr/reservations.json'
import frAdmin from '../locales/fr/admin.json'
import frErrors from '../locales/fr/errors.json'
import arCommon from '../locales/ar/common.json'
import arAuth from '../locales/ar/auth.json'
import arCars from '../locales/ar/cars.json'
import arReservations from '../locales/ar/reservations.json'
import arAdmin from '../locales/ar/admin.json'
import arErrors from '../locales/ar/errors.json'

i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon, auth: enAuth, cars: enCars, reservations: enReservations, admin: enAdmin, errors: enErrors },
    fr: { common: frCommon, auth: frAuth, cars: frCars, reservations: frReservations, admin: frAdmin, errors: frErrors },
    ar: { common: arCommon, auth: arAuth, cars: arCars, reservations: arReservations, admin: arAdmin, errors: arErrors },
  },
  lng: localStorage.getItem('i18nextLng') || 'fr',
  fallbackLng: 'fr',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
})

export default i18n
