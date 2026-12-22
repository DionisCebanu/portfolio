import { useEffect } from 'react';

import useWindows from './useWindows';

const APPLICATION_DEEP_LINKS = {
  '#certifications': 'certificates',
  '#ai-solutions': 'ai-solutions',
};

function useApplicationDeepLink() {
  const { openWindow } = useWindows();

  useEffect(() => {
    const handleDeepLink = () => {
      const hash = window.location.hash.toLowerCase();

      if (
        !Object.hasOwn(APPLICATION_DEEP_LINKS, hash)
      ) {
        return;
      }

      const appId = APPLICATION_DEEP_LINKS[hash];

      openWindow(appId);
    };

    // Handle the URL when Dionisus initializes

    handleDeepLink();

    // Handle URL hash changes while Dionisus is running

    window.addEventListener(
      'hashchange',
      handleDeepLink
    );

    return () => {
      window.removeEventListener(
        'hashchange',
        handleDeepLink
      );
    };
  }, [openWindow]);
}

export default useApplicationDeepLink;