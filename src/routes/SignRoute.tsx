import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { dailyPath } from '../app/paths';
import { useLanguage } from '../app/providers/LanguageProvider';
import { getSignOverview } from '../content/personality';
import { isZodiacSignId } from '../domain/zodiac/signs';
import { writeSelectedSign } from '../shared/lib/storage/preferencesStorage';

export function SignRoute() {
  const { sign } = useParams();
  const { language, t } = useLanguage();
  const isValidSign = isZodiacSignId(sign);

  useEffect(() => {
    if (isValidSign) {
      writeSelectedSign(sign);
    }
  }, [isValidSign, sign]);

  if (!isValidSign) {
    return (
      <section className="panel">
        <h2>{t('signTitle')}</h2>
        <p>{t('signInvalid')}</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>{t('signTitle')}</h2>
      <p className="daily-reading">{getSignOverview(sign, language)}</p>
      <div className="actions">
        <Link className="action-link" to={dailyPath(sign)}>
          {t('homeDailyCta')}
        </Link>
      </div>
    </section>
  );
}
