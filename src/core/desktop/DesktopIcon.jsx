export default function DesktopIcon({
  icon: Icon,
  label,
  position,
  onClick
}) {
  return (
    <button
      type="button"
      className="desktop-icon"
      style={{
        left: position.x,
        top: position.y
      }}
      onClick={onClick}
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