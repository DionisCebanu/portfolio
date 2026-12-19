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