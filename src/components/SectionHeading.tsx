import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { PaperFlowTheme } from '../theme/themes';

export function SectionHeading({ title, action, onAction, theme }: { title: string; action?: string; onAction?: () => void; theme: PaperFlowTheme }) {
  return <View style={styles.row}><Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>{action ? <Pressable onPress={onAction} disabled={!onAction} accessibilityRole={onAction ? 'button' : undefined}><Text style={[styles.action, { color: theme.colors.primary }]}>{action}</Text></Pressable> : null}</View>;
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, title: { fontSize: 17, fontWeight: '700', letterSpacing: -0.25 }, action: { fontSize: 13, fontWeight: '600' } });
