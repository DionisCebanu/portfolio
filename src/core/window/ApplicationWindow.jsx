import { useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useWindowDrag from '../../hooks/useWindowDrag';

import {
  Minus,
  Square,
  X
} from 'lucide-react';

function ApplicationWindow({
  windowId,
  title,
  icon: Icon,
  children,
  onMinimize,
  onMaximize,
  onClose,
  onActivate,
  onMove,
  isActive = false,
  style
}) {
  const { t } = useTranslation('common');
  const titleId = useId();
  const windowRef = useRef(null);

  const dragHandlers = useWindowDrag({
    windowRef,
    windowId,
    onMove
  });

  return (
    <section
        ref={windowRef}
        className={`application-window ${
            isActive ? 'application-window--active' : ''
        }`}
        aria-labelledby={titleId}
        style={style}
        onPointerDownCapture={onActivate}
        onFocusCapture={onActivate}
    >
      <header className="application-window__header"
            {...dragHandlers}
      >
        <div className="application-window__identity">
          {Icon && (
            <Icon
              size={16}
              aria-hidden="true"
            />
          )}

          <h2
            id={titleId}
            className="application-window__title"
          >
            {title}
          </h2>
        </div>

        <div className="application-window__controls">

          <button
            type="button"
            className="application-window__control"
            title={t('window.minimize')}
            aria-label={t('window.minimize')}
            onClick={onMinimize}
            disabled={!onMinimize}
          >
            <Minus size={16} />
          </button>

          <button
            type="button"
            className="application-window__control"
            title={t('window.maximize')}
            aria-label={t('window.maximize')}
            onClick={onMaximize}
            disabled={!onMaximize}
          >
            <Square size={14} />
          </button>

          <button
            type="button"
            className="application-window__control application-window__control--close"
            title={t('window.close')}
            aria-label={t('window.close')}
            onClick={onClose}
            disabled={!onClose}
          >
            <X size={16} />
          </button>

        </div>
      </header>

      <div className="application-window__content">
        {children}
      </div>
    </section>
  );
}

export default ApplicationWindow;