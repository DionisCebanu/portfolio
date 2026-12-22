import About from '../applications/about/About';

export const APP_CONTENT_REGISTRY = {
  about: About,
};

export function getAppContentById(appId) {
  return Object.hasOwn(
    APP_CONTENT_REGISTRY,
    appId
  )
    ? APP_CONTENT_REGISTRY[appId]
    : null;
}