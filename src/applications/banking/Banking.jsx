import { useTranslation } from 'react-i18next';

import {
  Landmark,
  BriefcaseBusiness,
  GraduationCap,
  ExternalLink,
} from 'lucide-react';

import {
  BANKING_AREAS,
  BANKING_PROJECTS,
} from './bankingData';

import {
  PROJECT_REGISTRY
} from '../projects/projectRegistry';

function Banking() {
  const { t } = useTranslation('banking');

  const { t: tProjects } = useTranslation('projects');

  return (
    <div className="banking-app">

      {/* Professional profile */}

      <div className="banking-app__profile">

        <div className="banking-app__profile-icon">
          <Landmark size={40} aria-hidden="true" />
        </div>

        <div className="banking-app__identity">

          <h3 className="banking-app__title">
            {t('profile.title')}
          </h3>

          <p className="banking-app__subtitle">
            {t('profile.subtitle')}
          </p>

        </div>
      </div>

      <p className="banking-app__description">
        {t('profile.description')}
      </p>

      {/* Professional experience */}

      <section className="banking-app__section">

        <h3 className="banking-app__section-title">
          {t('experience.title')}
        </h3>

        <article className="banking-app__record">

          <div className="banking-app__record-icon">
            <BriefcaseBusiness
              size={24}
              aria-hidden="true"
            />
          </div>

          <div className="banking-app__record-content">

            <h4>{t('experience.company')}</h4>

            <p>{t('experience.position')}</p>

            <span className="banking-app__record-meta">
              {t('experience.period')}
            </span>

            <p className="banking-app__record-description">
              {t('experience.description')}
            </p>

          </div>
        </article>
      </section>

      {/* Areas of experience */}

      <section className="banking-app__section">

        <h3 className="banking-app__section-title">
          {t('areas.title')}
        </h3>

        <div className="banking-app__grid">

          {BANKING_AREAS.map((area) => {
            const Icon = area.icon;

            return (
              <article
                key={area.id}
                className="banking-app__card"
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

      {/* Financial education */}

      <section className="banking-app__section">

        <h3 className="banking-app__section-title">
          {t('education.title')}
        </h3>

        <article className="banking-app__record">

          <div className="banking-app__record-icon">
            <GraduationCap
              size={24}
              aria-hidden="true"
            />
          </div>

          <div className="banking-app__record-content">

            <h4>{t('education.institution')}</h4>

            <p>{t('education.program')}</p>

            <span className="banking-app__record-meta">
              {t('education.status')}
            </span>

            <p className="banking-app__record-description">
              {t('education.description')}
            </p>

          </div>
        </article>
      </section>

      {/* Financial technology projects */}

      <section className="banking-app__section">

        <h3 className="banking-app__section-title">
          {t('projects.title')}
        </h3>

        <div className="banking-app__projects">

          {BANKING_PROJECTS.map((item) => {

            const project = PROJECT_REGISTRY.find(
              (project) => project.id === item.id
            );

            if (!project) {
              return null;
            }

            const Icon = item.icon;

            return (
              <article
                key={project.id}
                className="banking-app__card"
              >
                <Icon
                  size={28}
                  aria-hidden="true"
                />

                <h4>{project.name}</h4>

                <p>
                  {tProjects(
                    `items.${project.id}.description`
                  )}
                </p>

                <a
                  className="banking-app__project-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('projects.visitProject')} — ${project.name}. ${t('projects.opensNewTab')}`}
                >
                  {t('projects.visitProject')}

                  <ExternalLink
                    size={14}
                    aria-hidden="true"
                  />
                </a>

              </article>
            );
          })}

        </div>

        <p className="banking-app__disclaimer">
          {t('projects.disclaimer')}
        </p>

      </section>
    </div>
  );
}

export default Banking;