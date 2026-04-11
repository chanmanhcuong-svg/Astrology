import { Link } from 'react-router-dom';
import { useLanguage } from '../../app/providers/LanguageProvider';
import { dailyPath } from '../../app/paths';
import { zodiacSigns } from '../../content/zodiacSigns';
import type { ZodiacSignId } from '../../shared/types/zodiac';

type SignPickerProps = {
  selectedSign: ZodiacSignId | null;
  onSelect: (sign: ZodiacSignId) => void;
};

export function SignPicker({ selectedSign, onSelect }: SignPickerProps) {
  const { language, t } = useLanguage();

  return (
    <section className="panel">
      <h2>{t('signPickerTitle')}</h2>
      <p>{t('signPickerSubtitle')}</p>
      <div className="sign-grid" role="list" aria-label={t('signPickerTitle')}>
        {zodiacSigns.map((sign) => {
          const isSelected = sign.id === selectedSign;

          return (
            <Link
              key={sign.id}
              to={dailyPath(sign.id)}
              className={`sign-tile ${isSelected ? 'is-selected' : ''}`}
              role="listitem"
              onClick={() => onSelect(sign.id)}
            >
              <span className="sign-symbol" aria-hidden="true">
                {sign.symbol}
              </span>
              <span className="sign-name">{sign.name[language]}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
