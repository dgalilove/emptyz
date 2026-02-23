/**
 * PURPOSE: Typography components – MenuLabel, Title, Label, Hint, StateText, ErrorText.
 *
 * STEPS:
 * 1. MenuLabel, Title, Label – Hierarchy for card headers.
 * 2. Hint – Muted helper text.
 * 3. StateText – Display state with variant (default | moving | success).
 * 4. ErrorText – Red text for errors.
 */

import React from 'react';
import { Text as RNText, StyleSheet } from 'react-native';
import { colors } from './theme';

export function MenuLabel({ children }) {
  return <RNText style={styles.menuLabel}>{children}</RNText>;
}

export function Title({ children }) {
  return <RNText style={styles.title}>{children}</RNText>;
}

export function Label({ children }) {
  return <RNText style={styles.label}>{children}</RNText>;
}

export function Hint({ children }) {
  return <RNText style={styles.hint}>{children}</RNText>;
}

/** value = display state; variant = 'default' | 'moving' | 'success' */
export function StateText({ value, variant = 'default' }) {
  const style = [styles.state, variant === 'moving' && styles.stateMoving, variant === 'success' && styles.stateSuccess];
  return <RNText style={style}>{value}</RNText>;
}

export function ErrorText({ children }) {
  return <RNText style={styles.errorText}>{children}</RNText>;
}

const styles = StyleSheet.create({
  menuLabel: {
    fontSize: 11,
    color: colors.textHint,
    marginBottom: 8,
    textAlign: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 24,
    textAlign: 'center',
  },
  label: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  hint: { fontSize: 11, color: colors.textHint, marginTop: 6 },
  state: { fontSize: 18, fontWeight: '600', color: colors.primary },
  stateMoving: { color: colors.moving },
  stateSuccess: { color: colors.success },
  errorText: { color: colors.primary, fontSize: 14 },
});
