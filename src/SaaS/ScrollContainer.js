/**
 * PURPOSE: Themed ScrollView wrapper with padding for menu content.
 *
 * STEPS:
 * 1. ScrollView with layout padding and bottom padding for scrollable content.
 * 2. Used by ControlPanel for the menu area.
 */

import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { layout } from './theme';

export function ScrollContainer({ children }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator
      keyboardShouldPersistTaps="handled"
      bounces
      alwaysBounceVertical
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { padding: layout.padding, paddingBottom: layout.paddingBottomScroll, flexGrow: 1 },
});
