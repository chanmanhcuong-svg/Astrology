import type { Language } from '../../shared/types/language';
import type { ZodiacSignId } from '../../shared/types/zodiac';
import { horoscopeEn } from './horoscope.en';
import { horoscopeVi } from './horoscope.vi';

const horoscopeByLanguage: Record<Language, Record<ZodiacSignId, string>> = {
  en: horoscopeEn,
  vi: horoscopeVi,
};

export function getDailyHoroscope(sign: ZodiacSignId, language: Language): string {
  return horoscopeByLanguage[language][sign];
}
