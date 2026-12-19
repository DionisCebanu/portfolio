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

import { useTranslation } from 'react-i18next';

import ApplicationWindow from './core/window/ApplicationWindow';
import { getAppById } from './core/appRegistry';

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

  const { t: tDesktop } = useTranslation('desktop');

  const previewApplication = windows.length > 0
    ? getAppById(windows[0].id)
    : null;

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

      {previewApplication && (
        <ApplicationWindow
          title={tDesktop(previewApplication.labelKey)}
          icon={previewApplication.icon}
          onClose={() => console.log('Close requested')}
        >
          <h2>{tDesktop(previewApplication.labelKey)}</h2>
        </ApplicationWindow>
      )}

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