import { useTranslation } from 'react-i18next';

import useWindows from '../../hooks/useWindows';
import { getAppById } from '../appRegistry';

function TaskbarApplications() {
  const { t } = useTranslation('common');
  const { t: tDesktop } = useTranslation('desktop');

  const {
    windows,
    activeWindowId,
    focusWindow,
    minimizeWindow,
  } = useWindows();

  const handleApplicationClick = (window) => {
    const isActive =
      activeWindowId === window.id;

    if (isActive && !window.isMinimized) {
      minimizeWindow(window.id);
      return;
    }

    focusWindow(window.id);
  };

  return (
    <div
      className="taskbar-applications"
      role="group"
      aria-label={t('taskbar.runningApplications')}
    >
      {windows.map((window) => {
        const application = getAppById(window.id);

        if (!application) {
          return null;
        }

        const Icon = application.icon;

        const isActive =
          activeWindowId === window.id;

        const state = window.isMinimized
          ? 'minimized'
          : isActive
            ? 'active'
            : 'inactive';

        const action = window.isMinimized
          ? 'window.restore'
          : isActive
            ? 'window.minimize'
            : 'window.activate';

        const label = tDesktop(application.labelKey);

        const accessibleLabel = `${t(action)} — ${label}`;

        return (
          <button
            key={window.id}
            type="button"
            className="taskbar-applications__item"
            data-state={state}
            title={accessibleLabel}
            aria-label={accessibleLabel}
            onClick={() =>
              handleApplicationClick(window)
            }
          >
            {Icon && (
              <Icon
                size={20}
                aria-hidden="true"
              />
            )}

            <span
              className="taskbar-applications__indicator"
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}

export default TaskbarApplications;