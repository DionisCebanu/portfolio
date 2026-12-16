import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef
} from 'react';

import { useTranslation } from 'react-i18next';

import DesktopIcon from './DesktopIcon';
import { APP_REGISTRY } from '../appRegistry';

import {
  getDefaultPositions,
  loadDesktopLayout,
  saveDesktopLayout
} from '../../services/desktopLayoutService';

import {
  findValidPosition,
  normalizeLayout
} from '../../utils/desktopPositionUtils';

function getDesktopGeometry(container) {
  const icon = container?.querySelector('.desktop-icon');

  if (!icon) {
    return null;
  }

  // Do not apply desktop coordinates in mobile grid mode.
  if (window.getComputedStyle(icon).position !== 'absolute') {
    return null;
  }

  return {
    width: container.clientWidth,
    height: container.clientHeight,
    iconWidth: icon.offsetWidth,
    iconHeight: icon.offsetHeight
  };
}

export default function DesktopIcons({ onOpenApp }) {
  const { t } = useTranslation('desktop');

  const containerRef = useRef(null);

  const [positions, setPositions] = useState(
    loadDesktopLayout
  );

  const [dragPreview, setDragPreview] = useState(null);

  // Persist committed positions only.
  useEffect(() => {
    saveDesktopLayout(positions);
  }, [positions]);

  // Validate saved positions on startup and resize.
  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const validateLayout = () => {
      const geometry = getDesktopGeometry(container);

      if (!geometry) {
        return;
      }

      setPositions(previousPositions => {
        const validated =
          normalizeLayout(previousPositions, geometry) ??
          normalizeLayout(getDefaultPositions(), geometry);

        if (!validated) {
          return previousPositions;
        }

        const unchanged = Object.keys(validated).every(
          appId =>
            validated[appId].x === previousPositions[appId]?.x &&
            validated[appId].y === previousPositions[appId]?.y
        );

        return unchanged
          ? previousPositions
          : validated;
      });
    };

    validateLayout();

    const observer = new ResizeObserver(validateLayout);

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const handlePositionChange = (appId, newPosition) => {
    setDragPreview({
      appId,
      position: newPosition
    });
  };

  const handleDragEnd = (appId, requestedPosition) => {
    setDragPreview(null);

    if (!requestedPosition) {
      return;
    }

    const geometry = getDesktopGeometry(
      containerRef.current
    );

    if (!geometry) {
      return;
    }

    setPositions(previousPositions => {
      const occupiedPositions = Object.entries(
        previousPositions
      )
        .filter(([id]) => id !== appId)
        .map(([, position]) => position);

      const validPosition = findValidPosition(
        requestedPosition,
        occupiedPositions,
        geometry
      );

      if (!validPosition) {
        return previousPositions;
      }

      return {
        ...previousPositions,
        [appId]: validPosition
      };
    });
  };

  const handleResetLayout = () => {
    const defaultPositions = getDefaultPositions();

    const geometry = getDesktopGeometry(
      containerRef.current
    );

    const validatedPositions = geometry
      ? normalizeLayout(defaultPositions, geometry)
      : defaultPositions;

    setDragPreview(null);

    if (validatedPositions) {
      setPositions(validatedPositions);
    }
  };

  return (
    <>
      <div
        className="desktop__icons"
        ref={containerRef}
      >
        {APP_REGISTRY.map(app => (
          <DesktopIcon
            key={app.id}
            icon={app.icon}
            label={t(app.labelKey)}
            position={
              dragPreview?.appId === app.id
                ? dragPreview.position
                : positions[app.id]
            }
            onPositionChange={newPosition =>
              handlePositionChange(app.id, newPosition)
            }
            onDragEnd={requestedPosition =>
              handleDragEnd(app.id, requestedPosition)
            }
            onClick={() => onOpenApp(app.id)}
          />
        ))}
      </div>

      <button
        type="button"
        className="desktop__reset-layout"
        onClick={handleResetLayout}
      >
        {t('layout.reset')}
      </button>
    </>
  );
}