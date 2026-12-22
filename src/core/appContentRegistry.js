import About from '../applications/about/About';
import Projects from '../applications/projects/Projects';
import Cybersecurity from '../applications/cybersecurity/Cybersecurity';
import Banking from '../applications/banking/Banking';
import Certificates from '../applications/certificates/Certificates';

export const APP_CONTENT_REGISTRY = {
  about: About,
  projects: Projects,
  cybersecurity: Cybersecurity,
  banking: Banking,
  certificates: Certificates,
};

export function getAppContentById(appId) {
  return Object.hasOwn(
    APP_CONTENT_REGISTRY,
    appId
  )
    ? APP_CONTENT_REGISTRY[appId]
    : null;
}