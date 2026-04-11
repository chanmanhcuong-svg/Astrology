import { describe, expect, it } from 'vitest';
import { getDailyHoroscope } from '../content/horoscope';
import { formatVietnamDate } from '../domain/date/vietnamDate';
import { ZODIAC_SIGN_IDS } from '../shared/types/zodiac';

describe('daily horoscope content', () => {
  it('returns text for each sign in both languages', () => {
    for (const sign of ZODIAC_SIGN_IDS) {
      expect(getDailyHoroscope(sign, 'en').length).toBeGreaterThan(0);
      expect(getDailyHoroscope(sign, 'vi').length).toBeGreaterThan(0);
    }
  });
});

describe('vietnam date formatter', () => {
  it('formats date in stable YYYY-MM-DD style', () => {
    const formatted = formatVietnamDate(new Date('2026-04-10T12:00:00Z'));
    expect(formatted).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
