import { useTranslation } from 'react-i18next';

import {
  Monitor,
  ExternalLink
} from 'lucide-react';

function ProjectCard({ project }) {
  const { t } = useTranslation('projects');

  return (
    <article className="project-card">

      <div className="project-card__icon">
        <Monitor
          size={40}
          aria-hidden="true"
        />
      </div>

      <div className="project-card__content">

        <h3 className="project-card__title">
          {project.name}
        </h3>

        <p className="project-card__description">
          {t(`items.${project.id}.description`)}
        </p>

      </div>

      <a
        className="project-card__link"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t('visitProject')} — ${project.name}. ${t('opensNewTab')}`}
      >
        <ExternalLink
          size={16}
          aria-hidden="true"
        />

        {t('visitProject')}
      </a>

    </article>
  );
}

export default ProjectCard;