/**
 * PURPOSE: Design tokens – colors and layout values for the app.
 *
 * STEPS:
 * 1. colors – Background, card, text, primary, success, blueDot, etc.
 * 2. layout – mapHeight, padding, cardRadius, buttonPadding, fontMono (from Dimensions/Platform).
 */

import { Dimensions, Platform } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const colors = {
  background: '#1a1a2e',
  card: '#16213e',
  text: '#eee',
  textMuted: '#8b9dc3',
  textHint: '#6b7a99',
  primary: '#e94560',
  primaryText: '#fff',
  secondary: '#8b9dc3',
  success: '#00d26a',
  moving: '#0f3460',
  blueDot: '#2196F3',
};

export const layout = {
  mapHeight: Math.round(SCREEN_HEIGHT * 0.52),
  padding: 20,
  paddingBottomScroll: 140,
  cardPadding: 14,
  cardRadius: 12,
  buttonPadding: 16,
  fontMono: Platform?.OS === 'ios' ? 'Menlo' : 'monospace',
};
