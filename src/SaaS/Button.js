import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, layout } from './theme';

export function PrimaryButton({ onPress, title, activeOpacity = 0.8 }) {
  return (
    <TouchableOpacity style={styles.primary} onPress={onPress} activeOpacity={activeOpacity}>
      <Text style={styles.primaryText}>{title}</Text>
    </TouchableOpacity>
  );
}

export function SecondaryButton({ onPress, title, activeOpacity = 0.8 }) {
  return (
    <TouchableOpacity style={styles.secondary} onPress={onPress} activeOpacity={activeOpacity}>
      <Text style={styles.secondaryText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    borderRadius: layout.cardRadius,
    padding: layout.buttonPadding,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  primaryText: { color: colors.primaryText, fontWeight: '600', fontSize: 16 },
  secondary: {
    backgroundColor: 'transparent',
    borderRadius: layout.cardRadius,
    padding: 14,
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  secondaryText: { color: colors.secondary, fontWeight: '600', fontSize: 15 },
});
