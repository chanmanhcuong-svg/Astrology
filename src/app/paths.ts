export const paths = {
  home: '/',
  daily: '/daily/:sign',
  sign: '/sign/:sign',
  compatibility: '/compatibility/:signA/:signB',
} as const;

export function dailyPath(sign: string): string {
  return `/daily/${sign}`;
}

export function signPath(sign: string): string {
  return `/sign/${sign}`;
}

export function compatibilityPath(signA: string, signB: string): string {
  return `/compatibility/${signA}/${signB}`;
}
