/**
 * PURPOSE: Card container with optional error styling (red left border).
 *
 * STEPS:
 * 1. Renders children in a styled View.
 * 2. error prop – Adds red left border for error state.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, layout } from './theme';

export function Card({ children, error }) {
  return (
    <View style={[styles.card, error && styles.errorCard]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: layout.cardRadius,
    padding: layout.cardPadding,
    marginBottom: 12,
  },
  errorCard: { borderLeftWidth: 4, borderLeftColor: colors.primary },
});
