import { useTranslation } from 'react-i18next';

export default function Desktop({
  children,
  taskbar
}) {
  const { t } = useTranslation('desktop');

  return (
    <main
      className="desktop"
      aria-label={t('name')}
    >
      <div className="desktop__branding">
        <h1 className="desktop__title">
          Dionisus
        </h1>

        <p className="desktop__tagline">
          {t('tagline')}
        </p>
      </div>

      <div className="desktop__workspace">
        {children}
      </div>

      {taskbar}
    </main>
  );
}