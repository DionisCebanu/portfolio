import { useTranslation } from 'react-i18next';

import {
  LANGUAGES,
  SUPPORTED_LANGUAGES
} from '../i18n/config';

export default function useLanguage() {
  const { i18n } = useTranslation();

  const language =
    i18n.resolvedLanguage || i18n.language;

  const setLanguage = (newLanguage) => {
    if (!SUPPORTED_LANGUAGES.includes(newLanguage)) {
      return;
    }

    return i18n.changeLanguage(newLanguage);
  };

  const toggleLanguage = () => {
    return setLanguage(
      language === LANGUAGES.EN
        ? LANGUAGES.FR
        : LANGUAGES.EN
    );
  };

  return {
    language,
    setLanguage,
    toggleLanguage
  };
}