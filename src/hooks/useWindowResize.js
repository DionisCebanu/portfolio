import { useRef, useEffect } from 'react';

import {
  calculateResizeBounds
} from '../core/window/windowUtils';

function useWindowResize({
  windowRef,
  windowId,
  onResize,
  enabled = true
}) {
  const resizeRef = useRef(null);

  const handlePointerDown = (event) => {
    if (
      !enabled ||
      event.button !== 0 ||
      !event.isPrimary
    ) {
      return;
    }

    const element = windowRef.current;

    if (!element || !element.offsetParent) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    resizeRef.current = {
      pointerId: event.pointerId,

      direction:
        event.currentTarget.dataset.direction,

      startMouseX: event.clientX,
      startMouseY: event.clientY,

      bounds: {
        x: element.offsetLeft,
        y: element.offsetTop,
        width: element.offsetWidth,
        height: element.offsetHeight,
      },
    };

    event.currentTarget.setPointerCapture(
      event.pointerId
    );
  };

  const handlePointerMove = (event) => {
    const resize = resizeRef.current;
    const element = windowRef.current;
    const container = element?.offsetParent;

    if (
      !enabled ||
      !resize ||
      !container ||
      resize.pointerId !== event.pointerId
    ) {
      return;
    }

    const deltaX =
      event.clientX - resize.startMouseX;

    const deltaY =
      event.clientY - resize.startMouseY;

    const bounds = calculateResizeBounds(
      resize.bounds,
      resize.direction,
      deltaX,
      deltaY,
      {
        width: container.clientWidth,
        height: container.clientHeight,
      }
    );

    onResize(windowId, bounds);
  };

  const handlePointerEnd = (event) => {
    if (
      resizeRef.current?.pointerId ===
      event.pointerId
    ) {
      resizeRef.current = null;
    }
  };

  useEffect(() => {
    if (!enabled) {
      resizeRef.current = null;
    }
  }, [enabled]);

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
    onLostPointerCapture: handlePointerEnd,
  };
}

export default useWindowResize;