import useDraggable from '../../hooks/useDraggable';

export default function DesktopIcon({
  icon: Icon,
  label,
  position,
  onPositionChange,
  onDragEnd,
  onClick
}) {
  const { isDragging, dragHandlers } = useDraggable({
    position,
    onPositionChange,
    onDragEnd,
    onClick
  });

  return (
    <button
      type="button"
      className={`desktop-icon ${
        isDragging ? 'desktop-icon--dragging' : ''
      }`}
      style={{
        left: position.x,
        top: position.y
      }}
      {...dragHandlers}
    >
      <Icon
        className="desktop-icon__image"
        strokeWidth={1.5}
        aria-hidden="true"
      />

      <span className="desktop-icon__label">
        {label}
      </span>
    </button>
  );
}