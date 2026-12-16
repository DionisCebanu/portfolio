import {
  Sun,
  Moon,
  RotateCcw
} from 'lucide-react';

import { useTranslation } from 'react-i18next';

import useTheme from '../../hooks/useTheme';
import useLanguage from '../../hooks/useLanguage';

import TaskbarButton from './TaskbarButton';
import TaskbarClock from './TaskbarClock';

export default function TaskbarSystemControls({
  onResetLayout
}) {
  const { t } = useTranslation('taskbar');

  const { theme, toggleTheme } = useTheme();

  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="taskbar__system-controls">

      <TaskbarButton
        icon={RotateCcw}
        label={t('controls.resetLayout')}
        onClick={onResetLayout}
      />

      <TaskbarButton
        icon={theme === 'dark' ? Sun : Moon}
        label={t(
          theme === 'dark'
            ? 'controls.switchToLight'
            : 'controls.switchToDark'
        )}
        onClick={toggleTheme}
      />

      <TaskbarButton
        label={t(
          language === 'en'
            ? 'controls.switchToFrench'
            : 'controls.switchToEnglish'
        )}
        onClick={toggleLanguage}
      >
        <span className="taskbar__language">
          {language.toUpperCase()}
        </span>
      </TaskbarButton>

      <div className="taskbar__separator" />

      <TaskbarClock />

    </div>
  );
}