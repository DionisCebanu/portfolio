import { useContext } from 'react';

import WindowContext from '../context/WindowContext';

function useWindows() {
  const context = useContext(WindowContext);

  if (!context) {
    throw new Error(
      'useWindows must be used within a WindowProvider'
    );
  }

  return context;
}

export default useWindows;