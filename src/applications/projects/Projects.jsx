import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

import { PROJECT_REGISTRY } from './projectRegistry';

import ProjectCard from './ProjectCard';

function Projects() {
  const { t } = useTranslation('projects');

  const [activeIndex, setActiveIndex] = useState(0);

  const totalProjects = PROJECT_REGISTRY.length;

  const activeProject = PROJECT_REGISTRY[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((previousIndex) =>
      (previousIndex - 1 + totalProjects)
      % totalProjects
    );
  };

  const handleNext = () => {
    setActiveIndex((previousIndex) =>
      (previousIndex + 1)
      % totalProjects
    );
  };

  const handleProjectSelect = (event) => {
    const projectId = event.target.value;

    const projectIndex = PROJECT_REGISTRY.findIndex(
      (project) => project.id === projectId
    );

    if (projectIndex !== -1) {
      setActiveIndex(projectIndex);
    }
  };

  if (!activeProject) {
    return <p>{t('empty')}</p>;
  }

  return (
    <div className="projects-app">

      {/* Application header */}

      <div className="projects-app__header">

        <h3 className="projects-app__title">
          {t('title')}
        </h3>

        <span className="projects-app__count">
          {t('count', { count: totalProjects })}
        </span>

      </div>

      <p className="projects-app__description">
        {t('description')}
      </p>

      {/* Project selection */}

      <label className="projects-app__selector">

        <span>
          {t('selectProject')}
        </span>

        <select
          className="projects-app__select"
          value={activeProject.id}
          onChange={handleProjectSelect}
        >
          {PROJECT_REGISTRY.map((project) => (
            <option
              key={project.id}
              value={project.id}
            >
              {project.name}
            </option>
          ))}
        </select>

      </label>

      {/* Active project */}

      <div
        className="projects-app__carousel"
        aria-live="polite"
      >
        <ProjectCard project={activeProject} />
      </div>

      {/* Carousel navigation */}

      <div className="projects-app__navigation">

        <button
          type="button"
          className="projects-app__navigation-button"
          onClick={handlePrevious}
          disabled={totalProjects <= 1}
        >
          <ChevronLeft size={18} aria-hidden="true" />

          {t('previous')}
        </button>

        <span
          className="projects-app__position"
          aria-label={t('position', {
            current: activeIndex + 1,
            total: totalProjects,
          })}
        >
          {activeIndex + 1} / {totalProjects}
        </span>

        <button
          type="button"
          className="projects-app__navigation-button"
          onClick={handleNext}
          disabled={totalProjects <= 1}
        >
          {t('next')}

          <ChevronRight size={18} aria-hidden="true" />
        </button>

      </div>

    </div>
  );
}

export default Projects;