import { useTranslation } from 'react-i18next';

import {
  Mail,
  MapPin,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

import {
  CONTACT_METHODS
} from './contactData';

function Contact() {
  const { t } = useTranslation('contact');

  return (
    <div className="contact-app">

      {/* Contact introduction */}

      <div className="contact-app__profile">

        <div className="contact-app__profile-icon">
          <Mail size={36} aria-hidden="true" />
        </div>

        <div className="contact-app__identity">

          <h3 className="contact-app__title">
            {t('title')}
          </h3>

          <p className="contact-app__subtitle">
            {t('subtitle')}
          </p>

        </div>
      </div>

      <p className="contact-app__description">
        {t('description')}
      </p>

      {/* Contact methods */}

      <div className="contact-app__methods">

        {CONTACT_METHODS.map((method) => {
          const Icon = method.icon;

          const ActionIcon = method.external
            ? ExternalLink
            : ArrowRight;

          return (
            <a
              key={method.id}
              className="contact-app__method"
              href={method.href}
              target={
                method.external
                  ? '_blank'
                  : undefined
              }
              rel={
                method.external
                  ? 'noopener noreferrer'
                  : undefined
              }
              aria-label={
                `${t(`methods.${method.id}.title`)} — ${method.value}` +
                (method.external
                  ? `. ${t('opensNewTab')}`
                  : '')
              }
            >

              <div className="contact-app__method-icon">
                <Icon size={24} aria-hidden="true" />
              </div>

              <div className="contact-app__method-content">

                <h4 className="contact-app__method-title">
                  {t(`methods.${method.id}.title`)}
                </h4>

                <span className="contact-app__method-value">
                  {method.value}
                </span>

                <span className="contact-app__method-description">
                  {t(`methods.${method.id}.description`)}
                </span>

              </div>

              <ActionIcon
                size={18}
                aria-hidden="true"
              />

            </a>
          );
        })}

      </div>

      {/* Professional location */}

      <div className="contact-app__location">
        <MapPin size={16} aria-hidden="true" />

        {t('location')}
      </div>

    </div>
  );
}

export default Contact;