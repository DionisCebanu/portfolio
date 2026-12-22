import { useTranslation } from 'react-i18next';

import {
  Settings as SettingsIcon,
  Palette,
  Sun,
  Moon,
  Languages,
  Monitor,
  RotateCcw,
  Info,
  Check,
} from 'lucide-react';

import useTheme from '../../hooks/useTheme';
import useLanguage from '../../hooks/useLanguage';

import { version } from '../../../package.json';

function Settings({ onResetLayout }) {
  const { t } = useTranslation('settings');

  const {
    theme,
    toggleTheme,
  } = useTheme();

  const {
    language,
    toggleLanguage,
  } = useLanguage();

  const handleThemeSelect = (selectedTheme) => {
    if (theme !== selectedTheme) {
      toggleTheme();
    }
  };

  const handleLanguageSelect = (selectedLanguage) => {
    const currentLanguage = language
      .toLowerCase()
      .split('-')[0];

    if (currentLanguage !== selectedLanguage) {
      toggleLanguage();
    }
  };

  const currentLanguage = language
    .toLowerCase()
    .split('-')[0];

  return (
    <div className="settings-app">

      {/* Application introduction */}

      <div className="settings-app__profile">

        <div className="settings-app__profile-icon">
          <SettingsIcon
            size={36}
            aria-hidden="true"
          />
        </div>

        <div className="settings-app__identity">

          <h3 className="settings-app__title">
            {t('title')}
          </h3>

          <p className="settings-app__description">
            {t('description')}
          </p>

        </div>
      </div>

      {/* Appearance */}

      <section className="settings-app__section">

        <h3 className="settings-app__section-title">
          <Palette size={20} aria-hidden="true" />

          {t('appearance.title')}
        </h3>

        <p className="settings-app__description">
          {t('appearance.description')}
        </p>

        <div className="settings-app__options">

          {['light', 'dark'].map((item) => {
            const Icon = item === 'light'
              ? Sun
              : Moon;

            const isSelected = theme === item;

            return (
              <button
                key={item}
                type="button"
                className="settings-app__option"
                data-selected={isSelected}
                aria-pressed={isSelected}
                onClick={() => handleThemeSelect(item)}
              >

                <div
                  className={`settings-app__theme-preview settings-app__theme-preview--${item}`}
                  aria-hidden="true"
                >
                  <div className="settings-app__preview-window">
                    <div />
                    <div />
                  </div>
                </div>

                <span className="settings-app__option-label">

                  <Icon size={18} aria-hidden="true" />

                  {t(`appearance.${item}`)}

                  {isSelected && (
                    <Check
                      size={16}
                      aria-hidden="true"
                    />
                  )}

                </span>

              </button>
            );
          })}

        </div>
      </section>

      {/* Language */}

      <section className="settings-app__section">

        <h3 className="settings-app__section-title">
          <Languages size={20} aria-hidden="true" />

          {t('language.title')}
        </h3>

        <p className="settings-app__description">
          {t('language.description')}
        </p>

        <div className="settings-app__options">

          {[
            { id: 'en', key: 'english' },
            { id: 'fr', key: 'french' },
          ].map((item) => {
            const isSelected =
              currentLanguage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className="settings-app__language-option"
                data-selected={isSelected}
                aria-pressed={isSelected}
                onClick={() =>
                  handleLanguageSelect(item.id)
                }
              >
                {t(`language.${item.key}`)}

                {isSelected && (
                  <Check size={16} aria-hidden="true" />
                )}

              </button>
            );
          })}

        </div>
      </section>

      {/* Desktop settings */}

      <section className="settings-app__section">

        <h3 className="settings-app__section-title">
          <Monitor size={20} aria-hidden="true" />

          {t('desktop.title')}
        </h3>

        <div className="settings-app__reset">

          <h4>
            {t('desktop.resetTitle')}
          </h4>

          <p className="settings-app__description">
            {t('desktop.resetDescription')}
          </p>

          <button
            type="button"
            className="settings-app__reset-button"
            onClick={onResetLayout}
            disabled={!onResetLayout}
          >
            <RotateCcw size={16} aria-hidden="true" />

            {t('desktop.resetButton')}

          </button>

        </div>
      </section>

      {/* System information */}

      <section className="settings-app__section">

        <h3 className="settings-app__section-title">
          <Info size={20} aria-hidden="true" />

          {t('system.title')}
        </h3>

        <dl className="settings-app__system">

          <div className="settings-app__system-row">
            <dt>{t('system.name')}</dt>
            <dd>Dionisus</dd>
          </div>

          <div className="settings-app__system-row">
            <dt>{t('system.version')}</dt>
            <dd>{version}</dd>
          </div>

          <div className="settings-app__system-row">
            <dt>{t('system.environment')}</dt>
            <dd>React / Vite</dd>
          </div>

          <div className="settings-app__system-row">
            <dt>{t('system.developer')}</dt>
            <dd>Dionis Cebanu</dd>
          </div>

          <div className="settings-app__system-row">
            <dt>{t('system.type')}</dt>
            <dd>{t('system.typeValue')}</dd>
          </div>

        </dl>
      </section>
    </div>
  );
}

export default Settings;