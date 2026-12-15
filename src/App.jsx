import { useTranslation } from 'react-i18next';

import Desktop from './core/desktop/Desktop';
import DesktopIcons from './core/desktop/DesktopIcons';

import useTheme from './hooks/useTheme';
import useLanguage from './hooks/useLanguage';

function App() {
  const { t } = useTranslation('common');

  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  const handleOpenApp = (appId) => {
    console.log('Opening application:', appId);
  };

  return (
    <Desktop>
      <DesktopIcons onOpenApp={handleOpenApp} />

      {/* Temporary theme and language controls */}
      <div
        style={{
          position: 'absolute',
          bottom: 'var(--spacing-md)',
          left: 'var(--spacing-md)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--spacing-sm)'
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
    </Desktop>
  );
}

export default App;