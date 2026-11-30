import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { PaperFlowTheme } from '../theme/themes';
import { Screen } from '../components/Screen';
import { EmptyState } from '../components/EmptyState';
import { IconMark } from '../components/IconMark';

export function FilesScreen({ theme }: { theme: PaperFlowTheme }) {
  const [query, setQuery] = useState('');
  return <Screen theme={theme}>
    <Text style={[styles.title, { color: theme.colors.text }]}>Your files</Text>
    <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>Documents saved on this device.</Text>
    <View style={[styles.search, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}><IconMark name="search" theme={theme} size={20} /><TextInput value={query} onChangeText={setQuery} placeholder="Search documents" placeholderTextColor={theme.colors.textMuted} style={[styles.input, { color: theme.colors.text }]} returnKeyType="search" /></View>
    <View style={styles.filterRow}><Text style={[styles.filter, { color: theme.colors.primary, backgroundColor: theme.colors.primarySoft }]}>All files</Text><Text style={[styles.count, { color: theme.colors.textMuted }]}>0 documents</Text></View>
    <EmptyState theme={theme} title={query ? 'No matches found' : 'No saved files'} message={query ? 'Try another search term.' : 'Create a document and save it to find it here.'} />
  </Screen>;
}
const styles = StyleSheet.create({ title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.6 }, subtitle: { marginTop: -17, fontSize: 14 }, search: { height: 50, borderWidth: 1, borderRadius: 15, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, gap: 3 }, input: { flex: 1, fontSize: 14, paddingVertical: 0 }, filterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, filter: { paddingHorizontal: 12, paddingVertical: 7, overflow: 'hidden', borderRadius: 12, fontSize: 12, fontWeight: '700' }, count: { fontSize: 12 } });
