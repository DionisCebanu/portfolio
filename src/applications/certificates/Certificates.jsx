import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';

import {
  EDUCATION_RECORDS,
  EDUCATION_CATEGORIES,
} from './educationData';

import certificatesImages from './certificatesImages.json';

import CertificateCarousel from './CertificateCarousel';

function Certificates() {
  const { t } = useTranslation('certificates');

  return (
    <div className="certificates-app">

      {/* Application introduction */}

      <div className="certificates-app__header">

        <h3 className="certificates-app__title">
          {t('title')}
        </h3>

        <p className="certificates-app__description">
          {t('description')}
        </p>

      </div>

      {/* Professional certificates */}

      <section className="certificates-app__section">

        <div className="certificates-app__carousel-header">

          <h3 className="certificates-app__section-title">
            {t('carousel.title')}
          </h3>

          <span className="certificates-app__count">
            {t('carousel.count', {
              count: certificatesImages.length,
            })}
          </span>

        </div>

        <CertificateCarousel />

        <a
          className="certificates-app__linkedin"
          href="https://www.linkedin.com/in/dioniscebanu/details/certifications/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink
            size={16}
            aria-hidden="true"
          />

          {t('linkedin')}
        </a>

      </section>

      {/* Academic and professional records */}

      {EDUCATION_CATEGORIES.map((category) => {

        const records = EDUCATION_RECORDS.filter(
          (record) => record.category === category
        );

        if (!records.length) {
          return null;
        }

        return (
          <section
            key={category}
            className="certificates-app__section"
          >
            <h3 className="certificates-app__section-title">
              {t(`categories.${category}`)}
            </h3>

            <div className="certificates-app__records">

              {records.map((record) => {
                const Icon = record.icon;

                const period = t(
                  `records.${record.id}.period`,
                  { defaultValue: '' }
                );

                return (
                  <article
                    key={record.id}
                    className="certificates-app__record"
                  >

                    <div className="certificates-app__record-icon">
                      <Icon
                        size={24}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="certificates-app__record-content">

                      <h4 className="certificates-app__record-title">
                        {t(`records.${record.id}.title`)}
                      </h4>

                      <p className="certificates-app__institution">
                        {t(`records.${record.id}.institution`)}
                      </p>

                      {period && (
                        <span className="certificates-app__period">
                          {period}
                        </span>
                      )}

                      <span
                        className="certificates-app__status"
                        data-status={record.status}
                      >
                        {t(`status.${record.status}`)}
                      </span>

                    </div>
                  </article>
                );
              })}

            </div>
          </section>
        );
      })}

    </div>
  );
}

export default Certificates;