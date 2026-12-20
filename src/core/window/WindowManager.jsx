import { useTranslation } from 'react-i18next';

import useWindows from '../../hooks/useWindows';
import { getAppById } from '../appRegistry';

import ApplicationWindow from './ApplicationWindow';

function WindowManager() {
  const { t } = useTranslation('desktop');

  const {
    windows,
    activeWindowId,
    focusWindow,
    closeWindow,
    moveWindow,
    minimizeWindow,
    toggleMaximizeWindow,
  } = useWindows();

  return (
    <div className="window-layer">
      {windows.map((window) => {
        const application = getAppById(window.id);

        if (!application) {
          return null;
        }

        return (
          <ApplicationWindow
            key={window.id}
            windowId={window.id}
            title={t(application.labelKey)}
            icon={application.icon}

            isActive={
              activeWindowId === window.id
            }
            isMinimized={window.isMinimized}
            isMaximized={window.isMaximized}

            onActivate={() =>
              focusWindow(window.id)
            }
            onClose={() =>
              closeWindow(window.id)
            }
            onMinimize={() =>
              minimizeWindow(window.id)
            }
            onMaximize={() =>
              toggleMaximizeWindow(window.id)
            }
            onMove={moveWindow}

            style={{
              left: window.isMaximized
                ? 0
                : window.position.x,

              top: window.isMaximized
                ? 0
                : window.position.y,

              '--window-layer': window.layer,
            }}
          >
            <h2>{t(application.labelKey)}</h2>
          </ApplicationWindow>
        );
      })}
    </div>
  );
}

export default WindowManager;