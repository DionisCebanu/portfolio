import { useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useWindowDrag from '../../hooks/useWindowDrag';
import useWindowResize from '../../hooks/useWindowResize';

import {
  Minus,
  Square,
  X,
  Copy
} from 'lucide-react';

const RESIZE_DIRECTIONS = [
  'n',
  's',
  'e',
  'w',
  'ne',
  'nw',
  'se',
  'sw',
];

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
  onResize,
  isActive = false,
  isMinimized = false,
  isMaximized = false,
  style
}) {
  const { t } = useTranslation('common');
  const titleId = useId();
  const windowRef = useRef(null);

  const dragHandlers = useWindowDrag({
    windowRef,
    windowId,
    onMove,
    enabled: !isMinimized && !isMaximized
  });

const resizeHandlers = useWindowResize({
    windowRef,
    windowId,
    onResize,

    enabled:
        !isMaximized &&
        !isMinimized &&
        Boolean(onResize),
});

  return (
    <section
        ref={windowRef}
        className={`application-window ${
            isActive ? 'application-window--active' : ''
        } ${
            isMaximized ? 'application-window--maximized' : ''
        }`}
        aria-labelledby={titleId}
        hidden={isMinimized}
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
                title={t(
                    isMaximized
                    ? 'window.restore'
                    : 'window.maximize'
                )}
                aria-label={t(
                    isMaximized
                    ? 'window.restore'
                    : 'window.maximize'
                )}
                onClick={onMaximize}
                disabled={!onMaximize}
                >
                {isMaximized ? (
                    <Copy size={14} />
                ) : (
                    <Square size={14} />
                )}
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
        {!isMaximized &&
            !isMinimized &&
            onResize &&
            RESIZE_DIRECTIONS.map((direction) => (
                <div
                key={direction}
                className={`application-window__resize-handle application-window__resize-handle--${direction}`}
                data-direction={direction}
                aria-hidden="true"
                {...resizeHandlers}
                />
        ))}
    </section>
  );
}

export default ApplicationWindow;