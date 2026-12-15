export default function DesktopIcon({
  icon: Icon,
  label,
  onClick
}) {
  return (
    <button
      type="button"
      className="desktop-icon"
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