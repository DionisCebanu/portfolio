import { useRef } from 'react';

import Desktop from './core/desktop/Desktop';
import DesktopIcons from './core/desktop/DesktopIcons';
import Taskbar from './core/taskbar/Taskbar';

function App() {
  const desktopIconsRef = useRef(null);

  const handleOpenApp = (appId) => {
    console.log('Opening application:', appId);
  };

  const handleStartClick = () => {
    console.log('Start menu clicked');
  };

  const handleResetLayout = () => {
    console.log('[RESET] Taskbar button clicked');
    console.log('[RESET] Desktop reference:', desktopIconsRef.current);

    desktopIconsRef.current?.resetLayout();
  };

  return (
    <Desktop
      taskbar={
        <Taskbar
          onStartClick={handleStartClick}
          onResetLayout={handleResetLayout}
        />
      }
    >
      <DesktopIcons
        ref={desktopIconsRef}
        onOpenApp={handleOpenApp}
      />
    </Desktop>
  );
}

export default App;