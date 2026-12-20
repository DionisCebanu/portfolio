import { useState, useCallback } from 'react';

import WindowContext from './WindowContext';
import { getAppById } from '../core/appRegistry';

import {
  activateWindow,
  removeWindow
} from '../core/window/windowUtils';

function WindowProvider({ children }) {
  const [windows, setWindows] = useState([]);

  const activeWindowId = windows
    .filter((window) => !window.isMinimized)
    .reduce((activeWindow, window) => {
        if (
        !activeWindow ||
        window.layer > activeWindow.layer
        ) {
        return window;
        }

        return activeWindow;
  }, null)?.id ?? null;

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
        return activateWindow(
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
        isMinimized: false,
        isMaximized: false,
    };

      return [...previousWindows, newWindow];
    });
  }, []);

  const focusWindow = useCallback((appId) => {
        setWindows((previousWindows) =>
            activateWindow(previousWindows, appId)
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
           if (
                window.id !== appId ||
                window.isMaximized ||
                window.isMinimized
            ) {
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

const minimizeWindow = useCallback((appId) => {
    setWindows((previousWindows) =>
        previousWindows.map((window) => {
        if (window.id !== appId) {
            return window;
        }

        return {
            ...window,
            isMinimized: true,
        };
        })
    );
}, []);

const toggleMaximizeWindow = useCallback((appId) => {
    setWindows((previousWindows) => {
        const targetWindow = previousWindows.find(
        (window) => window.id === appId
        );

        if (!targetWindow) {
        return previousWindows;
        }

        const updatedWindows = previousWindows.map(
        (window) => {
            if (window.id !== appId) {
            return window;
            }

            return {
            ...window,
            isMaximized: !window.isMaximized,
            };
        }
        );

        return activateWindow(
        updatedWindows,
        appId
        );
    });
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
        minimizeWindow,
        toggleMaximizeWindow
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export default WindowProvider;