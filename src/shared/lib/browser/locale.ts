import type { Language } from '../../types/language';

export function detectLanguageFromLocale(locale: string | undefined): Language {
  if (!locale) {
    return 'en';
  }

  return locale.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}
