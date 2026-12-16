import useClock from '../../hooks/useClock';
import useLanguage from '../../hooks/useLanguage';

export default function TaskbarClock() {
  const now = useClock();
  const { language } = useLanguage();

  const locale = language === 'fr'
    ? 'fr-CA'
    : 'en-CA';

  const time = now.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  });

  const date = now.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const fullDate = now.toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <time
      className="taskbar-clock"
      dateTime={now.toISOString()}
      title={fullDate}
    >
      <span className="taskbar-clock__time">
        {time}
      </span>

      <span className="taskbar-clock__date">
        {date}
      </span>
    </time>
  );
}