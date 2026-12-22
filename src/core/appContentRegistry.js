import About from '../applications/about/About';
import Projects from '../applications/projects/Projects';
import Cybersecurity from '../applications/cybersecurity/Cybersecurity';
import Banking from '../applications/banking/Banking';
import Certificates from '../applications/certificates/Certificates';
import Webcraft from '../applications/webcraft/Webcraft';
import AISolutions from '../applications/ai-solutions/AISolutions';
import Resume from '../applications/resume/Resume';
import Contact from '../applications/contact/Contact';
import Settings from '../applications/settings/Settings';

export const APP_CONTENT_REGISTRY = {
  about: About,
  projects: Projects,
  cybersecurity: Cybersecurity,
  banking: Banking,
  certificates: Certificates,
  webcraft: Webcraft,
  'ai-solutions': AISolutions,
  resume: Resume,
  contact: Contact,
  settings: Settings,
};

export function getAppContentById(appId) {
  return Object.hasOwn(
    APP_CONTENT_REGISTRY,
    appId
  )
    ? APP_CONTENT_REGISTRY[appId]
    : null;
}