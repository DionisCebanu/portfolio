import { useTranslation } from 'react-i18next';

import useTheme from './hooks/useTheme';
import useLanguage from './hooks/useLanguage';

function App() {
  const { t } = useTranslation('common');

  const { theme, toggleTheme } = useTheme();

  const { language, toggleLanguage } = useLanguage();

  return (
    <div style={{ padding: 'var(--spacing-lg)' }}>
      <h1>{t('welcome.title')}</h1>

      <p>{t('welcome.description')}</p>

      <p>
        {t('theme.label')}: {t(`theme.${theme}`)}
      </p>

      <p>
        {t('language.label')}: {language.toUpperCase()}
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--spacing-sm)',
          marginTop: 'var(--spacing-md)'
        }}
      >
        <button
          type="button"
          onClick={toggleTheme}
          style={{
            padding: 'var(--spacing-sm) var(--spacing-md)',
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-accent-text)',
            border: 'none',
            borderRadius: 'var(--radius-md)'
          }}
        >
          {t(
            theme === 'light'
              ? 'theme.switchToDark'
              : 'theme.switchToLight'
          )}
        </button>

        <button
          type="button"
          onClick={toggleLanguage}
          style={{
            padding: 'var(--spacing-sm) var(--spacing-md)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)'
          }}
        >
          {language === 'en' ? 'FR' : 'EN'}
        </button>
      </div>
    </div>
  );
}

export default App;