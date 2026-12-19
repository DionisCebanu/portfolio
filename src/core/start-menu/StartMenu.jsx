import {
  useState,
  useEffect,
  useRef
} from 'react';

import {
  Search,
  SearchX,
  UserRound,
  X
} from 'lucide-react';

import { useTranslation } from 'react-i18next';

import StartMenuApp from './StartMenuApp';
import { APP_REGISTRY } from '../appRegistry';

function normalizeSearch(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export default function StartMenu({
  onOpenApp,
  onClose
}) {
  const { t } = useTranslation('startMenu');
  const { t: tDesktop } = useTranslation('desktop');

  const [searchQuery, setSearchQuery] = useState('');

  const menuRef = useRef(null);
  const searchRef = useRef(null);

  const normalizedQuery = normalizeSearch(searchQuery);

  const filteredApps = APP_REGISTRY.filter(app => {
    const label = normalizeSearch(
      tDesktop(app.labelKey)
    );

    return label.includes(normalizedQuery);
  });

  const handleOpenApp = (appId) => {
    onClose();
    onOpenApp(appId);
  };

  useEffect(() => {
    searchRef.current?.focus();

    const handleOutsideClick = (event) => {
      const menu = menuRef.current;

      const startButton = document.getElementById(
        'dionisus-start-button'
      );

      if (
        !menu?.contains(event.target) &&
        !startButton?.contains(event.target)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();

        onClose();
      }
    };

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    document.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );

      document.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, [onClose]);

  return (
    <section
      id="dionisus-start-menu"
      ref={menuRef}
      className="start-menu"
      aria-label={t('name')}
    >
      <header className="start-menu__header">
        <div className="start-menu__avatar">
          <UserRound
            size={24}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div className="start-menu__profile">
          <h2 className="start-menu__title">
            Dionisus
          </h2>

          <p className="start-menu__subtitle">
            {t('subtitle')}
          </p>
        </div>

        <button
          type="button"
          className="start-menu__close"
          aria-label={t('close')}
          title={t('close')}
          onClick={() => onClose()}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="start-menu__search">
        <Search size={18} aria-hidden="true" />

        <input
          ref={searchRef}
          type="search"
          className="start-menu__search-input"
          placeholder={t('searchPlaceholder')}
          aria-label={t('searchPlaceholder')}
          value={searchQuery}
          onChange={event =>
            setSearchQuery(event.target.value)
          }
        />
      </div>

      <div className="start-menu__applications-header">
        <h3>{t('applications')}</h3>

        <span>{filteredApps.length}</span>
      </div>

      <div className="start-menu__applications">
        {filteredApps.length > 0 ? (
          filteredApps.map(app => (
            <StartMenuApp
              key={app.id}
              icon={app.icon}
              label={tDesktop(app.labelKey)}
              onClick={() => handleOpenApp(app.id)}
            />
          ))
        ) : (
          <div className="start-menu__empty">
            <SearchX
              size={32}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <p role="status">{t('noResults')}</p>
          </div>
        )}
      </div>
    </section>
  );
}