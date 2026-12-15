import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import DesktopIcon from './DesktopIcon';
import { APP_REGISTRY } from '../appRegistry';

function getInitialPositions() {
  return Object.fromEntries(
    APP_REGISTRY.map(app => [
      app.id,
      { ...app.defaultPosition }
    ])
  );
}

export default function DesktopIcons({ onOpenApp }) {
  const { t } = useTranslation('desktop');

  const [positions] = useState(getInitialPositions);

  return (
    <div className="desktop__icons">
      {APP_REGISTRY.map(app => (
        <DesktopIcon
          key={app.id}
          icon={app.icon}
          label={t(app.labelKey)}
          position={positions[app.id]}
          onClick={() => onOpenApp(app.id)}
        />
      ))}
    </div>
  );
}