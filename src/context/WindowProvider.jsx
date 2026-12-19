import { useState, useCallback } from 'react';

import WindowContext from './WindowContext';
import { getAppById } from '../core/appRegistry';

function WindowProvider({ children }) {
  const [windows, setWindows] = useState([]);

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
        return previousWindows;
      }

      const newWindow = {
        id: appId,
      };

      return [...previousWindows, newWindow];
    });
  }, []);

  const closeWindow = useCallback((appId) => {
    setWindows((previousWindows) =>
        previousWindows.filter(
        (window) => window.id !== appId
        )
    );
    }, []);

  return (
    <WindowContext.Provider
      value={{
        windows,
        openWindow,
        closeWindow
      }}
    >     
      {children}
    </WindowContext.Provider>
  );
}

export default WindowProvider;