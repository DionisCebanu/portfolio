import {
  useState,
  useRef,
  useCallback
} from 'react';

import Desktop from './core/desktop/Desktop';
import DesktopIcons from './core/desktop/DesktopIcons';
import Taskbar from './core/taskbar/Taskbar';
import StartMenu from './core/start-menu/StartMenu';

function App() {
  const desktopIconsRef = useRef(null);

  const [isStartMenuOpen, setIsStartMenuOpen] =
    useState(false);

  const handleOpenApp = (appId) => {
    console.log('Opening application:', appId);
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