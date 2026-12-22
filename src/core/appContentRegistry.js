import About from '../applications/about/About';
import Projects from '../applications/projects/Projects';
import Cybersecurity from '../applications/cybersecurity/Cybersecurity';

export const APP_CONTENT_REGISTRY = {
  about: About,
  projects: Projects,
  cybersecurity: Cybersecurity,
};

export function getAppContentById(appId) {
  return Object.hasOwn(
    APP_CONTENT_REGISTRY,
    appId
  )
    ? APP_CONTENT_REGISTRY[appId]
    : null;
}