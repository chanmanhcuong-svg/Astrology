import type { Language } from '../../shared/types/language';
import type { ZodiacSignId } from '../../shared/types/zodiac';
import { pairKey } from '../../domain/compatibility/pairs';

const overridesEn: Record<string, string> = {
  'aries:leo': 'High-energy match with strong motivation. Shared confidence works best with mutual respect.',
  'taurus:virgo': 'Stable and practical pairing. Reliability and patience make this match feel secure.',
};

const overridesVi: Record<string, string> = {
  'aries:leo': 'Cặp đôi nhiều năng lượng và quyết tâm. Tôn trọng lẫn nhau sẽ giúp cả hai bền hơn.',
  'taurus:virgo': 'Sự kết hợp ổn định và thực tế. Kiên nhẫn cùng đáng tin tạo cảm giác an toàn.',
};

function defaultSummary(signA: ZodiacSignId, signB: ZodiacSignId, language: Language): string {
  if (language === 'vi') {
    return `Mức độ hợp cạ của ${signA} và ${signB} ở mức tích cực khi cả hai giao tiếp rõ ràng và tôn trọng nhịp của nhau.`;
  }

  return `${signA} and ${signB} can build a positive match when communication stays clear and each pace is respected.`;
}

export function getCompatibilitySummary(signA: ZodiacSignId, signB: ZodiacSignId, language: Language): string {
  const key = pairKey(signA, signB);

  if (language === 'vi') {
    return overridesVi[key] ?? defaultSummary(signA, signB, language);
  }

  return overridesEn[key] ?? defaultSummary(signA, signB, language);
}
