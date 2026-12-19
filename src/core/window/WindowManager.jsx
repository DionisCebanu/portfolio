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
  } = useWindows();

  return (
    <>
      {windows.map((window, index) => {
        const application = getAppById(window.id);

        if (!application) {
          return null;
        }

        return (
          <ApplicationWindow
            key={window.id}
            title={t(application.labelKey)}
            icon={application.icon}
            isActive={activeWindowId === window.id}
            onActivate={() => focusWindow(window.id)}
            onClose={() => closeWindow(window.id)}
            style={{
              '--window-layer': window.layer,
              '--window-offset': `${
                Math.min(index, 4) * 16
              }px`
            }}
          >
            <h2>{t(application.labelKey)}</h2>
          </ApplicationWindow>
        );
      })}
    </>
  );
}

export default WindowManager;