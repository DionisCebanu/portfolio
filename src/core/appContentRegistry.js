import About from '../applications/about/About';
import Projects from '../applications/projects/Projects';

export const APP_CONTENT_REGISTRY = {
  about: About,
  projects: Projects,
};

export function getAppContentById(appId) {
  return Object.hasOwn(
    APP_CONTENT_REGISTRY,
    appId
  )
    ? APP_CONTENT_REGISTRY[appId]
    : null;
}