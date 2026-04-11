import type { Language } from '../shared/types/language';
import type { ZodiacSignId } from '../shared/types/zodiac';

export type ZodiacSignContent = {
  id: ZodiacSignId;
  symbol: string;
  name: Record<Language, string>;
};

export const zodiacSigns: ZodiacSignContent[] = [
  { id: 'aries', symbol: '♈', name: { en: 'Aries', vi: 'Bạch Dương' } },
  { id: 'taurus', symbol: '♉', name: { en: 'Taurus', vi: 'Kim Ngưu' } },
  { id: 'gemini', symbol: '♊', name: { en: 'Gemini', vi: 'Song Tử' } },
  { id: 'cancer', symbol: '♋', name: { en: 'Cancer', vi: 'Cự Giải' } },
  { id: 'leo', symbol: '♌', name: { en: 'Leo', vi: 'Sư Tử' } },
  { id: 'virgo', symbol: '♍', name: { en: 'Virgo', vi: 'Xử Nữ' } },
  { id: 'libra', symbol: '♎', name: { en: 'Libra', vi: 'Thiên Bình' } },
  { id: 'scorpio', symbol: '♏', name: { en: 'Scorpio', vi: 'Bọ Cạp' } },
  { id: 'sagittarius', symbol: '♐', name: { en: 'Sagittarius', vi: 'Nhân Mã' } },
  { id: 'capricorn', symbol: '♑', name: { en: 'Capricorn', vi: 'Ma Kết' } },
  { id: 'aquarius', symbol: '♒', name: { en: 'Aquarius', vi: 'Bảo Bình' } },
  { id: 'pisces', symbol: '♓', name: { en: 'Pisces', vi: 'Song Ngư' } },
];
