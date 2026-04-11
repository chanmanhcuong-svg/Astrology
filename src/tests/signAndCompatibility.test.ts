import { describe, expect, it } from 'vitest';
import { getCompatibilitySummary } from '../content/compatibility';
import { getSignOverview } from '../content/personality';
import { normalizePair, pairKey } from '../domain/compatibility/pairs';
import { ZODIAC_SIGN_IDS } from '../shared/types/zodiac';

describe('sign overview content', () => {
  it('has EN and VI overview text for all signs', () => {
    for (const sign of ZODIAC_SIGN_IDS) {
      expect(getSignOverview(sign, 'en').length).toBeGreaterThan(0);
      expect(getSignOverview(sign, 'vi').length).toBeGreaterThan(0);
    }
  });
});

describe('compatibility summaries', () => {
  it('normalizes pair keys regardless of order', () => {
    expect(normalizePair('leo', 'aries')).toEqual(['aries', 'leo']);
    expect(pairKey('leo', 'aries')).toBe('aries:leo');
  });

  it('returns localized short summaries', () => {
    expect(getCompatibilitySummary('aries', 'leo', 'en').length).toBeGreaterThan(0);
    expect(getCompatibilitySummary('aries', 'leo', 'vi').length).toBeGreaterThan(0);
  });
});
