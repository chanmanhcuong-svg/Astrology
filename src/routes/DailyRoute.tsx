import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { dailyPath } from '../app/paths';
import { useLanguage } from '../app/providers/LanguageProvider';
import { getDailyHoroscope } from '../content/horoscope';
import { formatVietnamDate } from '../domain/date/vietnamDate';
import { isZodiacSignId } from '../domain/zodiac/signs';
import { writeSelectedSign } from '../shared/lib/storage/preferencesStorage';

export function DailyRoute() {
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
        <h2>{t('dailyTitle')}</h2>
        <p>{t('dailyInvalidSign')}</p>
        <div className="actions">
          <Link className="action-link" to={dailyPath('aries')}>
            Aries
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>{t('dailyTitle')}</h2>
      <p>
        {t('dailyDateLabel')} <strong>{formatVietnamDate()}</strong>
      </p>
      <p className="daily-reading">{getDailyHoroscope(sign, language)}</p>
      <div className="daily-disclaimer" role="note" aria-label={t('dailyDisclaimerHeading')}>
        <strong>{t('dailyDisclaimerHeading')}:</strong> {t('disclaimerShort')}
      </div>
    </section>
  );
}
