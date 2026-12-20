import { useRef, useLayoutEffect } from 'react';

import {
  clampWindowPosition
} from '../core/window/windowUtils';

function useWindowDrag({
  windowRef,
  windowId,
  onMove,
  enabled = true
}) {
  const dragRef = useRef(null);

  const getValidPosition = (element, position) => {
    const container = element.offsetParent;

    if (!container) {
      return position;
    }

    return clampWindowPosition(
      position,
      {
        width: container.clientWidth,
        height: container.clientHeight,
      },
      {
        width: element.offsetWidth,
        height: element.offsetHeight,
      }
    );
  };

  const handlePointerDown = (event) => {
    if (!enabled) {
        return;
    }

    if (
      event.button !== 0 ||
      !event.isPrimary ||
      event.target.closest('button')
    ) {
      return;
    }

    const element = windowRef.current;

    if (!element) {
      return;
    }

    dragRef.current = {
      pointerId: event.pointerId,
      startMouseX: event.clientX,
      startMouseY: event.clientY,
      startWindowX: element.offsetLeft,
      startWindowY: element.offsetTop,
    };

    event.currentTarget.setPointerCapture(
      event.pointerId
    );
  };

  const handlePointerMove = (event) => {
    if (!enabled) {
        return;
    }
    const drag = dragRef.current;
    const element = windowRef.current;

    if (
      !drag ||
      !element ||
      drag.pointerId !== event.pointerId
    ) {
      return;
    }

    const deltaX =
      event.clientX - drag.startMouseX;

    const deltaY =
      event.clientY - drag.startMouseY;

    const position = {
      x: drag.startWindowX + deltaX,
      y: drag.startWindowY + deltaY,
    };

    const validPosition = getValidPosition(
      element,
      position
    );

    onMove(windowId, validPosition);
  };

  const handlePointerEnd = (event) => {
    if (
      dragRef.current?.pointerId === event.pointerId
    ) {
      dragRef.current = null;
    }
  };

  useLayoutEffect(() => {
    if (!enabled) {
        dragRef.current = null;
        return;
    }
    const element = windowRef.current;
    const container = element?.offsetParent;

    if (!element || !container) {
      return;
    }

    const validatePosition = () => {
      const position = {
        x: element.offsetLeft,
        y: element.offsetTop,
      };

      const validPosition = clampWindowPosition(
        position,
        {
          width: container.clientWidth,
          height: container.clientHeight,
        },
        {
          width: element.offsetWidth,
          height: element.offsetHeight,
        }
      );

      if (
        position.x !== validPosition.x ||
        position.y !== validPosition.y
      ) {
        onMove(windowId, validPosition);
      }
    };

    validatePosition();

    const observer = new ResizeObserver(
      validatePosition
    );

    observer.observe(container);
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [windowRef, windowId, onMove, enabled]);

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
    onLostPointerCapture: handlePointerEnd,
  };
}

export default useWindowDrag;