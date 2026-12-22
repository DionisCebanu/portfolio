import { useState, useRef, useCallback } from 'react';

import Desktop from './core/desktop/Desktop';
import DesktopIcons from './core/desktop/DesktopIcons';
import Taskbar from './core/taskbar/Taskbar';
import StartMenu from './core/start-menu/StartMenu';
import WindowManager from './core/window/WindowManager';

import useWindows from './hooks/useWindows';

import useApplicationDeepLink
  from './hooks/useApplicationDeepLink';

function App() {
  const desktopIconsRef = useRef(null);

  const [isStartMenuOpen, setIsStartMenuOpen] =
    useState(false);

  const { openWindow } = useWindows();

  useApplicationDeepLink();

  const handleOpenApp = (appId) => {
    openWindow(appId);
  };

  const handleStartClick = () => {
    setIsStartMenuOpen((previous) => !previous);
  };

  const handleCloseStartMenu = useCallback(() => {
    setIsStartMenuOpen(false);

    document
      .getElementById('dionisus-start-button')
      ?.focus();
  }, []);

  const handleResetLayout = () => {
    desktopIconsRef.current?.resetLayout();
  };

  return (
    <Desktop
      taskbar={
        <Taskbar
          onStartClick={handleStartClick}
          onResetLayout={handleResetLayout}
          isStartMenuOpen={isStartMenuOpen}
        />
      }
    >
      <DesktopIcons
        ref={desktopIconsRef}
        onOpenApp={handleOpenApp}
      />

      <WindowManager
        applicationProps={{
          settings: {
            onResetLayout: handleResetLayout,
          },
        }}
      />

      {isStartMenuOpen && (
        <StartMenu
          onOpenApp={handleOpenApp}
          onClose={handleCloseStartMenu}
        />
      )}
    </Desktop>
  );
}

export default App;