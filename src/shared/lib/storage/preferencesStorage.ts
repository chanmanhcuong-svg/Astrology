import type { Language } from '../../types/language';
import { isZodiacSignId } from '../../../domain/zodiac/signs';
import type { ZodiacSignId } from '../../types/zodiac';

const LANGUAGE_KEY = 'astrology.preferences.language';
const SELECTED_SIGN_KEY = 'astrology.preferences.selectedSign';

export function readLanguage(): Language | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const value = window.localStorage.getItem(LANGUAGE_KEY);

    if (value === 'en' || value === 'vi') {
      return value;
    }
  } catch {
    return null;
  }

  return null;
}

export function writeLanguage(language: Language): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Ignore storage write failures to keep UI functional.
  }
}

export function readSelectedSign(): ZodiacSignId | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const value = window.localStorage.getItem(SELECTED_SIGN_KEY);

    if (isZodiacSignId(value ?? undefined)) {
      return value;
    }
  } catch {
    return null;
  }

  return null;
}

export function writeSelectedSign(sign: ZodiacSignId): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(SELECTED_SIGN_KEY, sign);
  } catch {
    // Ignore storage write failures to keep UI functional.
  }
}
