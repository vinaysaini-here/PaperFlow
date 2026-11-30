import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { PaperFlowTheme } from '../theme/themes';
import { IconMark } from './IconMark';

export function EmptyState({ theme, title = 'No documents yet', message = 'Your saved PDFs will appear here.' }: { theme: PaperFlowTheme; title?: string; message?: string }) {
  return <View style={[styles.box, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}><IconMark name="folder" theme={theme} size={24} /><Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text><Text style={[styles.message, { color: theme.colors.textMuted }]}>{message}</Text></View>;
}
const styles = StyleSheet.create({ box: { alignItems: 'center', padding: 24, gap: 8, borderRadius: 18, borderWidth: 1, borderStyle: 'dashed' }, title: { fontSize: 15, fontWeight: '700', marginTop: 3 }, message: { fontSize: 13, textAlign: 'center', lineHeight: 19 } });
