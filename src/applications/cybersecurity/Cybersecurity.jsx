import { useTranslation } from 'react-i18next';

import {
  ShieldCheck,
  GraduationCap,
  Award,
  ArrowRight,
} from 'lucide-react';

import useWindows from '../../hooks/useWindows';

import {
  CYBERSECURITY_AREAS,
  CYBERSECURITY_LABS,
} from './cybersecurityData';

function Cybersecurity() {
  const { t } = useTranslation('cybersecurity');

  const { openWindow } = useWindows();

  return (
    <div className="cybersecurity-app">

      {/* Cybersecurity profile */}

      <div className="cybersecurity-app__profile">

        <div className="cybersecurity-app__profile-icon">
          <ShieldCheck
            size={40}
            aria-hidden="true"
          />
        </div>

        <div className="cybersecurity-app__identity">

          <h3 className="cybersecurity-app__title">
            {t('profile.title')}
          </h3>

          <p className="cybersecurity-app__subtitle">
            {t('profile.subtitle')}
          </p>

        </div>
      </div>

      <p className="cybersecurity-app__description">
        {t('profile.description')}
      </p>

      {/* Academic background */}

      <div className="cybersecurity-app__education">

        <div className="cybersecurity-app__education-icon">
          <GraduationCap
            size={28}
            aria-hidden="true"
          />
        </div>

        <div className="cybersecurity-app__education-content">

          <h4>
            {t('education.institution')}
          </h4>

          <p>
            {t('education.program')}
          </p>

          <span className="cybersecurity-app__status">
            {t('education.status')}
          </span>

        </div>
      </div>

      {/* Technical knowledge */}

      <section className="cybersecurity-app__section">

        <h3 className="cybersecurity-app__section-title">
          {t('areas.title')}
        </h3>

        <div className="cybersecurity-app__areas">

          {CYBERSECURITY_AREAS.map((area) => {
            const Icon = area.icon;

            return (
              <article
                key={area.id}
                className="cybersecurity-app__area"
              >
                <Icon
                  size={26}
                  aria-hidden="true"
                />

                <h4>
                  {t(`areas.${area.id}.title`)}
                </h4>

                <p>
                  {t(`areas.${area.id}.description`)}
                </p>

              </article>
            );
          })}

        </div>
      </section>

      {/* Practical laboratories */}

      <section className="cybersecurity-app__section">

        <h3 className="cybersecurity-app__section-title">
          {t('labs.title')}
        </h3>

        <div className="cybersecurity-app__labs">

          {CYBERSECURITY_LABS.map((lab) => {
            const Icon = lab.icon;

            return (
              <article
                key={lab.id}
                className="cybersecurity-app__lab"
              >
                <div className="cybersecurity-app__lab-header">

                  <Icon
                    size={22}
                    aria-hidden="true"
                  />

                  <h4>
                    {t(`labs.${lab.id}.title`)}
                  </h4>

                </div>

                <p className="cybersecurity-app__lab-description">
                  {t(`labs.${lab.id}.description`)}
                </p>

                <ul className="cybersecurity-app__technologies">

                  {lab.technologies.map((technology) => (
                    <li key={technology}>
                      {technology}
                    </li>
                  ))}

                </ul>

              </article>
            );
          })}

        </div>
      </section>

      {/* Certificates navigation */}

      <button
        type="button"
        className="cybersecurity-app__certifications"
        onClick={() => openWindow('certificates')}
      >
        <Award size={24} aria-hidden="true" />

        <span className="cybersecurity-app__certifications-content">

          <span className="cybersecurity-app__certifications-title">
            {t('certifications.title')}
          </span>

          <span className="cybersecurity-app__certifications-description">
            {t('certifications.description')}
          </span>

        </span>

        <ArrowRight size={18} aria-hidden="true" />
      </button>

    </div>
  );
}

export default Cybersecurity;