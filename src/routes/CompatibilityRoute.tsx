import { useParams } from 'react-router-dom';
import { useLanguage } from '../app/providers/LanguageProvider';
import { getCompatibilitySummary } from '../content/compatibility';
import { isZodiacSignId } from '../domain/zodiac/signs';

export function CompatibilityRoute() {
  const { signA, signB } = useParams();
  const { language, t } = useLanguage();
  const isValidPair = isZodiacSignId(signA) && isZodiacSignId(signB);

  if (!isValidPair) {
    return (
      <section className="panel">
        <h2>{t('compatibilityTitle')}</h2>
        <p>{t('compatibilityInvalid')}</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>{t('compatibilityTitle')}</h2>
      <p>
        {t('compatibilityPairLabel')} <strong>{signA}</strong> + <strong>{signB}</strong>
      </p>
      <p className="daily-reading">{getCompatibilitySummary(signA, signB, language)}</p>
    </section>
  );
}
