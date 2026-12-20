import { useState, useCallback } from 'react';

import WindowContext from './WindowContext';
import { getAppById } from '../core/appRegistry';

import {
  bringWindowToFront,
  removeWindow
} from '../core/window/windowUtils';

function WindowProvider({ children }) {
  const [windows, setWindows] = useState([]);

  const activeWindowId = windows.find(
    (window) => window.layer === windows.length - 1
  )?.id ?? null;

  const openWindow = useCallback((appId) => {
    const application = getAppById(appId);

    if (!application) {
      console.warn('Application not found:', appId);
      return;
    }

    setWindows((previousWindows) => {
      const alreadyOpen = previousWindows.some(
        (window) => window.id === appId
      );

      if (alreadyOpen) {
        return bringWindowToFront(
          previousWindows,
          appId
        );
      }

    const offset = Math.min(
        previousWindows.length,
        4
    ) * 24;

    const newWindow = {
        id: appId,
        layer: previousWindows.length,
        position: {
            x: 32 + offset,
            y: 32 + offset,
        },
    };

      return [...previousWindows, newWindow];
    });
  }, []);

  const focusWindow = useCallback((appId) => {
    setWindows((previousWindows) =>
      bringWindowToFront(previousWindows, appId)
    );
  }, []);

  const moveWindow = useCallback((appId, position) => {
  if (
    !Number.isFinite(position?.x) ||
    !Number.isFinite(position?.y)
  ) {
    return;
  }

  setWindows((previousWindows) =>
        previousWindows.map((window) => {
        if (window.id !== appId) {
            return window;
        }

        if (
            window.position.x === position.x &&
            window.position.y === position.y
        ) {
            return window;
        }

        return {
            ...window,
            position: {
            x: position.x,
            y: position.y,
            },
        };
        })
    );
    }, []);

  const closeWindow = useCallback((appId) => {
    setWindows((previousWindows) =>
      removeWindow(previousWindows, appId)
    );
  }, []);

  return (
    <WindowContext.Provider
      value={{
        windows,
        activeWindowId,
        openWindow,
        focusWindow,
        closeWindow,
        moveWindow,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export default WindowProvider;