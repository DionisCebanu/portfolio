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

      const newWindow = {
        id: appId,
        layer: previousWindows.length,
      };

      return [...previousWindows, newWindow];
    });
  }, []);

  const focusWindow = useCallback((appId) => {
    setWindows((previousWindows) =>
      bringWindowToFront(previousWindows, appId)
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
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export default WindowProvider;