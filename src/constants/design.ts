/**
 * Design tokens extracted from the Figma file "GIG To-Do List".
 * All screens are designed on a 375x812 canvas.
 */

export const Palette = {
  primary: '#5F33E1',
  primaryLight: '#AB94FF',
  primarySoft: '#EDE8FF',
  primarySoftAlt: '#EEE9FF',
  accentPink: '#F478B8',
  accentPurple: '#9260F4',
  accentOrange: '#FF9142',
  accentYellow: '#FFD12E',

  textPrimary: '#24252C',
  textDark: '#130F26',
  textSecondary: '#6E6A7C',
  textMuted: '#A39ABF',

  danger: '#CE2424',

  statusDoneBg: '#EDE8FF',
  statusDoneText: '#5F33E1',
  statusProgressBg: '#FFE9E1',
  statusProgressText: '#FF7D53',
  statusTodoBg: '#E3F2FF',
  statusTodoText: '#0087FF',

  cardBlue: '#E7F3FF',
  cardPeach: '#FFE9E1',
  chipPink: '#FFE4F2',
  chipLavender: '#EDE4FF',
  chipPeach: '#FFE6D4',
  chipYellow: '#FFF6D4',

  white: '#FFFFFF',
  black: '#000000',
} as const;

export const DesignWidth = 375;
export const DesignHeight = 812;

export const CardShadow = {
  shadowColor: '#000000',
  shadowOpacity: 0.04,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
} as const;

export const PrimaryButtonShadow = {
  shadowColor: Palette.primary,
  shadowOpacity: 0.49,
  shadowRadius: 18,
  shadowOffset: { width: 2, height: 10 },
  elevation: 8,
} as const;
