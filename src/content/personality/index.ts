import type { Language } from '../../shared/types/language';
import type { ZodiacSignId } from '../../shared/types/zodiac';
import { personalityEn } from './personality.en';
import { personalityVi } from './personality.vi';

const personalityByLanguage: Record<Language, Record<ZodiacSignId, string>> = {
  en: personalityEn,
  vi: personalityVi,
};

export function getSignOverview(sign: ZodiacSignId, language: Language): string {
  return personalityByLanguage[language][sign];
}
