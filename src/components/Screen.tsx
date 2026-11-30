import React from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { PaperFlowTheme } from '../theme/themes';

export function Screen({ children, theme, contentStyle }: { children: React.ReactNode; theme: PaperFlowTheme; contentStyle?: ViewStyle }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.fill, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: Math.max(insets.top, 12), paddingBottom: 28 }, contentStyle]} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({ fill: { flex: 1 }, content: { paddingHorizontal: 22, gap: 22 } });
