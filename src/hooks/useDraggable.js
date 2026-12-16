import { useRef, useState } from 'react';

const DRAG_THRESHOLD = 5;

export default function useDraggable({
  position,
  onPositionChange,
  onDragEnd,
  onClick
}) {
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (event) => {
    if (event.button !== 0 || !event.isPrimary) {
      return;
    }

    suppressClickRef.current = false;

    const element = event.currentTarget;

    // Dragging is disabled in the mobile grid.
    if (window.getComputedStyle(element).position !== 'absolute') {
      return;
    }

    const container = element.offsetParent;

    if (!container) {
      return;
    }

    dragRef.current = {
      pointerId: event.pointerId,

      startPointerX: event.clientX,
      startPointerY: event.clientY,

      startX: position.x,
      startY: position.y,

      container,

      lastPosition: { ...position },

      hasMoved: false
    };

    element.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - drag.startPointerX;
    const deltaY = event.clientY - drag.startPointerY;

    const distance = Math.hypot(deltaX, deltaY);

    if (!drag.hasMoved && distance < DRAG_THRESHOLD) {
      return;
    }

    if (!drag.hasMoved) {
      drag.hasMoved = true;
      setIsDragging(true);
    }

    const element = event.currentTarget;

    const maxX = Math.max(
      0,
      drag.container.clientWidth - element.offsetWidth
    );

    const maxY = Math.max(
      0,
      drag.container.clientHeight - element.offsetHeight
    );

    const newX = Math.max(
      0,
      Math.min(drag.startX + deltaX, maxX)
    );

    const newY = Math.max(
      0,
      Math.min(drag.startY + deltaY, maxY)
    );

    const newPosition = {
      x: Math.round(newX),
      y: Math.round(newY)
    };

    drag.lastPosition = newPosition;

    onPositionChange(newPosition);
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    suppressClickRef.current =
      drag.hasMoved || event.type !== 'pointerup';

    dragRef.current = null;

    setIsDragging(false);

    if (drag.hasMoved) {
      if (event.type === 'pointerup') {
        onDragEnd?.(drag.lastPosition);
      } else {
        onDragEnd?.(null);
      }
    }

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }
  };

  const handleClick = (event) => {
    // Suppress pointer-generated clicks after dragging.
    // Keyboard-generated clicks must remain available.
    if (suppressClickRef.current && event.detail !== 0) {
      suppressClickRef.current = false;
      return;
    }

    suppressClickRef.current = false;

    onClick?.(event);
  };

  return {
    isDragging,

    dragHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onLostPointerCapture: handlePointerEnd,
      onClick: handleClick
    }
  };
}