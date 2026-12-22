import { useTranslation } from 'react-i18next';

import {
  MapPin,
  Download,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

import useWindows from '../../hooks/useWindows';

import {
  RESUME_FILES,
  RESUME_SKILLS,
  RESUME_APPLICATIONS,
} from './resumeData';

import {
  EDUCATION_RECORDS
} from '../certificates/educationData';

function Resume() {
  const { t, i18n } = useTranslation('resume');

  const { t: tBanking } = useTranslation('banking');

  const { t: tCertificates } =
    useTranslation('certificates');

  const { openWindow } = useWindows();

  const language = i18n.resolvedLanguage?.startsWith('fr')
    ? 'fr'
    : 'en';

  const resumeFile = RESUME_FILES[language];

  const resumeUrl = resumeFile
    ? import.meta.env.BASE_URL + resumeFile
    : null;

  const education = EDUCATION_RECORDS.filter(
    (record) => record.category === 'education'
  );

  const bankingResponsibilities = t(
    'experience.banking.responsibilities',
    { returnObjects: true }
  );

  const developmentResponsibilities = t(
    'experience.development.responsibilities',
    { returnObjects: true }
  );

  return (
    <div className="resume-app">

      {/* Resume header */}

      <div className="resume-app__header">

        <h3 className="resume-app__name">
          {t('profile.name')}
        </h3>

        <p className="resume-app__title">
          {t('profile.title')}
        </p>

        <div className="resume-app__location">

          <MapPin
            size={14}
            aria-hidden="true"
          />

          {t('profile.location')}

        </div>

        {/* Download PDF */}

        {resumeUrl ? (
          <a
            className="resume-app__download"
            href={resumeUrl}
            download={`Dionis-Cebanu-Resume-${language.toUpperCase()}.pdf`}
          >
            <Download
              size={18}
              aria-hidden="true"
            />

            {t('download.label')} (PDF)

          </a>
        ) : (
          <p className="resume-app__download-notice">
            {t('download.unavailable')}
          </p>
        )}

      </div>

      {/* Professional summary */}

      <section className="resume-app__section">

        <h3 className="resume-app__section-title">
          {t('summary.title')}
        </h3>

        <p className="resume-app__description">
          {t('summary.description')}
        </p>

      </section>

      {/* Professional experience */}

      <section className="resume-app__section">

        <h3 className="resume-app__section-title">
          {t('experience.title')}
        </h3>

        {/* Banking experience */}

        <article className="resume-app__record">

          <div className="resume-app__record-icon">
            <BriefcaseBusiness
              size={22}
              aria-hidden="true"
            />
          </div>

          <div className="resume-app__record-content">

            <h4>
              {tBanking('experience.company')}
            </h4>

            <p>
              {tBanking('experience.position')}
            </p>

            <span className="resume-app__meta">
              {tBanking('experience.period')}
            </span>

            <ul className="resume-app__responsibilities">

              {Array.isArray(bankingResponsibilities) &&
                bankingResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}

            </ul>

          </div>
        </article>

        {/* Software development experience */}

        <article className="resume-app__record">

          <div className="resume-app__record-icon">
            <Code2
              size={22}
              aria-hidden="true"
            />
          </div>

          <div className="resume-app__record-content">

            <h4>
              {t('experience.development.title')}
            </h4>

            <ul className="resume-app__responsibilities">

              {Array.isArray(developmentResponsibilities) &&
                developmentResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}

            </ul>

          </div>
        </article>

      </section>

      {/* Academic education */}

      <section className="resume-app__section">

        <h3 className="resume-app__section-title">
          {t('education.title')}
        </h3>

        {education.map((record) => (
          <article
            key={record.id}
            className="resume-app__record"
          >

            <div className="resume-app__record-icon">
              <GraduationCap
                size={22}
                aria-hidden="true"
              />
            </div>

            <div className="resume-app__record-content">

              <h4>
                {tCertificates(
                  `records.${record.id}.institution`
                )}
              </h4>

              <p>
                {tCertificates(
                  `records.${record.id}.title`
                )}
              </p>

              <span className="resume-app__meta">
                {tCertificates(
                  `status.${record.status}`
                )}
              </span>

            </div>
          </article>
        ))}

      </section>

      {/* Technical skills */}

      <section className="resume-app__section">

        <h3 className="resume-app__section-title">
          {t('skills.title')}
        </h3>

        {RESUME_SKILLS.map((category) => (
          <div
            key={category.id}
            className="resume-app__skill-category"
          >

            <h4>
              {t(`skills.${category.id}`)}
            </h4>

            <ul className="resume-app__skills">

              {category.items.map((skill) => (
                <li key={skill}>
                  {skill}
                </li>
              ))}

            </ul>

          </div>
        ))}

      </section>

      {/* Languages */}

      <section className="resume-app__section">

        <h3 className="resume-app__section-title">
          {t('languages.title')}
        </h3>

        <ul className="resume-app__skills">

          <li>{t('languages.english')}</li>

          <li>{t('languages.french')}</li>

        </ul>

      </section>

      {/* Related portfolio applications */}

      <section className="resume-app__section">

        <h3 className="resume-app__section-title">
          {t('portfolio.title')}
        </h3>

        <div className="resume-app__navigation">

          {RESUME_APPLICATIONS.map((application) => {
            const Icon = application.icon;

            return (
              <button
                key={application.id}
                type="button"
                className="resume-app__navigation-button"
                onClick={() => openWindow(application.id)}
              >
                <Icon size={20} aria-hidden="true" />

                <span>
                  {t(`portfolio.${application.id}`)}
                </span>

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />

              </button>
            );
          })}

        </div>
      </section>

    </div>
  );
}

export default Resume;