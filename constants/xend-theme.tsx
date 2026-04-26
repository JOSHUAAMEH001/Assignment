export const XendColors = {
  primary: '#2F4BFF',
  secondary: '#1F4B99',
  background: '#000',
  surface: '#111',
  text: '#fff',
  textSecondary: '#7a7a7a',
  border: '#1A1A1A',
  error: '#ff4444',
  success: '#44ff44',
  warning: '#ffaa44',
} as const;

export type XendColorType = typeof XendColors;