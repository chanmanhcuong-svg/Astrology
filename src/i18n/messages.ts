import { uiEn } from '../content/ui.en';
import { uiVi } from '../content/ui.vi';
import type { Language } from '../shared/types/language';

export const messages = {
  en: uiEn,
  vi: uiVi,
} as const;

export type MessageKey = keyof typeof messages.en;

export function getMessage(language: Language, key: MessageKey): string {
  return messages[language][key];
}
