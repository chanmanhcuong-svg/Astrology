import type { ZodiacSignId } from '../../shared/types/zodiac';

export function normalizePair(signA: ZodiacSignId, signB: ZodiacSignId): [ZodiacSignId, ZodiacSignId] {
  return signA <= signB ? [signA, signB] : [signB, signA];
}

export function pairKey(signA: ZodiacSignId, signB: ZodiacSignId): string {
  const [first, second] = normalizePair(signA, signB);
  return `${first}:${second}`;
}
