import { useTranslation } from 'react-i18next';

function BootScreen({
  duration,
  onSkip,
}) {
  const { t } = useTranslation('common');

  return (
    <div
      className="boot-screen"
      style={{
        '--boot-duration': `${duration}ms`,
      }}
    >

      <div
        className="boot-screen__content"
        role="status"
      >

        <div
          className="boot-screen__logo"
          aria-hidden="true"
        >
          D
        </div>

        <h1 className="boot-screen__title">
          Dionisus
        </h1>

        <div
          className="boot-screen__progress"
          aria-hidden="true"
        >
          <div className="boot-screen__progress-bar" />
        </div>

        <p className="boot-screen__message">
          {t('boot.loading')}
        </p>

      </div>

      <button
        type="button"
        className="boot-screen__skip"
        onClick={onSkip}
      >
        {t('boot.skip')}
      </button>

    </div>
  );
}

export default BootScreen;