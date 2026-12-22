import { useTranslation } from 'react-i18next';

import {
  Globe,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';

import useWindows from '../../hooks/useWindows';

import {
  WEBCRAFT_SERVICES,
  WEBCRAFT_PROJECT_IDS,
} from './webcraftData';

import {
  PROJECT_REGISTRY
} from '../projects/projectRegistry';

function Webcraft() {
  const { t } = useTranslation('webcraft');

  const { t: tProjects } = useTranslation('projects');

  const { openWindow } = useWindows();

  const webcraftProject = PROJECT_REGISTRY.find(
    (project) => project.id === 'webcraft'
  );

  const selectedProjects = WEBCRAFT_PROJECT_IDS
    .map((projectId) =>
      PROJECT_REGISTRY.find(
        (project) => project.id === projectId
      )
    )
    .filter(Boolean);

  return (
    <div className="webcraft-app">

      {/* Professional introduction */}

      <div className="webcraft-app__profile">

        <div className="webcraft-app__profile-icon">
          <Globe size={40} aria-hidden="true" />
        </div>

        <div className="webcraft-app__identity">

          <h3 className="webcraft-app__title">
            {t('profile.name')}
          </h3>

          <p className="webcraft-app__subtitle">
            {t('profile.title')}
          </p>

        </div>
      </div>

      <p className="webcraft-app__description">
        {t('profile.description')}
      </p>

      {/* Main website */}

      {webcraftProject && (
        <a
          className="webcraft-app__website-link"
          href={webcraftProject.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('visitWebsite')}. ${t('opensNewTab')}`}
        >
          {t('visitWebsite')}

          <ExternalLink
            size={16}
            aria-hidden="true"
          />
        </a>
      )}

      {/* Services */}

      <section className="webcraft-app__section">

        <h3 className="webcraft-app__section-title">
          {t('services.title')}
        </h3>

        <div className="webcraft-app__services">

          {WEBCRAFT_SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="webcraft-app__service"
              >

                <Icon
                  size={28}
                  aria-hidden="true"
                />

                <h4>
                  {t(`services.${service.id}.title`)}
                </h4>

                <p>
                  {t(`services.${service.id}.description`)}
                </p>

              </article>
            );
          })}

        </div>
      </section>

      {/* Selected projects */}

      {selectedProjects.length > 0 && (
        <section className="webcraft-app__section">

          <h3 className="webcraft-app__section-title">
            {t('projects.title')}
          </h3>

          <div className="webcraft-app__projects">

            {selectedProjects.map((project) => (
              <a
                key={project.id}
                className="webcraft-app__project"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('projects.visitProject')} — ${project.name}. ${t('opensNewTab')}`}
              >
                <div className="webcraft-app__project-icon">
                  <Globe
                    size={20}
                    aria-hidden="true"
                  />
                </div>

                <div className="webcraft-app__project-content">

                  <h4>{project.name}</h4>

                  <p>
                    {tProjects(
                      `items.${project.id}.description`
                    )}
                  </p>

                </div>

                <ExternalLink
                  size={16}
                  aria-hidden="true"
                />
              </a>
            ))}

          </div>

        </section>
      )}

      {/* Internal navigation */}

      <button
        type="button"
        className="webcraft-app__all-projects"
        onClick={() => openWindow('projects')}
      >
        {t('projects.viewAll')}

        <ArrowRight
          size={18}
          aria-hidden="true"
        />
      </button>

    </div>
  );
}

export default Webcraft;