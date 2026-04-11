export const SUPPORTED_LANGUAGES = ['en', 'vi'] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];
