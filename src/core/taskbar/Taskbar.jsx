import { LayoutGrid } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import TaskbarButton from './TaskbarButton';
import TaskbarSystemControls from './TaskbarSystemControls';

export default function Taskbar({
  onStartClick,
  onResetLayout,
  isStartMenuOpen = false
}) {
  const { t } = useTranslation('taskbar');

  return (
    <footer
      className="taskbar"
      aria-label={t('name')}
    >
      <div className="taskbar__left">
        <TaskbarButton
          id="dionisus-start-button"
          icon={LayoutGrid}
          label={t('start')}
          active={isStartMenuOpen}
          aria-expanded={isStartMenuOpen}
          aria-controls={
            isStartMenuOpen
              ? 'dionisus-start-menu'
              : undefined
          }
          onClick={onStartClick}
        />
      </div>

      <div className="taskbar__center">
        {/* Future pinned and running applications */}
      </div>

      <div className="taskbar__right">
        <TaskbarSystemControls
          onResetLayout={onResetLayout}
        />
      </div>
    </footer>
  );
}