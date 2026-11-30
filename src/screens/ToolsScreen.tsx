import React from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import type { PaperFlowTheme } from '../theme/themes';
import { Screen } from '../components/Screen';
import { ToolCard } from '../components/ToolCard';
import { SectionHeading } from '../components/SectionHeading';

export function ToolsScreen({ theme }: { theme: PaperFlowTheme }) {
  const comingSoon = () => Alert.alert('Coming in a later phase', 'This tool is part of PaperFlow’s planned document toolkit.');
  return <Screen theme={theme}>
    <Text style={[styles.title, { color: theme.colors.text }]}>Tools</Text>
    <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>Everyday document tasks, in one place.</Text>
    <SectionHeading title="Create" theme={theme} />
    <ToolCard title="Image to PDF" description="Make a PDF from your photos" icon="image" theme={theme} onPress={comingSoon} />
    <ToolCard title="Document scanner" description="Scan and clean up paper documents" icon="scan" theme={theme} onPress={comingSoon} />
    <SectionHeading title="Organize & convert" theme={theme} />
    <ToolCard title="Merge PDFs" description="Combine multiple files into one" icon="merge" theme={theme} onPress={comingSoon} />
    <ToolCard title="Compress PDF" description="Reduce file size for easier sharing" icon="compress" theme={theme} onPress={comingSoon} />
    <ToolCard title="PDF to text" description="Extract text from a document" icon="text" theme={theme} onPress={comingSoon} />
    <Text style={[styles.note, { color: theme.colors.textMuted }]}>Tools are being added in phases. Your documents stay on your device.</Text>
  </Screen>;
}
const styles = StyleSheet.create({ title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.6 }, subtitle: { marginTop: -17, fontSize: 14 }, note: { fontSize: 12, lineHeight: 18, textAlign: 'center', paddingHorizontal: 12 } });
