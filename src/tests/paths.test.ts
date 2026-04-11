import { describe, expect, it } from 'vitest';
import { compatibilityPath, dailyPath, paths, signPath } from '../app/paths';
import { uiEn } from '../content/ui.en';
import { uiVi } from '../content/ui.vi';
import { isZodiacSignId } from '../domain/zodiac/signs';
import { detectLanguageFromLocale } from '../shared/lib/browser/locale';

describe('app path helpers', () => {
  it('keeps route templates stable for router scaffolding', () => {
    expect(paths.home).toBe('/');
    expect(paths.daily).toBe('/daily/:sign');
    expect(paths.sign).toBe('/sign/:sign');
    expect(paths.compatibility).toBe('/compatibility/:signA/:signB');
  });

  it('builds shareable scaffold paths', () => {
    expect(dailyPath('aries')).toBe('/daily/aries');
    expect(signPath('leo')).toBe('/sign/leo');
    expect(compatibilityPath('aries', 'leo')).toBe('/compatibility/aries/leo');
  });
});

describe('language detection utility', () => {
  it('defaults to english for unknown locale', () => {
    expect(detectLanguageFromLocale(undefined)).toBe('en');
    expect(detectLanguageFromLocale('fr-FR')).toBe('en');
  });

  it('maps vietnamese locales to vi', () => {
    expect(detectLanguageFromLocale('vi')).toBe('vi');
    expect(detectLanguageFromLocale('vi-VN')).toBe('vi');
  });
});

describe('message catalogs', () => {
  it('keep english and vietnamese keys aligned', () => {
    expect(Object.keys(uiVi).sort()).toEqual(Object.keys(uiEn).sort());
  });
});

describe('zodiac sign identifiers', () => {
  it('accepts valid canonical ids', () => {
    expect(isZodiacSignId('aries')).toBe(true);
    expect(isZodiacSignId('pisces')).toBe(true);
  });

  it('rejects unknown ids', () => {
    expect(isZodiacSignId('snake')).toBe(false);
    expect(isZodiacSignId(undefined)).toBe(false);
  });
});
