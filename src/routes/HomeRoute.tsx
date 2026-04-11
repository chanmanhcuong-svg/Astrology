import React from 'react';
import { Link } from 'react-router-dom';
import { dailyPath } from '../app/paths';
import { useLanguage } from '../app/providers/LanguageProvider';
import { SignPicker } from '../components/signs/SignPicker';
import { zodiacSigns } from '../content/zodiacSigns';
import { readSelectedSign, writeSelectedSign } from '../shared/lib/storage/preferencesStorage';
import type { ZodiacSignId } from '../shared/types/zodiac';

export function HomeRoute() {
  const { language, t } = useLanguage();
  const [selectedSign, setSelectedSign] = React.useState<ZodiacSignId | null>(readSelectedSign);

  function handleSelectSign(sign: ZodiacSignId) {
    writeSelectedSign(sign);
    setSelectedSign(sign);
  }

  const selectedSignLabel = zodiacSigns.find((item) => item.id === selectedSign)?.name[language];

  return (
    <>
      <section className="panel">
        <h2>{t('homeTitle')}</h2>
        <p>{t('homeIntro')}</p>
        {selectedSign && selectedSignLabel ? (
          <Link className="action-link" to={dailyPath(selectedSign)}>
            {t('continueAsPrefix')} {selectedSignLabel}
          </Link>
        ) : null}
      </section>

      <SignPicker selectedSign={selectedSign} onSelect={handleSelectSign} />
    </>
  );
}
