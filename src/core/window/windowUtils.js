export function bringWindowToFront(windows, appId) {
  const targetWindow = windows.find(
    (window) => window.id === appId
  );

  if (!targetWindow) {
    return windows;
  }

  const highestLayer = windows.length - 1;

  if (targetWindow.layer === highestLayer) {
    return windows;
  }

  return windows.map((window) => {
    if (window.id === appId) {
      return {
        ...window,
        layer: highestLayer,
      };
    }

    if (window.layer > targetWindow.layer) {
      return {
        ...window,
        layer: window.layer - 1,
      };
    }

    return window;
  });
}

export function removeWindow(windows, appId) {
  const targetWindow = windows.find(
    (window) => window.id === appId
  );

  if (!targetWindow) {
    return windows;
  }

  return windows
    .filter((window) => window.id !== appId)
    .map((window) => {
      if (window.layer > targetWindow.layer) {
        return {
          ...window,
          layer: window.layer - 1,
        };
      }

      return window;
    });
}

/* function that validates window coordinates */
export function clampWindowPosition(
  position,
  containerSize,
  windowSize
) {
  const maxX = Math.max(
    0,
    containerSize.width - windowSize.width
  );

  const maxY = Math.max(
    0,
    containerSize.height - windowSize.height
  );

  return {
    x: Math.max(0, Math.min(position.x, maxX)),
    y: Math.max(0, Math.min(position.y, maxY)),
  };
}


export function activateWindow(windows, appId) {
  const targetWindow = windows.find(
    (window) => window.id === appId
  );

  if (!targetWindow) {
    return windows;
  }

  const updatedWindows = targetWindow.isMinimized
    ? windows.map((window) =>
        window.id === appId
          ? {
              ...window,
              isMinimized: false,
            }
          : window
      )
    : windows;

  return bringWindowToFront(
    updatedWindows,
    appId
  );
}