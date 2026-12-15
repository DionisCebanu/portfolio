import { useTranslation } from 'react-i18next';

import DesktopIcon from './DesktopIcon';
import { APP_REGISTRY } from '../appRegistry';

export default function DesktopIcons({ onOpenApp }) {
  const { t } = useTranslation('desktop');

  return (
    <div className="desktop__icons">
      {APP_REGISTRY.map(app => (
        <DesktopIcon
          key={app.id}
          icon={app.icon}
          label={t(app.labelKey)}
          onClick={() => onOpenApp(app.id)}
        />
      ))}
    </div>
  );
}