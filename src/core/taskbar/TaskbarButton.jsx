export default function TaskbarButton({
  icon: Icon,
  label,
  onClick,
  active = false,
  children
}) {
  return (
    <button
      type="button"
      className={`taskbar-button ${
        active ? 'taskbar-button--active' : ''
      }`}
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      {Icon && (
        <Icon
          className="taskbar-button__icon"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  );
}