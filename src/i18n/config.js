export const LANGUAGES = {
  EN: 'en',
  FR: 'fr'
};

export const SUPPORTED_LANGUAGES = Object.values(LANGUAGES);

export const DEFAULT_LANGUAGE = LANGUAGES.EN;

export const LANGUAGE_STORAGE_KEY = 'dionisos-language';

export function getInitialLanguage() {
  try {
    const savedLanguage = localStorage.getItem(
      LANGUAGE_STORAGE_KEY
    );

    if (SUPPORTED_LANGUAGES.includes(savedLanguage)) {
      return savedLanguage;
    }
  } catch {
    // Continue with browser language if storage is unavailable.
  }

  const browserLanguage = navigator.language
    .split('-')[0]
    .toLowerCase();

  if (SUPPORTED_LANGUAGES.includes(browserLanguage)) {
    return browserLanguage;
  }

  return DEFAULT_LANGUAGE;
}