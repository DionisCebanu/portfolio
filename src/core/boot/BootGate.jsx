import {
  useState,
  useEffect,
  useCallback,
} from 'react';

import BootScreen from './BootScreen';

const BOOT_SESSION_KEY =
  'dionisus.session.bootCompleted';

const BOOT_DURATION = 1400;

function hasCompletedBoot() {
  try {
    return sessionStorage.getItem(
      BOOT_SESSION_KEY
    ) === 'true';
  } catch {
    return false;
  }
}

function BootGate({ children }) {
  const [isBooting, setIsBooting] = useState(
    () => !hasCompletedBoot()
  );

  const completeBoot = useCallback(() => {
    try {
      sessionStorage.setItem(
        BOOT_SESSION_KEY,
        'true'
      );
    } catch {
      // Continue even if browser storage is unavailable.
    }

    setIsBooting(false);
  }, []);

  useEffect(() => {
    if (!isBooting) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      completeBoot();
      return;
    }

    const timer = window.setTimeout(
      completeBoot,
      BOOT_DURATION
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [isBooting, completeBoot]);

  if (isBooting) {
    return (
      <BootScreen
        duration={BOOT_DURATION}
        onSkip={completeBoot}
      />
    );
  }

  return children;
}

export default BootGate;