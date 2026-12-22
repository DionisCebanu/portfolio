import { useTranslation } from 'react-i18next';

import useWindows from '../../hooks/useWindows';

import { getAppById } from '../appRegistry';
import {
  getAppContentById
} from '../appContentRegistry';

import ApplicationWindow from './ApplicationWindow';

function WindowManager({
  applicationProps = {}
}) {
  const { t } = useTranslation('desktop');
  const { t: tCommon } = useTranslation('common');

  const {
    windows,
    activeWindowId,
    focusWindow,
    closeWindow,
    moveWindow,
    resizeWindow,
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

        const Content = getAppContentById(window.id);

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
            onResize={resizeWindow}

            style={{
              left: window.isMaximized
                ? 0
                : window.position.x,

              top: window.isMaximized
                ? 0
                : window.position.y,

              width: window.isMaximized
                ? '100%'
                : window.size.width,

              height: window.isMaximized
                ? '100%'
                : window.size.height,

              '--window-layer': window.layer,
            }}
          >
            {Content ? (
            <Content
                {...(applicationProps[window.id] ?? {})}
            />
            ) : (
            <p>
                {tCommon('window.contentUnavailable')}
            </p>
            )}
          </ApplicationWindow>
        );
      })}
    </div>
  );
}

export default WindowManager;