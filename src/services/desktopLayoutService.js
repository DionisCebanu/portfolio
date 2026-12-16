import { APP_REGISTRY } from '../core/appRegistry';

export const DESKTOP_LAYOUT_STORAGE_KEY =
  'dionisus-desktop-layout';

export function getDefaultPositions() {
  return Object.fromEntries(
    APP_REGISTRY.map(app => [
      app.id,
      { ...app.defaultPosition }
    ])
  );
}

function isValidPosition(position) {
  return (
    position !== null &&
    typeof position === 'object' &&
    Number.isFinite(position.x) &&
    Number.isFinite(position.y) &&
    position.x >= 0 &&
    position.y >= 0
  );
}

export function loadDesktopLayout() {
  const defaultPositions = getDefaultPositions();

  try {
    const savedLayout = localStorage.getItem(
      DESKTOP_LAYOUT_STORAGE_KEY
    );

    if (!savedLayout) {
      return defaultPositions;
    }

    const parsedLayout = JSON.parse(savedLayout);

    if (
      !parsedLayout ||
      typeof parsedLayout !== 'object' ||
      Array.isArray(parsedLayout)
    ) {
      return defaultPositions;
    }

    return Object.fromEntries(
      APP_REGISTRY.map(app => {
        const savedPosition = parsedLayout[app.id];

        return [
          app.id,
          isValidPosition(savedPosition)
            ? {
                x: savedPosition.x,
                y: savedPosition.y
              }
            : defaultPositions[app.id]
        ];
      })
    );
  } catch (error) {
    console.warn('Unable to load desktop layout:', error);

    return defaultPositions;
  }
}

export function saveDesktopLayout(positions) {
  try {
    localStorage.setItem(
      DESKTOP_LAYOUT_STORAGE_KEY,
      JSON.stringify(positions)
    );
  } catch (error) {
    console.warn('Unable to save desktop layout:', error);
  }
}