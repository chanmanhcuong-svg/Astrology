import { ZODIAC_SIGN_IDS, type ZodiacSignId } from '../../shared/types/zodiac';

export function isZodiacSignId(value: string | undefined): value is ZodiacSignId {
  if (!value) {
    return false;
  }

  return ZODIAC_SIGN_IDS.includes(value as ZodiacSignId);
}
