import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { PaperFlowTheme } from '../theme/themes';

export type IconName = 'image' | 'scan' | 'merge' | 'compress' | 'text' | 'folder' | 'home' | 'tools' | 'settings' | 'sun' | 'moon' | 'search' | 'chevron';
const symbols: Record<IconName, string> = {
  image: '▧', scan: '▣', merge: '▤', compress: '↘', text: 'T',
  folder: '▰', home: '⌂', tools: '▦', settings: '⚙', sun: '☼',
  moon: '☾', search: '⌕', chevron: '›',
};

export function IconMark({ name, theme, size = 22, color, filled = false }: {
  name: IconName; theme: PaperFlowTheme; size?: number; color?: string; filled?: boolean;
}) {
  return (
    <View style={[styles.wrap, { backgroundColor: filled ? theme.colors.primarySoft : 'transparent', width: size + 14, height: size + 14, borderRadius: 14 }]}>
      <Text style={{ color: color ?? theme.colors.primary, fontSize: size, lineHeight: size + 3, fontWeight: '600' }}>{symbols[name]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ wrap: { alignItems: 'center', justifyContent: 'center' } });
