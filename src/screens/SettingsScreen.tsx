import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import type { PaperFlowTheme, ThemeMode } from '../theme/themes';
import { Screen } from '../components/Screen';
import { usePaperFlowStore } from '../state/usePaperFlowStore';

function SettingCard({ theme, title, description, value, onValueChange }: { theme: PaperFlowTheme; title: string; description: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}><View style={styles.copy}><Text style={[styles.settingTitle, { color: theme.colors.text }]}>{title}</Text><Text style={[styles.description, { color: theme.colors.textMuted }]}>{description}</Text></View><Switch value={value} onValueChange={onValueChange} trackColor={{ false: theme.colors.border, true: theme.colors.primary }} thumbColor="#FFFFFF" accessibilityLabel={title} /></View>;
}

export function SettingsScreen({ theme }: { theme: PaperFlowTheme }) {
  const mode = usePaperFlowStore(state => state.themeMode);
  const setThemeMode = usePaperFlowStore(state => state.setThemeMode);
  const changeTheme = (dark: boolean) => setThemeMode((dark ? 'dark' : 'light') as ThemeMode);
  return <Screen theme={theme}>
    <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>
    <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>Make PaperFlow feel like yours.</Text>
    <Text style={[styles.label, { color: theme.colors.textMuted }]}>APPEARANCE</Text>
    <SettingCard theme={theme} title="Dark theme" description="Use a darker look in low light" value={mode === 'dark'} onValueChange={changeTheme} />
    <Text style={[styles.label, { color: theme.colors.textMuted }]}>PRIVACY</Text>
    <View style={[styles.privacyCard, { backgroundColor: theme.colors.accent }]}><Text style={[styles.privacyTitle, { color: theme.colors.success }]}>Designed to work offline</Text><Text style={[styles.privacyBody, { color: theme.colors.textMuted }]}>PaperFlow has no account or cloud storage. Document processing will happen on your device wherever supported.</Text></View>
    <Text style={[styles.label, { color: theme.colors.textMuted }]}>ABOUT</Text>
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}><View style={styles.copy}><Text style={[styles.settingTitle, { color: theme.colors.text }]}>PaperFlow</Text><Text style={[styles.description, { color: theme.colors.textMuted }]}>Version 1.0.0 · Phase 1</Text></View><Text style={[styles.chevron, { color: theme.colors.textMuted }]}>›</Text></View>
  </Screen>;
}
const styles = StyleSheet.create({ title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.6 }, subtitle: { marginTop: -17, fontSize: 14 }, label: { fontSize: 10, letterSpacing: 1.1, fontWeight: '800', marginBottom: -12 }, card: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 15, flexDirection: 'row', alignItems: 'center', gap: 10 }, copy: { flex: 1, gap: 4 }, settingTitle: { fontSize: 14, fontWeight: '700' }, description: { fontSize: 12, lineHeight: 18 }, privacyCard: { borderRadius: 17, padding: 17, gap: 6 }, privacyTitle: { fontSize: 14, fontWeight: '700' }, privacyBody: { fontSize: 12, lineHeight: 18 }, chevron: { fontSize: 22 } });
