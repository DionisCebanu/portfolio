import { useTranslation } from 'react-i18next';

import {
  BrainCircuit,
  Bot,
  Award,
  FolderCode,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

import useWindows from '../../hooks/useWindows';

import {
  AI_AREAS,
  AI_FEATURED_PROJECT_ID,
} from './aiSolutionsData';

import {
  PROJECT_REGISTRY
} from '../projects/projectRegistry';

function AISolutions() {
  const { t } = useTranslation('aiSolutions');

  const { t: tProjects } = useTranslation('projects');

  const { openWindow } = useWindows();

  const featuredProject = PROJECT_REGISTRY.find(
    (project) => project.id === AI_FEATURED_PROJECT_ID
  );

  return (
    <div className="ai-solutions-app">

      {/* Professional profile */}

      <div className="ai-solutions-app__profile">

        <div className="ai-solutions-app__profile-icon">
          <BrainCircuit
            size={40}
            aria-hidden="true"
          />
        </div>

        <div className="ai-solutions-app__identity">

          <h3 className="ai-solutions-app__title">
            {t('profile.title')}
          </h3>

          <p className="ai-solutions-app__subtitle">
            {t('profile.subtitle')}
          </p>

        </div>
      </div>

      <p className="ai-solutions-app__description">
        {t('profile.description')}
      </p>

      {/* Featured AI project */}

      {featuredProject && (
        <section className="ai-solutions-app__section">

          <h3 className="ai-solutions-app__section-title">
            {t('featured.title')}
          </h3>

          <article className="ai-solutions-app__featured">

            <div className="ai-solutions-app__featured-header">

              <div className="ai-solutions-app__featured-icon">
                <Bot
                  size={32}
                  aria-hidden="true"
                />
              </div>

              <div className="ai-solutions-app__featured-content">

                <h4>{featuredProject.name}</h4>

                <p>
                  {tProjects(
                    `items.${featuredProject.id}.description`
                  )}
                </p>

              </div>
            </div>

            <p className="ai-solutions-app__featured-description">
              {t('featured.description')}
            </p>

            <a
              className="ai-solutions-app__launch"
              href={featuredProject.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('featured.launch')}. ${t('featured.opensNewTab')}`}
            >
              {t('featured.launch')}

              <ExternalLink
                size={16}
                aria-hidden="true"
              />
            </a>

          </article>
        </section>
      )}

      {/* Artificial intelligence areas */}

      <section className="ai-solutions-app__section">

        <h3 className="ai-solutions-app__section-title">
          {t('areas.title')}
        </h3>

        <div className="ai-solutions-app__areas">

          {AI_AREAS.map((area) => {
            const Icon = area.icon;

            return (
              <article
                key={area.id}
                className="ai-solutions-app__area"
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

      {/* Related applications */}

      <div className="ai-solutions-app__navigation">

        <button
          type="button"
          className="ai-solutions-app__navigation-button"
          onClick={() => openWindow('certificates')}
        >
          <Award
            size={24}
            aria-hidden="true"
          />

          <span className="ai-solutions-app__navigation-content">

            <span className="ai-solutions-app__navigation-title">
              {t('education.title')}
            </span>

            <span className="ai-solutions-app__navigation-description">
              {t('education.description')}
            </span>

          </span>

          <ArrowRight
            size={18}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          className="ai-solutions-app__navigation-button"
          onClick={() => openWindow('projects')}
        >
          <FolderCode
            size={24}
            aria-hidden="true"
          />

          <span className="ai-solutions-app__navigation-content">

            <span className="ai-solutions-app__navigation-title">
              {t('projects.viewAll')}
            </span>

          </span>

          <ArrowRight
            size={18}
            aria-hidden="true"
          />
        </button>

      </div>
    </div>
  );
}

export default AISolutions;