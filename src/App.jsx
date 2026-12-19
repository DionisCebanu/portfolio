import {
  useState,
  useRef,
  useCallback,
  useEffect
} from 'react';

import Desktop from './core/desktop/Desktop';
import DesktopIcons from './core/desktop/DesktopIcons';
import Taskbar from './core/taskbar/Taskbar';
import StartMenu from './core/start-menu/StartMenu';

import useWindows from './hooks/useWindows';

function App() {
  const desktopIconsRef = useRef(null);

  const { openWindow, windows } = useWindows();

  const [isStartMenuOpen, setIsStartMenuOpen] =
    useState(false);

  const handleOpenApp = (appId) => {
    openWindow(appId);
  };

  const handleStartClick = () => {
    setIsStartMenuOpen(previous => !previous);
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

  useEffect(() => { 
    console.log('[WINDOWS]:', windows);
  }, [windows]);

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