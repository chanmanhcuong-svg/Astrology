import { afterEach, describe, expect, it } from 'vitest';
import {
  readLanguage,
  readSelectedSign,
  writeLanguage,
  writeSelectedSign,
} from '../shared/lib/storage/preferencesStorage';

const memoryStorage = new Map<string, string>();

const localStorageStub = {
  getItem: (key: string) => memoryStorage.get(key) ?? null,
  setItem: (key: string, value: string) => {
    memoryStorage.set(key, value);
  },
};

afterEach(() => {
  memoryStorage.clear();
  Reflect.deleteProperty(globalThis, 'window');
});

describe('preferencesStorage', () => {
  it('returns null when window is unavailable', () => {
    expect(readLanguage()).toBeNull();
  });

  it('persists and reads valid language value', () => {
    Object.defineProperty(globalThis, 'window', {
      value: { localStorage: localStorageStub },
      configurable: true,
    });

    writeLanguage('vi');

    expect(readLanguage()).toBe('vi');
  });

  it('persists and reads valid selected sign', () => {
    Object.defineProperty(globalThis, 'window', {
      value: { localStorage: localStorageStub },
      configurable: true,
    });

    writeSelectedSign('leo');

    expect(readSelectedSign()).toBe('leo');
  });

  it('ignores invalid stored value', () => {
    Object.defineProperty(globalThis, 'window', {
      value: {
        localStorage: {
          ...localStorageStub,
          getItem: () => 'de',
        },
      },
      configurable: true,
    });

    expect(readLanguage()).toBeNull();
    expect(readSelectedSign()).toBeNull();
  });

  it('fails safely when localStorage access throws', () => {
    Object.defineProperty(globalThis, 'window', {
      value: {
        localStorage: {
          getItem: () => {
            throw new Error('blocked');
          },
          setItem: () => {
            throw new Error('blocked');
          },
        },
      },
      configurable: true,
    });

    expect(readLanguage()).toBeNull();
    expect(readSelectedSign()).toBeNull();
    expect(() => writeLanguage('en')).not.toThrow();
    expect(() => writeSelectedSign('aries')).not.toThrow();
  });
});
