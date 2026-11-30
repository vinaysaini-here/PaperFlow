import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from '../navigation/types';
import type { PaperFlowTheme } from '../theme/themes';
import { Screen } from '../components/Screen';
import { SectionHeading } from '../components/SectionHeading';
import { ToolCard } from '../components/ToolCard';
import { EmptyState } from '../components/EmptyState';
import { IconMark } from '../components/IconMark';

type Props = BottomTabScreenProps<RootTabParamList, 'Home'> & { theme: PaperFlowTheme };

export function HomeScreen({ navigation, theme }: Props) {
  const comingSoon = () => Alert.alert('Coming in a later phase', 'PaperFlow’s document processing tools are planned for a later development phase.');
  return (
    <Screen theme={theme}>
      <View style={styles.topBar}>
        <View style={styles.brand}><View style={[styles.brandMark, { backgroundColor: theme.colors.primary }]}><Text style={styles.brandLetters}>P</Text></View><Text style={[styles.brandName, { color: theme.colors.text }]}>PaperFlow</Text></View>
        <View style={[styles.offlinePill, { backgroundColor: theme.colors.accent }]}><View style={[styles.dot, { backgroundColor: theme.colors.success }]} /><Text style={[styles.offlineText, { color: theme.colors.success }]}>On device</Text></View>
      </View>

      <View style={styles.intro}><Text style={[styles.eyebrow, { color: theme.colors.textMuted }]}>YOUR PAPERWORK, SIMPLIFIED</Text><Text style={[styles.heading, { color: theme.colors.text }]}>What would you like{ '\n' }to make today?</Text></View>

      <Pressable onPress={comingSoon} accessibilityRole="button" style={({ pressed }) => [styles.hero, { backgroundColor: theme.colors.primary, opacity: pressed ? 0.9 : 1 }]}>
        <View style={styles.heroCopy}><Text style={styles.heroEyebrow}>QUICK ACTION</Text><Text style={styles.heroTitle}>Image to PDF</Text><Text style={styles.heroBody}>Turn your photos into a{ '\n' }shareable document.</Text><View style={styles.heroButton}><Text style={styles.heroButtonText}>Get started</Text><Text style={styles.heroArrow}>›</Text></View></View>
        <View style={styles.paperStack}><View style={styles.paperBack} /><View style={styles.paperFront}><View style={styles.paperLine} /><View style={[styles.paperLine, { width: 31 }]} /><View style={[styles.paperLine, { width: 36, marginTop: 10 }]} /></View><View style={styles.photoTile}><IconMark name="image" theme={theme} color="#246BFD" size={23} /></View></View>
      </Pressable>

      <View style={styles.section}><SectionHeading title="Quick tools" action="See all" onAction={() => navigation.navigate('Tools')} theme={theme} /><View style={styles.grid}>
        <ToolCard title="Scan document" description="Capture a paper copy" icon="scan" theme={theme} compact onPress={comingSoon} />
        <ToolCard title="Merge PDFs" description="Combine documents" icon="merge" theme={theme} compact onPress={comingSoon} />
      </View></View>

      <View style={styles.section}><SectionHeading title="Recent documents" action="View files" onAction={() => navigation.navigate('Files')} theme={theme} /><EmptyState theme={theme} title="Nothing here yet" message="Your recent documents will show up here." /></View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, brand: { flexDirection: 'row', gap: 9, alignItems: 'center' }, brandMark: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }, brandLetters: { color: '#fff', fontWeight: '800', fontSize: 18 }, brandName: { fontSize: 18, fontWeight: '800', letterSpacing: -0.5 }, offlinePill: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 6 }, dot: { width: 6, height: 6, borderRadius: 4 }, offlineText: { fontSize: 11, fontWeight: '700' },
  intro: { gap: 7, marginTop: 3 }, eyebrow: { fontSize: 10, letterSpacing: 1.2, fontWeight: '700' }, heading: { fontSize: 27, lineHeight: 34, fontWeight: '700', letterSpacing: -0.8 },
  hero: { minHeight: 209, borderRadius: 24, padding: 20, flexDirection: 'row', overflow: 'hidden' }, heroCopy: { flex: 1, zIndex: 1 }, heroEyebrow: { color: 'rgba(255,255,255,0.72)', fontSize: 10, fontWeight: '700', letterSpacing: 1 }, heroTitle: { color: '#fff', fontSize: 23, fontWeight: '800', marginTop: 8, letterSpacing: -0.4 }, heroBody: { color: 'rgba(255,255,255,0.82)', fontSize: 13, lineHeight: 19, marginTop: 5 }, heroButton: { backgroundColor: '#fff', borderRadius: 11, paddingHorizontal: 12, paddingVertical: 9, alignSelf: 'flex-start', flexDirection: 'row', gap: 7, alignItems: 'center', marginTop: 15 }, heroButtonText: { color: '#1E58CE', fontSize: 12, fontWeight: '700' }, heroArrow: { color: '#1E58CE', fontSize: 17, lineHeight: 17 },
  paperStack: { width: 92, alignItems: 'center', justifyContent: 'center', marginRight: 2 }, paperBack: { position: 'absolute', width: 70, height: 91, backgroundColor: '#BBD1FF', borderRadius: 10, transform: [{ rotate: '10deg' }], right: 2, top: 40 }, paperFront: { width: 70, height: 91, backgroundColor: '#fff', borderRadius: 10, padding: 12, gap: 6, transform: [{ rotate: '-6deg' }], marginTop: -2 }, paperLine: { height: 4, width: 42, borderRadius: 2, backgroundColor: '#DDE6F7' }, photoTile: { backgroundColor: '#EFF4FF', width: 42, height: 38, borderRadius: 9, position: 'absolute', bottom: 28, right: -5, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '8deg' }] },
  section: { gap: 13 }, grid: { flexDirection: 'row', gap: 12 },
});
