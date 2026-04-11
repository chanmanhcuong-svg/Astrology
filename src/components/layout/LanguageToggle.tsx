import { useLanguage } from '../../app/providers/LanguageProvider';
import type { Language } from '../../shared/types/language';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  function handleLanguageChange(nextLanguage: Language) {
    if (nextLanguage === language) {
      return;
    }

    setLanguage(nextLanguage);
  }

  return (
    <div className="language-toggle" aria-label="Language toggle">
      <button
        className={`language-option ${language === 'en' ? 'is-active' : ''}`}
        type="button"
        onClick={() => handleLanguageChange('en')}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
      <button
        className={`language-option ${language === 'vi' ? 'is-active' : ''}`}
        type="button"
        onClick={() => handleLanguageChange('vi')}
        aria-pressed={language === 'vi'}
      >
        VI
      </button>
    </div>
  );
}
