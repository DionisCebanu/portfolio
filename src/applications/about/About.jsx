import { useTranslation } from 'react-i18next';

import {
  UserRound,
  MapPin,
  Code2,
  ShieldCheck,
  Landmark,
  BriefcaseBusiness,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

import useWindows from '../../hooks/useWindows';

const EXPERTISE_AREAS = [
  {
    id: 'projects',
    key: 'development',
    icon: Code2,
  },
  {
    id: 'cybersecurity',
    key: 'cybersecurity',
    icon: ShieldCheck,
  },
  {
    id: 'banking',
    key: 'banking',
    icon: Landmark,
  },
];

const PROFESSIONAL_BACKGROUND = [
  {
    id: 'td',
    icon: BriefcaseBusiness,
  },
  {
    id: 'mcgill',
    icon: GraduationCap,
    showStatus: true,
  },
  {
    id: 'maisonneuve',
    icon: GraduationCap,
  },
];

function About() {
  const { t } = useTranslation('about');
  const { openWindow } = useWindows();

  return (
    <div className="about-app">

      {/* Professional profile */}

      <div className="about-app__profile">

        <div className="about-app__avatar">
          <UserRound size={40} aria-hidden="true" />
        </div>

        <div className="about-app__identity">

          <h3 className="about-app__name">
            {t('profile.name')}
          </h3>

          <p className="about-app__title">
            {t('profile.title')}
          </p>

          <div className="about-app__location">
            <MapPin size={14} aria-hidden="true" />

            <span>
              {t('profile.location')}
            </span>
          </div>

        </div>
      </div>

      <p className="about-app__description">
        {t('profile.description')}
      </p>

      {/* Areas of focus */}

      <section className="about-app__section">

        <h3 className="about-app__section-title">
          {t('expertise.title')}
        </h3>

        <div className="about-app__expertise">

          {EXPERTISE_AREAS.map((area) => {
            const Icon = area.icon;

            return (
              <button
                key={area.id}
                type="button"
                className="about-app__expertise-card"
                onClick={() => openWindow(area.id)}
              >
                <Icon size={26} aria-hidden="true" />

                <span className="about-app__expertise-title">
                  {t(`expertise.${area.key}.title`)}
                </span>

                <span className="about-app__expertise-description">
                  {t(`expertise.${area.key}.description`)}
                </span>

                <ArrowRight
                  className="about-app__expertise-arrow"
                  size={16}
                  aria-hidden="true"
                />
              </button>
            );
          })}

        </div>
      </section>

      {/* Professional background */}

      <section className="about-app__section">

        <h3 className="about-app__section-title">
          {t('background.title')}
        </h3>

        <div className="about-app__background">

          {PROFESSIONAL_BACKGROUND.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="about-app__background-item"
              >
                <div className="about-app__background-icon">
                  <Icon size={20} aria-hidden="true" />
                </div>

                <div className="about-app__background-content">

                  <h4 className="about-app__background-name">
                    {t(`background.${item.id}.name`)}
                  </h4>

                  <p className="about-app__background-description">
                    {t(`background.${item.id}.description`)}
                  </p>

                  {item.showStatus && (
                    <span className="about-app__background-status">
                      {t(`background.${item.id}.status`)}
                    </span>
                  )}

                </div>
              </div>
            );
          })}

        </div>
      </section>

    </div>
  );
}

export default About;