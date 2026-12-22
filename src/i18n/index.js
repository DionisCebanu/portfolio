import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en';
import fr from './fr';

import {
  getInitialLanguage,
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  LANGUAGE_STORAGE_KEY
} from './config';

function synchronizeLanguage(language) {
  document.documentElement.lang = language;

  try {
    localStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      language
    );
  } catch {
    // Language switching remains available without storage.
  }
}

i18n.on('languageChanged', synchronizeLanguage);

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en,
      fr
    },

    lng: getInitialLanguage(),

    fallbackLng: DEFAULT_LANGUAGE,

    supportedLngs: SUPPORTED_LANGUAGES,

    ns: ['common', 'desktop', 'taskbar', 'startMenu', 'about', 'projects', 'cybersecurity', 'banking', 'webcraft', 'aiSolutions', 'resume', 'contact', 'settings'],

    defaultNS: 'common',

    interpolation: {
      escapeValue: false
    }
  });

export default i18n;