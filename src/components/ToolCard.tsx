import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { PaperFlowTheme } from '../theme/themes';
import { IconMark, type IconName } from './IconMark';

export function ToolCard({ title, description, icon, theme, onPress, compact = false }: {
  title: string; description: string; icon: IconName; theme: PaperFlowTheme; onPress: () => void; compact?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, opacity: pressed ? 0.84 : 1, minHeight: compact ? 125 : 143 }]}>
      <View style={[styles.iconBox, { backgroundColor: theme.colors.primarySoft }]}><IconMark name={icon} theme={theme} size={23} /></View>
      <View style={styles.copy}><Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text><Text style={[styles.description, { color: theme.colors.textMuted }]}>{description}</Text></View>
      {!compact && <Text style={[styles.arrow, { color: theme.colors.textMuted }]}>›</Text>}
    </Pressable>
  );
}
const styles = StyleSheet.create({ card: { flex: 1, padding: 15, borderWidth: 1, borderRadius: 18, gap: 11 }, iconBox: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }, copy: { gap: 4 }, title: { fontSize: 14, lineHeight: 19, fontWeight: '700' }, description: { fontSize: 12, lineHeight: 17 }, arrow: { position: 'absolute', right: 14, top: 13, fontSize: 21 } });
