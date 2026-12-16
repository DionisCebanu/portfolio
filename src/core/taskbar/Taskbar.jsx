import { LayoutGrid } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import TaskbarButton from './TaskbarButton';

export default function Taskbar({ onStartClick }) {
  const { t } = useTranslation('taskbar');

  return (
    <footer
      className="taskbar"
      aria-label={t('name')}
    >
      <div className="taskbar__left">
        <TaskbarButton
          icon={LayoutGrid}
          label={t('start')}
          onClick={onStartClick}
        />
      </div>

      <div className="taskbar__center">
        {/* Future pinned and running applications */}
      </div>

      <div className="taskbar__right">
        {/* Future system controls */}

        <span className="taskbar__branding">
          Dionisus
        </span>
      </div>
    </footer>
  );
}