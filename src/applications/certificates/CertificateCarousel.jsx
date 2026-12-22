import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';

import certificatesImages from './certificatesImages.json';

function CertificateImage({
  src,
  alt,
  fullSizeLabel,
  errorMessage,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="certificate-carousel__empty">
        <Award size={32} aria-hidden="true" />

        <p>{errorMessage}</p>
      </div>
    );
  }

  return (
    <div className="certificate-carousel__preview">

      <img
        className="certificate-carousel__image"
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
      />

      <a
        className="certificate-carousel__expand"
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={fullSizeLabel}
        title={fullSizeLabel}
      >
        <Maximize2 size={18} aria-hidden="true" />
      </a>

    </div>
  );
}

function CertificateCarousel() {
  const { t, i18n } = useTranslation('certificates');

  const [activeIndex, setActiveIndex] = useState(0);

  const totalCertificates = certificatesImages.length;

  const activeCertificate =
    certificatesImages[activeIndex];

  const language = i18n.resolvedLanguage?.startsWith('fr')
    ? 'fr'
    : 'en';

  const handlePrevious = () => {
    if (!totalCertificates) {
      return;
    }

    setActiveIndex((previousIndex) =>
      (previousIndex - 1 + totalCertificates)
      % totalCertificates
    );
  };

  const handleNext = () => {
    if (!totalCertificates) {
      return;
    }

    setActiveIndex((previousIndex) =>
      (previousIndex + 1) % totalCertificates
    );
  };

  if (!activeCertificate) {
    return (
      <div className="certificate-carousel__empty">

        <Award size={32} aria-hidden="true" />

        <p>{t('carousel.empty')}</p>

      </div>
    );
  }

  const meta = activeCertificate.meta ?? {};

  const certificateTitle =
    meta.title || t('carousel.defaultTitle');

  const certificateAlt =
    meta.alt?.[language] ||
    meta.title ||
    t('carousel.defaultAlt');

  const imageUrl =
    import.meta.env.BASE_URL +
    activeCertificate.path.replace(/^\/+/, '');

  return (
    <div className="certificate-carousel">

      <div className="certificate-carousel__slide"
        aria-live="polite"
      >
        <CertificateImage
          key={activeCertificate.path}
          src={imageUrl}
          alt={certificateAlt}
          fullSizeLabel={`${t('carousel.viewFullSize')} — ${certificateTitle}. ${t('carousel.opensNewTab')}`}
          errorMessage={t('carousel.imageError')}
        />

        <div className="certificate-carousel__details">

          <h4 className="certificate-carousel__title">
            {certificateTitle}
          </h4>

          {meta.issuer && (
            <p className="certificate-carousel__issuer">
              {meta.issuer}
            </p>
          )}

        </div>
      </div>

      {/* Carousel navigation */}

      <div className="certificate-carousel__navigation">

        <button
          type="button"
          className="certificate-carousel__button"
          onClick={handlePrevious}
          disabled={totalCertificates <= 1}
          aria-label={t('carousel.previous')}
          title={t('carousel.previous')}
        >
          <ChevronLeft
            size={20}
            aria-hidden="true"
          />
        </button>

        <span
          className="certificate-carousel__position"
          aria-label={t('carousel.position', {
            current: activeIndex + 1,
            total: totalCertificates,
          })}
        >
          {activeIndex + 1} / {totalCertificates}
        </span>

        <button
          type="button"
          className="certificate-carousel__button"
          onClick={handleNext}
          disabled={totalCertificates <= 1}
          aria-label={t('carousel.next')}
          title={t('carousel.next')}
        >
          <ChevronRight
            size={20}
            aria-hidden="true"
          />
        </button>

      </div>
    </div>
  );
}

export default CertificateCarousel;