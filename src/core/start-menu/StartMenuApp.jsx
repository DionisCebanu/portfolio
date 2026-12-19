export default function StartMenuApp({
  icon: Icon,
  label,
  onClick
}) {
  return (
    <button
      type="button"
      className="start-menu-app"
      title={label}
      onClick={onClick}
    >
      <Icon
        className="start-menu-app__icon"
        strokeWidth={1.5}
        aria-hidden="true"
      />

      <span className="start-menu-app__label">
        {label}
      </span>
    </button>
  );
}