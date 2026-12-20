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

export const MIN_WINDOW_WIDTH = 320;
export const MIN_WINDOW_HEIGHT = 180;

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

export function calculateResizeBounds(
  startBounds,
  direction,
  deltaX,
  deltaY,
  containerSize
) {
  const { width, height } = containerSize;

  const minWidth = Math.min(
    MIN_WINDOW_WIDTH,
    width
  );

  const minHeight = Math.min(
    MIN_WINDOW_HEIGHT,
    height
  );

  let left = clamp(
    startBounds.x,
    0,
    width - minWidth
  );

  let top = clamp(
    startBounds.y,
    0,
    height - minHeight
  );

  let right = clamp(
    startBounds.x + startBounds.width,
    left + minWidth,
    width
  );

  let bottom = clamp(
    startBounds.y + startBounds.height,
    top + minHeight,
    height
  );

  if (direction.includes('e')) {
    right = clamp(
      right + deltaX,
      left + minWidth,
      width
    );
  }

  if (direction.includes('w')) {
    left = clamp(
      left + deltaX,
      0,
      right - minWidth
    );
  }

  if (direction.includes('s')) {
    bottom = clamp(
      bottom + deltaY,
      top + minHeight,
      height
    );
  }

  if (direction.includes('n')) {
    top = clamp(
      top + deltaY,
      0,
      bottom - minHeight
    );
  }

  return {
    x: left,
    y: top,
    width: right - left,
    height: bottom - top,
  };
}